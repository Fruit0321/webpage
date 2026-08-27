# 星炬星企业官网视觉升级 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在空仓库中构建可离线运行的 React + Vite + Tailwind 企业展示官网。

**Architecture:** 使用单页 React 应用和锚点导航组织五个展区。页面内容存放在 `src/App.jsx` 的数据集合中，视图由小型复用组件组合；全局视觉 token、响应式规则和动效由 `src/styles.css` 统一控制。

**Tech Stack:** React 18、Vite 5、Tailwind CSS 3、Vitest、Testing Library、Lucide React。

## Global Constraints

- 使用 `npm.cmd` 运行 Windows 下的 npm 命令。
- 页面不得包含招聘、岗位、薪资、福利等招聘广告文案。
- 官方联系方式未提供，联系模块必须明确为待替换的占位内容。
- 不引入线上运行时依赖；图片资产打包入项目。

---

### Task 1: 项目骨架与内容测试

**Files:**
- Create: `package.json`
- Create: `vite.config.js`
- Create: `index.html`
- Create: `src/main.jsx`
- Create: `src/test/setup.js`
- Create: `src/App.test.jsx`

- [ ] **Step 1: 写入页面结构测试**

测试需要断言五个导航标签、咨询入口和禁止广告词均符合要求。

- [ ] **Step 2: 运行测试并确认因缺少应用模块失败**

Run: `npm.cmd test -- --run`
Expected: FAIL，错误为未找到 `src/App.jsx`。

- [ ] **Step 3: 创建 Vite 与测试配置**

配置 React、Vitest 的 `jsdom` 环境和 Testing Library 清理钩子。

- [ ] **Step 4: 运行测试确认仍因应用模块缺失失败**

Run: `npm.cmd test -- --run`
Expected: FAIL，错误为未找到 `src/App.jsx`。

### Task 2: 页面与视觉系统

**Files:**
- Create: `src/App.jsx`
- Create: `src/styles.css`
- Create: `tailwind.config.js`
- Create: `postcss.config.js`
- Create: `src/assets/hero-consulting.svg`

- [ ] **Step 1: 实现最小页面以通过内容测试**

提供五个锚点区块、品牌主张、咨询按钮与禁止广告词以外的企业介绍。

- [ ] **Step 2: 运行测试确认通过**

Run: `npm.cmd test -- --run`
Expected: PASS，所有测试通过。

- [ ] **Step 3: 实现视觉 token、响应式布局和低干扰动效**

在保持测试通过的前提下丰富首屏画面、服务交互与案例排版。

- [ ] **Step 4: 运行全套测试和生产构建**

Run: `npm.cmd test -- --run; npm.cmd run build`
Expected: PASS，测试和构建均退出码 0。

### Task 3: 旧版入口与运行说明

**Files:**
- Create: `legacy/README.md`
- Modify: `README.md`

- [ ] **Step 1: 说明旧版迁移位置和启动命令**

保留新旧页面隔离策略，写明本地开发、构建与待替换的联系方式。

- [ ] **Step 2: 验证文件和构建产物**

Run: `rg --files legacy README.md docs; npm.cmd run build`
Expected: 显示说明文件，构建退出码 0。
