const MAX_ATTACHMENT_SIZE = 5 * 1024 * 1024
const allowedExtensions = new Set(['pdf', 'doc', 'docx', 'ppt', 'pptx', 'jpg', 'jpeg', 'png'])

function response(payload, status = 200, origin) {
  const headers = { 'Content-Type': 'application/json; charset=utf-8' }
  if (origin) {
    headers['Access-Control-Allow-Origin'] = origin
    headers.Vary = 'Origin'
  }
  return new Response(JSON.stringify(payload), { status, headers })
}

function isAllowedOrigin(request, env) {
  return request.headers.get('Origin') === env.ALLOWED_ORIGIN
}

function fileExtension(fileName) {
  const segments = fileName.toLowerCase().split('.')
  return segments.length > 1 ? segments.at(-1) : ''
}

function requiredValue(form, field) {
  return String(form.get(field) || '').trim()
}

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;',
  })[character])
}

async function toBase64(file) {
  const bytes = new Uint8Array(await file.arrayBuffer())
  const chunkSize = 0x8000
  let binary = ''

  for (let start = 0; start < bytes.length; start += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(start, start + chunkSize))
  }

  return btoa(binary)
}

async function createEmailPayload(form, env) {
  const name = requiredValue(form, 'name')
  const contact = requiredValue(form, 'contact')
  const service = requiredValue(form, 'service')
  const message = requiredValue(form, 'message')

  if (![name, contact, service, message].every(Boolean)) {
    return { error: '请完整填写咨询信息。', status: 400 }
  }

  const attachment = form.get('attachment')
  if (attachment?.name) {
    if (attachment.size > MAX_ATTACHMENT_SIZE) {
      return { error: '附加文件不能超过 5 MB。', status: 400 }
    }

    if (!allowedExtensions.has(fileExtension(attachment.name))) {
      return { error: '附加文件格式不受支持。', status: 400 }
    }
  }

  const details = [
    ['咨询人', name],
    ['联系方式', contact],
    ['咨询方向', service],
    ['情况说明', message],
  ]
  const text = details.map(([label, value]) => `${label}: ${value}`).join('\n')
  const html = details.map(([label, value]) => `<p><strong>${label}：</strong>${escapeHtml(value)}</p>`).join('')
  const payload = {
    from: env.RESEND_FROM_EMAIL,
    to: [env.CONTACT_RECIPIENT],
    subject: `[网站咨询] ${service} - ${name}`,
    text,
    html,
  }

  if (attachment?.name) {
    payload.attachments = [{ filename: attachment.name, content: await toBase64(attachment) }]
  }

  return { payload }
}

export default {
  async fetch(request, env) {
    if (!isAllowedOrigin(request, env)) {
      return response({ error: '来源未被允许。' }, 403)
    }

    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: {
          'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN,
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
          Vary: 'Origin',
        },
      })
    }

    if (request.method !== 'POST') {
      return response({ error: '请求方式不被允许。' }, 405, env.ALLOWED_ORIGIN)
    }

    const result = await createEmailPayload(await request.formData(), env)
    if (result.error) return response({ error: result.error }, result.status, env.ALLOWED_ORIGIN)

    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
        'User-Agent': 'xingjuxing-contact-worker/1.0',
      },
      body: JSON.stringify(result.payload),
    })

    if (!resendResponse.ok) {
      return response({ error: '邮件服务暂时不可用，请稍后重试或拨打联系电话。' }, 502, env.ALLOWED_ORIGIN)
    }

    return response({ ok: true }, 200, env.ALLOWED_ORIGIN)
  },
}
