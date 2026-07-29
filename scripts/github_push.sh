#!/bin/bash
# GitHub 设备码登录 + push（纯 CLI，浏览器输入验证码）
set -euo pipefail
REPO_DIR="$(cd "$(dirname "$0")/.." && pwd)"
CLIENT_ID="178c6fc77823368e1d6a"

echo ">>> 获取 GitHub 设备码..."
RESP=$(curl -s -X POST https://github.com/login/device/code \
  -F client_id="$CLIENT_ID" -F scope=repo)

USER_CODE=$(python3 -c "import json,sys; print(json.loads(sys.argv[1])['user_code'])" "$RESP")
VERIFY_URI=$(python3 -c "import json,sys; print(json.loads(sys.argv[1])['verification_uri'])" "$RESP")
DEVICE_CODE=$(python3 -c "import json,sys; print(json.loads(sys.argv[1])['device_code'])" "$RESP")
INTERVAL=$(python3 -c "import json,sys; print(json.loads(sys.argv[1]).get('interval',5))" "$RESP")

echo ""
echo "=================================================="
echo "  1. 浏览器打开: $VERIFY_URI"
echo "  2. 输入验证码:  $USER_CODE"
echo "=================================================="
echo ""
open "$VERIFY_URI"

echo ">>> 等待你在浏览器里授权..."
TOKEN=""
for i in $(seq 1 60); do
  sleep "$INTERVAL"
  TOK=$(curl -s -X POST https://github.com/login/oauth/access_token \
    -F client_id="$CLIENT_ID" \
    -F device_code="$DEVICE_CODE" \
    -F grant_type="urn:ietf:params:oauth:grant-type:device_code")
  if echo "$TOK" | grep -q access_token; then
    TOKEN=$(python3 -c "import json,sys; print(json.loads(sys.argv[1])['access_token'])" "$TOK")
    break
  fi
  if ! echo "$TOK" | grep -q authorization_pending; then
    echo "$TOK"
    exit 1
  fi
  echo -n "."
done
echo ""

if [ -z "$TOKEN" ]; then
  echo "授权超时，请重新运行此脚本"
  exit 1
fi

echo ">>> 登录成功，正在 push..."
cd "$REPO_DIR"
git push "https://x-access-token:${TOKEN}@github.com/peishizhang49-stack/trip.git" main
git remote set-url origin https://github.com/peishizhang49-stack/trip.git
git fetch origin
git branch --set-upstream-to=origin/main main

echo ""
echo ">>> PUSH 成功! https://github.com/peishizhang49-stack/trip"
