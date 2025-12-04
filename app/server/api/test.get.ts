export default defineEventHandler(() => {
  return {
    message: 'API работает!',
    timestamp: new Date().toISOString()
  }
})




