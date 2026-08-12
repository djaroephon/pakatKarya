import { defineNuxtPlugin } from '#app'

export default defineNuxtPlugin(() => {
  if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').then(
        (registration) => {
          console.log('PakatKarya PWA Service Worker registered successfully:', registration.scope)
        },
        (err) => {
          console.warn('Service Worker registration failed:', err)
        }
      )
    })
  }
})
