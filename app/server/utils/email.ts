/**
 * Утилиты для отправки email
 * Поддерживает несколько провайдеров: Nodemailer (SMTP), Resend, и другие
 */

interface EmailOptions {
  to: string | string[]
  from: string
  subject: string
  html: string
  text?: string
  replyTo?: string
}

/**
 * Отправка email через Nodemailer (SMTP)
 */
export async function sendEmailViaSMTP(options: EmailOptions) {
  // TODO: Реализовать отправку через Nodemailer
  // const nodemailer = await import('nodemailer')
  // const transporter = nodemailer.createTransport({...})
  // return await transporter.sendMail(options)
  
  throw new Error('SMTP отправка не настроена. Установите nodemailer и настройте SMTP.')
}

/**
 * Отправка email через Resend API
 */
export async function sendEmailViaResend(options: EmailOptions) {
  const { Resend } = await import('resend')
  
  // Получаем API ключ из переменных окружения
  const apiKey = process.env.RESEND_API_KEY

  if (!apiKey) {
    throw new Error('Resend API key не настроен. Добавьте RESEND_API_KEY в .env')
  }

  const resend = new Resend(apiKey)

  try {
    const result = await resend.emails.send({
      from: options.from,
      to: Array.isArray(options.to) ? options.to : [options.to],
      subject: options.subject,
      html: options.html,
      text: options.text,
      ...(options.replyTo && { reply_to: options.replyTo }),
    } as any)

    if (result.error) {
      throw new Error(`Resend API error: ${result.error.message || 'Unknown error'}`)
    }

    return result
  } catch (error: any) {
    console.error('Resend send error:', error)
    throw new Error(`Ошибка отправки email через Resend: ${error.message || 'Unknown error'}`)
  }
}

/**
 * Универсальная функция отправки email
 * Автоматически выбирает провайдера на основе конфигурации
 */
export async function sendEmail(options: EmailOptions) {
  const config = useRuntimeConfig()
  const emailProvider = config.emailProvider || 'resend' // 'smtp' | 'resend'

  switch (emailProvider) {
    case 'smtp':
      return await sendEmailViaSMTP(options)
    case 'resend':
      return await sendEmailViaResend(options)
    default:
      throw new Error(`Неизвестный email провайдер: ${emailProvider}`)
  }
}

/**
 * Форматирование email шаблона для контактной формы
 */
export function formatContactEmail(data: {
  name: string
  email: string
  message: string
  type?: string
}) {
  return {
    subject: `Новая заявка: ${data.type === 'contact' ? 'Контактная форма' : 'Заявка'}`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #2563eb; color: white; padding: 20px; border-radius: 5px 5px 0 0; }
            .content { background: #f9fafb; padding: 20px; border-radius: 0 0 5px 5px; }
            .field { margin-bottom: 15px; }
            .label { font-weight: bold; color: #1f2937; }
            .value { color: #4b5563; margin-top: 5px; }
            .footer { margin-top: 20px; padding-top: 20px; border-top: 1px solid #e5e7eb; font-size: 12px; color: #6b7280; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Новая заявка с сайта Estate</h1>
            </div>
            <div class="content">
              <div class="field">
                <div class="label">Тип заявки:</div>
                <div class="value">${data.type || 'Контактная форма'}</div>
              </div>
              <div class="field">
                <div class="label">Имя:</div>
                <div class="value">${data.name}</div>
              </div>
              <div class="field">
                <div class="label">Email:</div>
                <div class="value">${data.email}</div>
              </div>
              <div class="field">
                <div class="label">Сообщение:</div>
                <div class="value">${data.message.replace(/\n/g, '<br>')}</div>
              </div>
              <div class="footer">
                <p>Отправлено: ${new Date().toLocaleString('ru-RU')}</p>
                <p>С сайта: Estate - Сайт недвижимости</p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `,
    text: `
Новая заявка с сайта Estate

Тип заявки: ${data.type || 'Контактная форма'}
Имя: ${data.name}
Email: ${data.email}
Сообщение: ${data.message}

Отправлено: ${new Date().toLocaleString('ru-RU')}
    `.trim()
  }
}

