# 饭票 · 微信小程序套壳

用 `<web-view>` 加载线上 H5：https://fanzhang.vercel.app

## 前置条件

- **企业主体**小程序（个人主体通常无法配置业务域名 web-view）
- 已注册小程序，有 AppID
- 安装 [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)

## 1. 配置业务域名

1. 登录 [微信公众平台](https://mp.weixin.qq.com) → 开发 → 开发管理 → **开发设置**
2. **业务域名** → 添加：`fanzhang.vercel.app`
3. 下载校验文件 `MP_verify_xxxx.txt`
4. 把该文件放到饭票网站根目录并部署到 Vercel：

```bash
# 示例：将微信给的校验文件复制到 fanzhang 项目根目录
cp ~/Downloads/MP_verify_xxxx.txt /path/to/outputs/fanzhang/
cd /path/to/outputs/fanzhang && vercel --prod --yes
```

5. 浏览器访问 `https://fanzhang.vercel.app/MP_verify_xxxx.txt` 能打开后，回到微信后台点「保存」

## 2. 导入小程序项目

1. 打开微信开发者工具 → **导入项目**
2. 目录选：`outputs/fanzhang/miniprogram`
3. `project.config.json` 里把 `appid` 改成你的 AppID
4. 详情 → 本地设置 → 开发阶段可勾选「不校验合法域名」（仅调试；上线前必须配好业务域名）

## 3. 预览与发布

1. 开发者工具点 **预览**，手机扫码
2. 确认饭票 H5 正常加载、能拍照记一笔
3. 上传代码 → 微信公众平台 → 版本管理 → 提交审核 → 发布

## 4. 套壳内说明

| 能力 | 套壳内表现 |
|------|------------|
| 日历 / 云端同步 | ✅ 与 H5 一致 |
| 浏览器抠图 | ⚠️ 视机型而定，失败会回退原图 |
| Apple 登录 | ❌ 微信内不可用，H5 已自动隐藏 |
| 分享 | 小程序可分享卡片，打开即饭票 |

## 5. 改 H5 地址

编辑 `pages/index/index.js` 里的 `H5_ORIGIN`（例如换自定义域名）。

## 6. 可选：校验文件目录

微信校验文件需放在 **网站根路径**。当前 Vercel 项目根即 `outputs/fanzhang/`，与 `index.html` 同级放置即可。
