# Apple 登录配置 · EatReceipt / 饭票

Supabase 项目 ref：`iwmftqhxeyoxoqlqdunl`  
回调 URL：`https://iwmftqhxeyoxoqlqdunl.supabase.co/auth/v1/callback`  
站点 URL：`https://fanzhang.vercel.app`

## 1. Apple Developer（developer.apple.com）

1. **Certificates, Identifiers & Profiles → Identifiers → App IDs**  
   - 新建或选用已有 App ID  
   - 勾选 **Sign In with Apple** → Configure → 设 Primary App ID

2. **Identifiers → Services IDs**（网页登录用这个）  
   - Description：`EatReceipt Web`  
   - Identifier：例如 `com.poems.eatreceipt.web`  
   - 勾选 **Sign In with Apple** → Configure：  
     - Primary App ID：选上面的 App ID  
     - Domains：`fanzhang.vercel.app`  
     - Return URLs：`https://iwmftqhxeyoxoqlqdunl.supabase.co/auth/v1/callback`

3. **Keys**  
   - 新建 Key，勾选 **Sign In with Apple**  
   - 下载 `.p8`（只能下载一次，妥善保存）  
   - 记下 **Key ID**

4. 记下 **Team ID**（Membership 页面右上角）

## 2. Supabase Dashboard

1. **Authentication → Providers → Apple → Enable**

2. 填写：
   - **Services ID**：上一步的 Services ID（如 `com.poems.eatreceipt.web`）
   - **Secret Key**：`.p8` 文件全文（含 `BEGIN/END` 行）
   - **Key ID**
   - **Team ID**

3. **Authentication → URL Configuration**
   - Site URL：`https://fanzhang.vercel.app`
   - Redirect URLs 添加：
     - `https://fanzhang.vercel.app/**`
     - `https://fanzhang.vercel.app`

4. 确认 **Anonymous Sign-Ins** 仍为开启（匿名用户可「绑定 Apple」保留饭票数据）

## 3. 验证

1. 手机 Safari 打开 https://fanzhang.vercel.app  
2. 点 **通过 Apple 登录**  
3. 完成 Face ID / Apple ID 授权  
4. 回到首页应显示 **Apple 已登录**  
5. 换设备用同一 Apple ID 登录，应能看到同一份饭票

## 行为说明

- **首次使用**：自动匿名账号 → 点 Apple 登录会 **绑定当前饭票** 到 Apple ID（不丢已有记录）
- **新设备**：直接 Apple 登录 → 拉取云端饭票
- **退出**：切换为新匿名账号；原 Apple 账号数据仍在，再次 Apple 登录可找回

## 本地开发

`redirectTo` 使用当前页面 origin。本地调试时在 Supabase Redirect URLs 再加：

- `http://localhost:8799/**`
- `http://127.0.0.1:8799/**`

Apple Services ID 的 Domains 需加 `localhost`（仅开发；生产以 Vercel 域名为准）。
