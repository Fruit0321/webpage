import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('企业官网内容', () => {
  it('提供五个核心展区与咨询入口', () => {
    render(<App />)

    ;['首页', '服务', '案例', '关于我们', '联系'].forEach((label) => {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument()
    })

    expect(screen.getAllByRole('link', { name: /发起咨询/ }).length).toBeGreaterThan(0)
  })

  it('不展示招聘广告词', () => {
    const { container } = render(<App />)
    const content = container.textContent

    ;['招聘', '岗位', '薪资', '福利'].forEach((term) => {
      expect(content).not.toContain(term)
    })
  })
})
