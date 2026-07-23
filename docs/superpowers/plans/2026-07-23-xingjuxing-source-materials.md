# Xingjuxing Source Materials Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the supplied source files into independently accessible public resources while keeping the company website focused on services rather than recruitment advertising.

**Architecture:** Keep the existing Vite single entry point and add query-string page views for resource centre, employment presentation, and qualification search. Store public files under `public/resources/` and keep titles, download paths, and source-derived summaries in `src/content.js`.

**Tech Stack:** React, Vite, Vitest, Testing Library, static GitHub Pages assets.

## Global Constraints

- Brand name is `贵州星炬星人力资源有限公司`.
- Do not render recruitment, job, salary, benefits, joining, or job-requirement copy.
- Use only source-derived industry and training content; do not publish named partner lists or unverified promises.
- Use `public/resources/` for deployable static files; the file input is local-preview only.
- Preserve the current home-page anchors, contact details, and responsive visual system.

---

### Task 1: Add source-backed resource metadata and files

**Files:**
- Create: `public/resources/` source files copied from the user-provided materials
- Modify: `src/content.js`
- Test: `src/App.test.jsx`

**Interfaces:**
- Produces `resourceLibrary`, an array of `{ id, category, name, format, href, summary }` objects.
- Produces `qualification`, an object with `licenseHref`, `creditCode`, and `verificationHref`.

- [ ] **Step 1: Write the failing test**

```jsx
it('links each supplied source document from the resource views', () => {
  window.history.pushState({}, '', '?page=resources')
  render(<App />)
  expect(screen.getByRole('link', { name: /公司宣传册/ })).toHaveAttribute('href', expect.stringMatching(/resources/))
  expect(screen.getByRole('link', { name: /石化智能运维/ })).toHaveAttribute('href', expect.stringMatching(/resources/))
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm.cmd test -- --run src/App.test.jsx`

Expected: FAIL because the resource page and document links do not exist.

- [ ] **Step 3: Add the resource metadata and copy files**

```js
export const resourceLibrary = [
  { id: 'brochure', category: '企业宣传', name: '公司宣传册', format: 'PDF', href: `${import.meta.env.BASE_URL}resources/company-brochure.pdf`, summary: '两大行业板块与四大服务的说明资料。' },
]
```

Copy the supplied documents to ASCII filenames under `public/resources/`, preserving their original formats.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm.cmd test -- --run src/App.test.jsx`

Expected: PASS once the page consumes `resourceLibrary`.

### Task 2: Implement three independent resource views

**Files:**
- Modify: `src/App.jsx`
- Modify: `src/styles.css`
- Test: `src/App.test.jsx`

**Interfaces:**
- Consumes `resourceLibrary` and `qualification` from `src/content.js`.
- Produces query-string views for `resources`, `presentation`, and `qualification`.

- [ ] **Step 1: Write the failing tests**

```jsx
it('shows the employment presentation independently', () => {
  window.history.pushState({}, '', '?page=presentation')
  render(<App />)
  expect(screen.getByRole('heading', { name: /就业服务说明/ })).toBeInTheDocument()
})

it('shows qualification lookup separately', () => {
  window.history.pushState({}, '', '?page=qualification')
  render(<App />)
  expect(screen.getByText('91520321MAKAP4KA9X')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /查看营业执照/ })).toBeInTheDocument()
})
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm.cmd test -- --run src/App.test.jsx`

Expected: FAIL because the independent views are not rendered.

- [ ] **Step 3: Implement minimal page selection and views**

```jsx
const page = new URLSearchParams(window.location.search).get('page')

if (page === 'qualification') return <QualificationPage />
if (page === 'presentation') return <PresentationPage />
if (page === 'resources') return <ResourcesPage />
return <HomePage />
```

Use one restrained document-list layout, a clear return-home link, and links with `target="_blank"` for binary files.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm.cmd test -- --run src/App.test.jsx`

Expected: PASS.

### Task 3: Update home entry points, documentation, and verification

**Files:**
- Modify: `src/App.jsx`
- Modify: `README.md`
- Modify: `docs/xingjuxing-information-architecture.md`
- Test: `src/App.test.jsx`

**Interfaces:**
- Home links use `?page=resources`, `?page=presentation`, and `?page=qualification`.

- [ ] **Step 1: Write the failing test**

```jsx
it('keeps advertising terms out of every public view', () => {
  for (const page of ['', '?page=resources', '?page=presentation', '?page=qualification']) {
    window.history.pushState({}, '', page)
    const { unmount, container } = render(<App />)
    expect(container.textContent).not.toMatch(/招聘|岗位|薪资|福利|加入我们|月薪/)
    unmount()
  }
})
```

- [ ] **Step 2: Run test to verify it fails or exposes an existing prohibited term**

Run: `npm.cmd test -- --run src/App.test.jsx`

Expected: FAIL until all new resource-view text follows the copy boundary.

- [ ] **Step 3: Link the home page and update maintenance guidance**

```md
To replace a public document, replace its file in `public/resources/` and update the matching `href`, `format`, and `summary` in `src/content.js`.
```

Document that the local file selector does not upload files and that the PPTX must be replaced by a PDF only when a real PDF is supplied or generated.

- [ ] **Step 4: Run complete verification**

Run: `npm.cmd test -- --run`

Expected: all tests pass.

Run: `npm.cmd run build`

Expected: Vite completes with no errors.
