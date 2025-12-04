export default defineAppConfig({
  ui: {
    primary: 'red', // Используем red, но переопределим через Tailwind
    gray: 'slate',
    button: {
      variants: {
        outline: 'border-2 border-primary-500 text-primary-600 bg-transparent hover:bg-primary-50 dark:hover:bg-primary-900/20'
      }
    }
  }
})

