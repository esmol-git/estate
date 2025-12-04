// Простая валидация данных
function validateContactForm(data: any) {
  const errors: string[] = []
  
  if (!data.name || data.name.length < 2) {
    errors.push('Имя должно содержать минимум 2 символа')
  }
  
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.push('Некорректный email адрес')
  }
  
  if (!data.message || data.message.length < 10) {
    errors.push('Сообщение должно содержать минимум 10 символов')
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

export default defineEventHandler(async (event) => {
  // Разрешаем только POST запросы
  if (event.method !== 'POST') {
    throw createError({
      statusCode: 405,
      message: 'Method not allowed'
    })
  }

  try {
    // Чтение тела запроса
    const body = await readBody(event)

    // Валидация данных
    const validation = validateContactForm(body)
    if (!validation.isValid) {
      throw createError({
        statusCode: 400,
        message: 'Ошибка валидации данных',
        data: validation.errors
      })
    }

    const validatedData = {
      name: body.name,
      email: body.email,
      message: body.message,
      type: body.type || 'contact'
    }

    // Получение переменных окружения
    const emailProvider = process.env.EMAIL_PROVIDER || 'resend'
    const emailFrom = process.env.EMAIL_FROM || 'noreply@estate.ru'
    const emailTo = process.env.EMAIL_TO || 'info@estate.ru'
    
    // Импорт утилит для отправки email
    const { sendEmail, formatContactEmail } = await import('../utils/email')
    
    // Форматирование email шаблона
    const emailTemplate = formatContactEmail(validatedData)
    
    // Отправка email
    try {
      await sendEmail({
        to: emailTo,
        from: emailFrom,
        subject: emailTemplate.subject,
        html: emailTemplate.html,
        text: emailTemplate.text,
        replyTo: validatedData.email,
      })
      
      console.log('Email успешно отправлен через', emailProvider)
    } catch (emailError: any) {
      console.error('Ошибка отправки email:', emailError)
      throw createError({
        statusCode: 500,
        message: `Не удалось отправить email: ${emailError.message || 'Unknown error'}`
      })
    }

    return {
      success: true,
      message: 'Сообщение успешно отправлено',
      data: {
        id: Date.now(),
        timestamp: new Date().toISOString()
      }
    }
  } catch (error: any) {
    // Обработка ошибок
    if (error.statusCode) {
      throw error // Пробрасываем ошибки валидации
    }

    // Обработка других ошибок
    console.error('Error sending email:', error)
    throw createError({
      statusCode: 500,
      message: error.message || 'Ошибка при отправке сообщения'
    })
  }
})




