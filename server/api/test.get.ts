export default defineEventHandler(() => {
  return {
    message: 'API работает из корня!',
    timestamp: new Date().toISOString()
  }
})




