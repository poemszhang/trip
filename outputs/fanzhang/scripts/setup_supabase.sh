#!/usr/bin/env bash
# One-time Supabase + Vercel setup for EatReceipt
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "=== EatReceipt · Supabase 部署向导 ==="
echo ""
echo "1) 打开 https://supabase.com/dashboard  → New project"
echo "   - Name: eatreceipt (或任意)"
echo "   - Database password: 自行保存"
echo "   - Region: 选离您最近的"
echo ""
echo "2) 项目创建后 → SQL Editor → 粘贴运行:"
echo "   $ROOT/supabase/schema.sql"
echo ""
echo "3) Authentication → Providers:"
echo "   - Anonymous Sign-Ins → 开启"
echo "   - Apple → 按 supabase/APPLE_AUTH.md 配置"
echo ""
echo "4) Project Settings → API → 复制:"
echo "   - Project URL  → SUPABASE_URL"
echo "   - anon public  → SUPABASE_ANON_KEY"
echo ""

read -r -p "SUPABASE_URL: " SUPABASE_URL
read -r -p "SUPABASE_ANON_KEY: " SUPABASE_ANON_KEY

if [[ -z "$SUPABASE_URL" || -z "$SUPABASE_ANON_KEY" ]]; then
  echo "错误: URL 和 anon key 不能为空"
  exit 1
fi

echo ""
echo "写入 Vercel 环境变量…"
printf '%s' "$SUPABASE_URL" | vercel env add SUPABASE_URL production
printf '%s' "$SUPABASE_ANON_KEY" | vercel env add SUPABASE_ANON_KEY production

echo ""
echo "重新部署生产环境…"
vercel deploy --prod --yes

echo ""
echo "完成。打开 https://fanzhang.vercel.app 应显示「已连接云端」。"
