const MAX_ATTACHMENT_SIZE = 5 * 1024 * 1024
const allowedExtensions = new Set(['pdf', 'doc', 'docx', 'ppt', 'pptx', 'jpg', 'jpeg', 'png'])
const contactConfigUrl = `${import.meta.env.BASE_URL}contact-config.json`

function fileExtension(fileName) {
  const segments = fileName.toLowerCase().split('.')
  return segments.length > 1 ? segments.at(-1) : ''
}

export function validateContactSubmission(formData) {
  for (const field of ['name', 'contact', 'service', 'message']) {
    if (!String(formData.get(field) || '').trim()) {
      return { ok: false, message: '请完整填写咨询信息。' }
    }
  }

  const attachment = formData.get('attachment')
  if (!attachment || !attachment.name) return { ok: true }

  if (attachment.size > MAX_ATTACHMENT_SIZE) {
    return { ok: false, message: '附加文件不能超过 5 MB。' }
  }

  if (!allowedExtensions.has(fileExtension(attachment.name))) {
    return { ok: false, message: '附加文件格式不受支持。' }
  }

  return { ok: true }
}

export async function resolveContactEndpoint(fetchImpl = globalThis.fetch) {
  if (!fetchImpl) return ''

  try {
    const response = await fetchImpl(contactConfigUrl, { cache: 'no-store' })
    if (!response.ok) return ''
    const config = await response.json()
    return typeof config.contactApiUrl === 'string' ? config.contactApiUrl.trim() : ''
  } catch {
    return ''
  }
}

export async function submitContactSubmission(formData, endpoint, fetchImpl = fetch) {
  const validation = validateContactSubmission(formData)
  if (!validation.ok) return validation

  if (!endpoint) {
    return { ok: false, message: '咨询邮件服务正在配置，请先拨打联系电话。' }
  }

  try {
    const response = await fetchImpl(endpoint, { method: 'POST', body: formData })
    if (response.ok) return { ok: true }

    const payload = await response.json().catch(() => null)
    return { ok: false, message: payload?.error || '提交未成功，请稍后重试或拨打联系电话。' }
  } catch {
    return { ok: false, message: '网络连接未完成，请稍后重试或拨打联系电话。' }
  }
}
