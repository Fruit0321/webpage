# Git 保存与撤销

本项目已经连接到 `https://github.com/Fruit0321/webpage.git`，当前工作分支为
`codex/setup`。建议把一个可恢复的节点当作一个小提交保存，而不是长时间积累未提交修改。

## 日常保存

```powershell
git status
git add -A
git commit -m "描述这次改动"
git push
```

提交钩子会在提交前运行环境校验，并阻止常见的 `.env`、私钥和证书文件进入提交。

## 撤销未提交修改

先查看影响范围：

```powershell
git status
git diff
```

只撤销一个文件：

```powershell
git restore -- path/to/file
```

撤销所有已跟踪但未提交的修改：

```powershell
git restore .
```

如果文件已经暂存，先取消暂存，再决定是否撤销：

```powershell
git restore --staged -- path/to/file
git restore -- path/to/file
```

未跟踪文件不会被 `git restore` 删除。删除前先用 `git status --short` 确认文件确实不需要。

## 撤销已经提交的修改

不要改写已经推送的历史。使用 `git revert` 创建一个反向提交：

```powershell
git log --oneline -10
git revert <commit-id>
git push
```

## 找回旧版本

只查看旧版本：

```powershell
git show <commit-id>:path/to/file
```

把某个文件恢复到旧版本并重新提交：

```powershell
git restore --source=<commit-id> -- path/to/file
git add -- path/to/file
git commit -m "恢复文件到指定版本"
git push
```

## 在 Codex 中的说法

可以直接说：

- “先保存当前代码，提交信息是……，再推送到 GitHub。”
- “查看最近提交，把 `src/...` 恢复到某个版本，但先不要提交。”
- “撤销上一次提交，保留历史，不要使用 reset。”

涉及删除或覆盖前，Codex 应先展示将要改变的文件和差异。
