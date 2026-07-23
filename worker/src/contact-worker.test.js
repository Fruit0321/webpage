import { afterEach, describe, expect, it, vi } from 'vitest'
import worker from './contact-worker'

const env = {
  ALLOWED_ORIGIN: 'https://fruit0321.github.io',
  CONTACT_RECIPIENT: '934180632@qq.com',
  RESEND_API_KEY: 're_test_key',
  RESEND_FROM_EMAIL: '贵州星炬星网站 <consult@xingjuxing.example>',
}

function createContactRequest({ origin = env.ALLOWED_ORIGIN, attachment } = {}) {
  const values = {
    name: '王女士',
    contact: '15284615699',
    service: '职业规划服务',
    message: '希望了解咨询安排。',
    attachment,
  }

  return {
    method: 'POST',
    headers: new Headers({ Origin: origin }),
    formData: async () => ({ get: (field) => values[field] }),
  }
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('咨询邮件 Worker', () => {
  it('把通过校验的咨询发送到固定企业收件邮箱', async () => {
    const sendEmail = vi.fn().mockResolvedValue(new Response(JSON.stringify({ id: 'email_123' }), { status: 200 }))
    vi.stubGlobal('fetch', sendEmail)

    const response = await worker.fetch(
      createContactRequest({
        attachment: { name: 'brief.pdf', size: 5, arrayBuffer: async () => new TextEncoder().encode('brief').buffer },
      }),
      env,
    )

    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ ok: true })
    expect(response.headers.get('Access-Control-Allow-Origin')).toBe(env.ALLOWED_ORIGIN)
    expect(sendEmail).toHaveBeenCalledOnce()

    const payload = JSON.parse(sendEmail.mock.calls[0][1].body)
    expect(payload.to).toEqual(['934180632@qq.com'])
    expect(payload.attachments[0].filename).toBe('brief.pdf')
  })

  it('拒绝非官网来源的跨域请求', async () => {
    const response = await worker.fetch(createContactRequest({ origin: 'https://untrusted.example' }), env)

    expect(response.status).toBe(403)
    expect(await response.json()).toEqual({ error: '来源未被允许。' })
  })
})
