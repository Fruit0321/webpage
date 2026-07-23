# 咨询邮件正式部署

## 架构

网站仍部署在 GitHub Pages。咨询表单提交到 Cloudflare Worker，Worker 将通过 Resend 邮件服务发送至 `934180632@qq.com`。浏览器和 GitHub 仓库均不保存邮件 API 密钥。

## 部署前准备

1. 注册并登录 Cloudflare 与 Resend。
2. 在 Resend 中验证用于发信的企业域名，并准备一个发件地址，例如 `咨询中心 <consult@你的域名>`。
3. 在 Resend 创建 API Key。该密钥只在 Cloudflare Secret 中输入，不要发送到聊天、提交到 GitHub 或写进 `.env` 后上传。

## 部署 Worker

在项目根目录的 PowerShell 中执行：

```powershell
npx.cmd wrangler login
Push-Location worker
npx.cmd wrangler secret put RESEND_API_KEY
npx.cmd wrangler secret put RESEND_FROM_EMAIL
npx.cmd wrangler deploy
Pop-Location
```

其中：

- `RESEND_API_KEY` 输入 Resend API Key。
- `RESEND_FROM_EMAIL` 输入已验证的发件人完整格式，例如 `贵州星炬星网站 <consult@你的域名>`。
- `worker/wrangler.jsonc` 已固定允许来源为 `https://fruit0321.github.io`，并固定收件人为 `934180632@qq.com`。

部署完成后，命令会输出 Worker 地址，例如 `https://xingjuxing-contact.你的账号.workers.dev`。

## 连接网页

1. 打开 `public/contact-config.json`。
2. 将 `contactApiUrl` 的空字符串改为刚刚得到的 Worker 地址。
3. 推送该文件的修改，GitHub Pages 会自动重新发布网站。

该地址是公开接口地址，不是密钥。Resend API Key 和发件邮箱仍仅保存在 Cloudflare Secret 中。

## 验收

1. 打开网站底部“联系咨询”。
2. 填写称呼、联系方式、咨询方向和情况说明，可附加一个小于 5 MB 的 PDF 或图片。
3. 提交后网页显示“咨询已发送”。
4. 检查 `934180632@qq.com` 是否收到包含咨询内容和附件的邮件。

若页面显示“邮件服务暂时不可用”，先在 Cloudflare Worker 日志中检查 `RESEND_API_KEY` 与 `RESEND_FROM_EMAIL` 是否已正确设置，并确认 Resend 的发件域名已验证。
