# Project Instructions

## Communication

- 默认使用中文说明工程判断、改动范围和验证结果。
- 修改代码前先读当前结构；不要删除无关功能，不做大规模重构。
- 涉及架构、状态管理、数据模型、权限、依赖、路由或主要 UI 结构时，先说明影响范围、风险和验证方式。
- 不确定时先说不确定，不要编造。

## Windows And Git

- 优先使用 Windows 兼容、可离线运行的方案。
- 搜索文件优先使用 `rg`；测试和校验优先用 Python 脚本，减少 PowerShell 编码问题。
- 不使用 `git reset --hard`、`git clean -fd`、递归删除等破坏性命令，除非用户明确要求并确认目标。
- 不改动与当前任务无关的工作区变更。

## Sites

- 如果存在 `.openai/hosting.json`，必须先读取并复用其中的 `project_id`；不要重复创建同一个 Site。
- 生产环境变量和密钥只放在 Sites 设置里，不写入 `.openai/hosting.json`。
- 本地只维护 `.env.example` 的键名，不提交 `.env` 或任何真实密钥。
- 保存或部署 Site 前，先完成本地验证并确认 Git 源状态。

## Pull Requests

- PR 应保持小范围、可审阅；说明改动目的、验证结果和残余风险。
- 修复 PR review feedback 时优先处理 P0/P1 问题，不扩大范围。
- 提交前运行 `python scripts/validate_environment.py --pre-commit`。

## Code Review Rules

### Correctness

- 检查用户可见流程、数据持久化、权限边界、错误处理和回滚路径。
- 对跨模块改动，确认调用方、默认值、迁移兼容性和失败路径。

### Security

- 不允许提交 API key、token、密码、私钥、cookie、会话文件或真实 `.env`。
- 站点运行时密钥必须通过 Sites 环境变量设置，不得写入源码或 `.openai/hosting.json`。

### Maintainability

- 优先沿用项目现有模式；只有能减少真实复杂度时才新增抽象。
- 临时方案必须标注 TODO、原因和后续清理条件。
