# 咨询邮件接入 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 删除学历提升服务，并让网站咨询表单可携带附件，经受保护的后端邮件接口投递到企业收件邮箱。

**Architecture:** GitHub Pages 继续只提供静态 React 页面。浏览器从公开的 `contact-config.json` 获取 Worker 地址，再把标准 `multipart/form-data` 发送到独立的 Cloudflare Worker；Worker 校验来源、字段和附件，使用存放在 Cloudflare Secret 中的 Resend 密钥投递邮件，任何密钥均不进入前端构建产物或 Git 仓库。

**Tech Stack:** React 18、Vite、Vitest、Cloudflare Workers、Resend REST API。

## Execution Status

- [x] Task 1 completed: 网站服务文案调整为三项，并加入可选附件入口。
- [x] Task 2 completed: 前端校验、发送状态和错误提示已实现并测试。
- [x] Task 3 completed: Worker 校验与邮件转发代码已实现、单测通过并完成 Wrangler dry-run。
- [x] Task 4 completed: GitHub Pages 环境变量入口、部署说明、全量测试和生产构建已完成。
- [ ] External activation: 等待 Cloudflare 登录、Resend 发件域名验证与 API Key 设置后部署 Worker 并进行真实投递验收。

## Global Constraints

- 公开页面不得出现学历提升、招聘、岗位、薪资、福利、加入我们或月薪等内容。
- 前端附件只接受 PDF、DOC、DOCX、PPT、PPTX、JPG、JPEG、PNG，单个文件不超过 5 MB。
- 后端只能接受来自 `https://fruit0321.github.io` 的跨域请求，并以 Cloudflare Secret 保存 Resend API 密钥。
- 收件人固定为 `934180632@qq.com`，由 Worker 服务器端写入，不信任浏览器传入的收件地址。

---

### Task 1: 服务内容与表单界面

**Files:**
- Modify: `src/content.js`
- Modify: `src/App.jsx`
- Modify: `src/styles.css`
- Modify: `src/App.test.jsx`

**Interfaces:**
- Consumes: `coreServices` 作为咨询方向选项。
- Produces: 三项服务内容，带有 `name="attachment"` 的附件输入控件与准确的上线状态。

- [ ] **Step 1: Write the failing test**

```jsx
it('只提供三项服务，并在咨询表单提供附件上传', () => {
  render(<App />)
  expect(screen.queryByText('学历提升服务')).not.toBeInTheDocument()
  expect(screen.getAllByRole('option')).toHaveLength(4)
  expect(screen.getByLabelText('附加文件（可选）')).toHaveAttribute('name', 'attachment')
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm.cmd test -- --run src/App.test.jsx`

Expected: FAIL because the current select still contains `学历提升服务` and there is no attachment input.

- [ ] **Step 3: Write minimal implementation**

```jsx
<label className="form-label sm:col-span-2">
  附加文件（可选）
  <input accept=".pdf,.doc,.docx,.ppt,.pptx,.jpg,.jpeg,.png" name="attachment" type="file" />
</label>
```

Remove the 学历提升 service entry and revise all affected public copy to describe three services.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm.cmd test -- --run src/App.test.jsx`

Expected: PASS.

### Task 2: 前端提交与错误状态

**Files:**
- Create: `src/contact-api.js`
- Create: `src/contact-api.test.js`
- Modify: `src/App.jsx`

**Interfaces:**
- Produces: `validateContactSubmission(formData)` and `submitContactSubmission(formData, endpoint, fetchImpl)`.
- Consumes: `public/contact-config.json`; only calls the endpoint when the field and file validation succeeds.

- [ ] **Step 1: Write the failing test**

```js
it('rejects a file larger than 5 MB before sending', async () => {
  const result = await submitContactSubmission(formDataWithLargeFile, 'https://example.test/contact', fetch)
  expect(result).toEqual({ ok: false, message: '附加文件不能超过 5 MB。' })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm.cmd test -- --run src/contact-api.test.js`

Expected: FAIL because the module does not exist.

- [ ] **Step 3: Write minimal implementation**

```js
export async function submitContactSubmission(formData, endpoint, fetchImpl = fetch) {
  const validation = validateContactSubmission(formData)
  if (!validation.ok) return validation
  const response = await fetchImpl(endpoint, { method: 'POST', body: formData })
  return response.ok ? { ok: true } : { ok: false, message: '提交未成功，请稍后重试或拨打联系电话。' }
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm.cmd test -- --run src/contact-api.test.js`

Expected: PASS.

### Task 3: Cloudflare Worker 邮件接口

**Files:**
- Create: `worker/src/contact-worker.js`
- Create: `worker/src/contact-worker.test.js`
- Create: `worker/wrangler.jsonc`
- Modify: `.gitignore`

**Interfaces:**
- Consumes: `RESEND_API_KEY` and `RESEND_FROM_EMAIL` secrets, `ALLOWED_ORIGIN` and `CONTACT_RECIPIENT` Worker variables.
- Produces: `POST /contact` returning `{ ok: true }` only after Resend accepts the email.

- [ ] **Step 1: Write the failing test**

```js
it('sends a validated consultation to the fixed recipient', async () => {
  const response = await worker.fetch(createContactRequest(), env)
  expect(response.status).toBe(200)
  expect(await response.json()).toEqual({ ok: true })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm.cmd test -- --run worker/src/contact-worker.test.js`

Expected: FAIL because the Worker module does not exist.

- [ ] **Step 3: Write minimal implementation**

```js
export default {
  async fetch(request, env) {
    if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405)
    const form = await request.formData()
    const result = await sendConsultation(form, env)
    return result.ok ? json({ ok: true }) : json({ error: result.error }, result.status)
  },
}
```

Implement strict origin, required-field, upload-type and 5 MB checks. Base64 encode an accepted attachment and send it to Resend, with `to: env.CONTACT_RECIPIENT`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm.cmd test -- --run worker/src/contact-worker.test.js`

Expected: PASS.

### Task 4: 运维文档与发布验证

**Files:**
- Modify: `README.md`
- Modify: `docs/xingjuxing-information-architecture.md`
- Create: `docs/contact-email-deployment.md`

**Interfaces:**
- Produces: 从 Resend 发件域名验证、Cloudflare Secret 设置、Worker 部署，到 `contact-config.json` 公开接口地址的完整操作说明。

- [ ] **Step 1: Update public documentation**

Document the three-service information architecture, direct email recipient, allowed attachment policy, and the fact that a Worker must be deployed before the submit button can send mail.

- [ ] **Step 2: Verify without secrets**

Run: `npm.cmd test -- --run` and `npm.cmd run build`

Expected: tests and build pass; no secret file is tracked.

- [ ] **Step 3: Verify after account configuration**

Run: `npx wrangler secret put RESEND_API_KEY`, `npx wrangler secret put RESEND_FROM_EMAIL`, `npx wrangler deploy`, then update `public/contact-config.json` with the Worker URL and push.

Expected: a submitted test consultation is received at `934180632@qq.com`.
