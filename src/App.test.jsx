import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'

afterEach(() => {
  window.history.replaceState({}, '', '/')
})

describe('企业官网内容', () => {
  it('提供新的信息架构、行业板块和咨询入口', () => {
    render(<App />)

    ;['首页', '行业板块', '服务体系', '发展路径', '资料中心', '关于我们', '联系咨询'].forEach((label) => {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument()
    })

    expect(screen.getAllByText('新能源电力').length).toBeGreaterThan(0)
    expect(screen.getAllByText('石化智能运维').length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: /资料中心|查看行业板块/ }).length).toBeGreaterThan(0)
  })

  it('展示资料中心分支和前端上传预留入口', () => {
    render(<App />)

    const brochureTab = screen.getByRole('tab', { name: '宣传册与行业简章' })
    expect(brochureTab).toHaveAttribute('aria-selected', 'true')

    fireEvent.click(screen.getByRole('tab', { name: '企业资质' }))

    expect(screen.getByText('营业执照 PDF 与企业资质')).toBeInTheDocument()
    expect(screen.getByText(/本地选择资料文件/)).toBeInTheDocument()
  })

  it('不展示广告化禁用词', () => {
    const { container } = render(<App />)
    const content = container.textContent

    ;['招聘', '岗位', '薪资', '福利', '加入我们', '月薪'].forEach((term) => {
      expect(content).not.toContain(term)
    })
  })

  it('只提供三项服务，并在咨询表单提供附件上传', () => {
    render(<App />)

    expect(screen.queryByText('学历提升服务')).not.toBeInTheDocument()
    expect(screen.getAllByRole('option')).toHaveLength(4)
    expect(screen.getByLabelText(/附加文件/)).toHaveAttribute('name', 'attachment')
  })

  it('在邮件接口尚未配置时如实提示咨询状态', async () => {
    render(<App />)

    fireEvent.change(screen.getByPlaceholderText('请输入称呼'), { target: { value: '王女士' } })
    fireEvent.change(screen.getByPlaceholderText('电话或微信'), { target: { value: '15284615699' } })
    fireEvent.change(screen.getByRole('combobox'), { target: { value: '职业规划服务' } })
    fireEvent.change(screen.getByPlaceholderText('请简要描述你的咨询需求'), { target: { value: '希望了解咨询安排。' } })
    fireEvent.submit(screen.getByRole('button', { name: /提交咨询/ }).closest('form'))

    expect(await screen.findByText('咨询邮件服务正在配置，请先拨打联系电话。')).toBeInTheDocument()
  })

  it('从首页提供三个独立资料入口', () => {
    render(<App />)

    expect(screen.getByRole('link', { name: '打开资料中心' })).toHaveAttribute('href', '?page=resources')
    expect(screen.getByRole('link', { name: '就业服务说明资料' })).toHaveAttribute('href', '?page=presentation')
    expect(screen.getByRole('link', { name: '企业资质查询入口' })).toHaveAttribute('href', '?page=qualification')
  })
})

describe('资料中心独立视图', () => {
  it('在资料中心展示用户提供的行业资料链接', () => {
    window.history.replaceState({}, '', '/?page=resources')
    render(<App />)

    expect(screen.getByRole('heading', { name: '资料中心' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /公司宣传册/ })).toHaveAttribute('href', expect.stringMatching(/resources/))
    expect(screen.getByRole('link', { name: /石化智能运维/ })).toHaveAttribute('href', expect.stringMatching(/resources/))
    expect(screen.getByRole('link', { name: /光伏方向/ })).toHaveAttribute('href', expect.stringMatching(/resources/))
  })

  it('把就业演示文稿放在独立资料页', () => {
    window.history.replaceState({}, '', '/?page=presentation')
    render(<App />)

    expect(screen.getByRole('heading', { name: '就业服务说明' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /下载就业演示文稿/ })).toHaveAttribute('href', expect.stringMatching(/resources/))
  })

  it('把营业执照放在可查询的企业资质页', () => {
    window.history.replaceState({}, '', '/?page=qualification')
    render(<App />)

    expect(screen.getByRole('heading', { name: '企业资质查询' })).toBeInTheDocument()
    expect(screen.getByText('91520321MAKAP4KA9X')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /查看营业执照/ })).toHaveAttribute('href', expect.stringMatching(/resources/))
    expect(screen.getByRole('link', { name: /国家企业信用信息公示系统/ })).toBeInTheDocument()
  })

  it('三个资料页不出现招聘广告用语', () => {
    for (const page of ['/?page=resources', '/?page=presentation', '/?page=qualification']) {
      window.history.replaceState({}, '', page)
      const { container, unmount } = render(<App />)

      expect(container.textContent).not.toMatch(/招聘|岗位|薪资|福利|加入我们|月薪/)
      unmount()
    }
  })
})
