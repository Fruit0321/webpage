import { describe, expect, it, vi } from 'vitest'
import { resolveContactEndpoint, submitContactSubmission, validateContactSubmission } from './contact-api'

function createFormData(attachment) {
  const formData = new FormData()
  formData.set('name', '王女士')
  formData.set('contact', '15284615699')
  formData.set('service', '职业规划服务')
  formData.set('message', '希望了解咨询安排。')
  if (attachment) formData.set('attachment', attachment)
  return formData
}

describe('咨询提交校验', () => {
  it('从公开配置读取已经部署的咨询接口地址', async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response(JSON.stringify({ contactApiUrl: 'https://contact.example/contact' })))

    await expect(resolveContactEndpoint(fetchImpl)).resolves.toBe('https://contact.example/contact')
    expect(fetchImpl).toHaveBeenCalledWith('/contact-config.json', { cache: 'no-store' })
  })

  it('在发送前拒绝超过 5 MB 的附加文件', async () => {
    const largeFile = new File([new Uint8Array(5 * 1024 * 1024 + 1)], 'profile.pdf', { type: 'application/pdf' })
    const fetchImpl = vi.fn()

    const result = await submitContactSubmission(createFormData(largeFile), 'https://example.test/contact', fetchImpl)

    expect(result).toEqual({ ok: false, message: '附加文件不能超过 5 MB。' })
    expect(fetchImpl).not.toHaveBeenCalled()
  })

  it('拒绝不支持的附加文件类型', () => {
    const result = validateContactSubmission(createFormData(new File(['text'], 'notes.txt', { type: 'text/plain' })))

    expect(result).toEqual({ ok: false, message: '附加文件格式不受支持。' })
  })

  it('把通过校验的表单原样提交到邮件接口', async () => {
    const formData = createFormData(new File(['file'], 'brief.pdf', { type: 'application/pdf' }))
    const fetchImpl = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }))

    const result = await submitContactSubmission(formData, 'https://example.test/contact', fetchImpl)

    expect(result).toEqual({ ok: true })
    expect(fetchImpl).toHaveBeenCalledWith('https://example.test/contact', { method: 'POST', body: formData })
  })
})
