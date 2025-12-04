// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  srcDir: 'app',
  // Явно указываем, что server routes находятся в app/server
  serverDir: 'app/server',
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  modules: [
    '@nuxt/ui', // Включает @nuxt/icon и @nuxtjs/tailwindcss автоматически
    '@nuxt/image',
    '@pinia/nuxt'
  ],


  // Настройка Nuxt UI
  colorMode: {
    preference: 'light', // По умолчанию светлая тема
    fallback: 'light',
    classSuffix: ''
  },

  css: [
    '@/assets/css/main.css'
  ],

  // Настройка @nuxt/image
  image: {
    quality: 80,
    format: ['webp', 'jpg', 'png'],
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      xxl: 1536,
    },
    densities: [1, 2],
    presets: {
      avatar: {
        modifiers: {
          format: 'webp',
          width: 100,
          height: 100
        }
      }
    }
  },

  // Настройка page transitions
  app: {
    pageTransition: { 
      name: 'page', 
      mode: 'out-in' 
    }
  },

  // Runtime config для email
  runtimeConfig: {
    // Публичные переменные (доступны на клиенте)
    public: {
      // Здесь можно добавить публичные настройки если нужно
    },
    // Приватные переменные (только на сервере)
    // Используем функцию для доступа к process.env
    emailProvider: '',
    resendApiKey: '',
    emailFrom: '',
    emailTo: '',
    smtpHost: '',
    smtpPort: '',
    smtpSecure: false,
    smtpUser: '',
    smtpPass: '',
  },

  // Оптимизация производительности
  experimental: {
    payloadExtraction: false, // Отключаем извлечение payload для лучшей производительности
  },

  // Оптимизация сборки
  vite: {
    build: {
      cssCodeSplit: true, // Разделение CSS для лучшей загрузки
      rollupOptions: {
        output: {
          manualChunks: {
            'swiper': ['swiper/vue', 'swiper/modules'],
            'vuelidate': ['@vuelidate/core', '@vuelidate/validators'],
          }
        }
      }
    },
    optimizeDeps: {
      include: ['swiper/vue', 'swiper/modules']
    }
  },

})
