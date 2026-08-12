// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    geminiApiKey: process.env.GEMINI_API_KEY || 'AIzaSyDjv2COkhgeV8fXCuqmUKsyp1YCAnxcS3g',
    public: {
      appName: 'PakatKarya',
      siteUrl: 'https://pakatkarya.zettia.my.id',
      geminiApiKey: process.env.GEMINI_API_KEY || 'AIzaSyDjv2COkhgeV8fXCuqmUKsyp1YCAnxcS3g'
    }
  },
  app: {
    buildAssetsDir: 'assets_app', // Avoids '_nuxt' underscore folder issue on cPanel!
    head: {
      title: 'PakatKarya - Platform CV ATS Cerdas & Ruang Belajar Micro-Learning',
      htmlAttrs: {
        lang: 'id'
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, maximum-scale=5' },
        { name: 'description', content: 'PakatKarya membantu pembuatan CV ATS terstandar HRD dengan Review AI Metuah dan modul Ruang Belajar micro-learning untuk UMKM & profesional.' },
        { name: 'keywords', content: 'CV ATS, PakatKarya, Generator CV ATS, Review AI Metuah, AI Metuah, Ruang Belajar UMKM, Cara Membuat QRIS, Branding Produk, Gemastik' },
        { name: 'author', content: 'PakatKarya Team' },
        { name: 'theme-color', content: '#059669' },

        // OpenGraph (Facebook, WhatsApp, Telegram Preview)
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://pakatkarya.zettia.my.id/' },
        { property: 'og:site_name', content: 'PakatKarya' },
        { property: 'og:title', content: 'PakatKarya - Platform CV ATS Cerdas & Ruang Belajar Micro-Learning' },
        { property: 'og:description', content: 'Buat CV ATS lolos screening HRD dengan Review AI Metuah & ikuti mini kuis bisnis UMKM di Ruang Belajar.' },
        { property: 'og:image', content: 'https://pakatkarya.zettia.my.id/logo.png' },
        { property: 'og:locale', content: 'id_ID' },

        // Twitter Card Meta
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:url', content: 'https://pakatkarya.zettia.my.id/' },
        { name: 'twitter:title', content: 'PakatKarya - CV ATS Cerdas & Ruang Belajar' },
        { name: 'twitter:description', content: 'Buat CV ATS lolos screening HRD dengan Review AI Metuah & ikuti mini kuis bisnis UMKM di Ruang Belajar.' },
        { name: 'twitter:image', content: 'https://pakatkarya.zettia.my.id/logo.png' },

        // Mobile PWA Capable
        { name: 'mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-status-bar-style', content: 'default' },
        { name: 'apple-mobile-web-app-title', content: 'PakatKarya' }
      ],
      link: [
        { rel: 'canonical', href: 'https://pakatkarya.zettia.my.id/' },
        { rel: 'manifest', href: '/manifest.json' },
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'shortcut icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', href: '/favicon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }
      ],
      script: [
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'SoftwareApplication',
                'name': 'PakatKarya',
                'url': 'https://pakatkarya.zettia.my.id/',
                'applicationCategory': 'EducationalApplication',
                'operatingSystem': 'All',
                'offers': {
                  '@type': 'Offer',
                  'price': '0',
                  'priceCurrency': 'IDR'
                },
                'description': 'Platform Pembuatan CV ATS Cerdas dengan Review AI Metuah & Ruang Belajar Micro-Learning UMKM.'
              },
              {
                '@type': 'EducationalOrganization',
                'name': 'PakatKarya Ruang Belajar',
                'url': 'https://pakatkarya.zettia.my.id/',
                'description': 'Modul Micro-learning & Mini Kuis Interaktif UMKM & Karir.'
              }
            ]
          })
        }
      ]
    }
  }
})
