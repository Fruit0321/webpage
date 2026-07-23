# 贵州星炬星人力资源有限公司官网

这是一个 React + Vite + Tailwind CSS 的企业展示官网，包含首页、服务、案例、关于我们和联系五个内容模块。页面不展示招聘广告、岗位、薪资或福利信息。

## 本地运行

Windows PowerShell 下使用：

```powershell
npm.cmd install
npm.cmd run dev
```

如默认端口被占用，Vite 会自动选择下一个可用端口。当前开发会话运行在 `http://127.0.0.1:5174/`。

## 验证与构建

```powershell
npm.cmd test -- --run
npm.cmd run build
```

## 内容更新

- 官方电话和详细地址位于 `src/App.jsx` 的联系模块，正式上线前请替换占位信息。
- 首屏图片位于 `src/assets/hero-consulting.png`，可按品牌素材替换。
- 原页面源文件获取后，请整体放入 `legacy/`，与当前新官网隔离保存。

Private repository initialized for this workspace.
