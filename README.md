# 贵州星炬星人力资源有限公司官网

这是一个 React + Vite + Tailwind CSS 企业展示官网，聚焦新能源电力、石化智能运维两大行业板块，以及就业咨询服务支持、职业规划服务、职业培训服务三项服务。

页面不展示招聘广告、岗位、薪资、福利或招聘要求。

## 本地运行

Windows PowerShell 下使用：

```powershell
npm.cmd install
npm.cmd run dev
```

## 验证与构建

```powershell
npm.cmd test -- --run
npm.cmd run build
```

## 内容更新

- 页面内容集中在 `src/content.js`，包括导航、联系方式、行业板块、服务、资料中心分支和企业原则。
- 页面结构在 `src/App.jsx`，样式在 `src/styles.css`。
- 资料中心当前提供前端文件选择入口，仅用于本地预览和替换演示；正式上线时需要接入后台、企业邮箱表单、对象存储或静态文件目录。

## 咨询邮件接口

- 咨询表单支持 PDF、Office 文档和图片作为可选附件，单个文件不超过 5 MB。
- 前端通过 `public/contact-config.json` 中的接口地址调用独立 Cloudflare Worker；Worker 再将邮件投递至 `934180632@qq.com`。密钥不进入网页源码。
- 接口源码位于 `worker/`，正式部署步骤见 [咨询邮件部署说明](docs/contact-email-deployment.md)。未配置接口地址时，网页会如实提示服务正在配置，不会模拟提交成功。

## 资料维护

- 对外资料存放在 `public/resources/`。当前已收录宣传册、石化智能运维、光伏、风电、储能、智能电网、就业演示文稿和营业执照。
- 资料名称、格式、公开说明和链接统一维护在 `src/content.js` 的 `resourceLibrary`、`presentationResource` 与 `qualification` 中。
- 就业演示文稿当前原始文件为 PPTX，页面会如实标示格式；收到正式 PDF 后，再替换文件并同步修改格式字段。
- 浏览器内“本地选择资料文件”不上传、不保存。正式替换时，将新文件放入 `public/resources/` 并更新对应的资料数据。
- 线上部署使用 GitHub Pages，构建路径由 `vite.config.js` 的 `/webpage/` base 控制。
