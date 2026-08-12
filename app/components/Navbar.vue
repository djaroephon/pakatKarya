<template>
  <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs transition-all no-print">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 sm:h-20">
        
        <!-- Brand Logo & Identity -->
        <div class="flex items-center space-x-3 cursor-pointer group" @click="emit('navigate', 'landing')">
          <div class="relative flex items-center justify-center rounded-2xl overflow-hidden shadow-emerald-glow group-hover:scale-105 transition-transform duration-300">
            <img 
              src="/logo.png" 
              alt="PakatKarya Logo" 
              class="h-10 sm:h-12 w-auto object-contain rounded-xl"
            />
          </div>

          <div class="flex flex-col">
            <span class="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
              Pakat<span class="text-emerald-600">Karya</span>
            </span>
            <p class="text-[11px] text-slate-500 font-semibold tracking-tight hidden sm:block">
              Platform CV ATS & Ruang Belajar Micro-Learning
            </p>
          </div>
        </div>

        <!-- Navigation Links (Desktop) -->
        <nav class="hidden md:flex items-center space-x-1 bg-slate-100/90 p-1.5 rounded-2xl border border-slate-200/70 shadow-2xs">
          <button
            @click="emit('navigate', 'landing')"
            :class="[
              'px-4 py-2 text-sm font-bold rounded-xl transition-all flex items-center space-x-2',
              activeTab === 'landing'
                ? 'bg-white text-emerald-700 shadow-sm border border-slate-200/60'
                : 'text-slate-600 hover:text-emerald-600 hover:bg-slate-50'
            ]"
          >
            <Home class="w-4 h-4 text-emerald-600" />
            <span>Beranda</span>
          </button>

          <button
            @click="emit('navigate', 'builder')"
            :class="[
              'px-4 py-2 text-sm font-bold rounded-xl transition-all flex items-center space-x-2',
              activeTab === 'builder'
                ? 'bg-white text-emerald-700 shadow-sm border border-slate-200/60'
                : 'text-slate-600 hover:text-emerald-600 hover:bg-slate-50'
            ]"
          >
            <FileText class="w-4 h-4 text-emerald-600" />
            <span>Buat CV ATS</span>
          </button>

          <!-- Ruang Belajar Button (Clean Icon & Text Alignment) -->
          <button
            @click="emit('navigate', 'ruang-belajar')"
            :class="[
              'px-4 py-2 text-sm font-bold rounded-xl transition-all flex items-center space-x-2',
              activeTab === 'ruang-belajar'
                ? 'bg-white text-emerald-700 shadow-sm border border-slate-200/60'
                : 'text-slate-600 hover:text-emerald-600 hover:bg-slate-50'
            ]"
          >
            <BookOpen class="w-4 h-4 text-amber-500 shrink-0" />
            <span>Ruang Belajar</span>
          </button>

          <button
            @click="emit('open-guide')"
            class="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-emerald-600 hover:bg-slate-50 rounded-xl transition-all flex items-center space-x-1.5"
          >
            <HelpCircle class="w-4 h-4 text-slate-500" />
            <span>Panduan ATS</span>
          </button>
        </nav>

        <!-- Right Quick Actions Header Group -->
        <div class="flex items-center space-x-2 sm:space-x-3">
          
          <button
            v-if="activeTab === 'builder'"
            @click="emit('load-sample')"
            class="hidden sm:flex items-center space-x-1.5 px-3.5 py-2 text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300/80 rounded-xl transition-all shadow-xs"
            title="Muat contoh CV terisi lengkap"
          >
            <Sparkles class="w-3.5 h-3.5 text-emerald-600" />
            <span>Isi Sample CV</span>
          </button>

          <!-- PWA INSTALL BUTTON (Placed cleanly on the far right) -->
          <button
            v-if="canInstallPWA"
            @click="installPWA"
            class="flex items-center space-x-1.5 px-3 py-2 text-xs font-bold text-amber-900 bg-amber-100 hover:bg-amber-200 border border-amber-300 rounded-xl transition-all shadow-xs"
            title="Install PakatKarya di HP/Desktop"
          >
            <Download class="w-3.5 h-3.5 text-amber-700 shrink-0" />
            <span class="hidden sm:inline">Install App</span>
          </button>

          <button
            @click="emit('navigate', 'builder')"
            class="flex items-center space-x-1.5 sm:space-x-2 px-3.5 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-extrabold text-white bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 rounded-xl shadow-md shadow-emerald-600/20 active:scale-95 transition-all"
          >
            <FileText class="w-4 h-4" />
            <span>Mulai Buat CV</span>
          </button>
        </div>
      </div>

      <!-- Mobile Navigation Bar -->
      <div class="md:hidden flex border-t border-slate-200/80 py-2 space-x-1">
        <button
          @click="emit('navigate', 'landing')"
          :class="[
            'flex-1 py-1.5 text-xs font-bold rounded-xl text-center flex items-center justify-center space-x-1.5',
            activeTab === 'landing' ? 'bg-emerald-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700'
          ]"
        >
          <Home class="w-3.5 h-3.5" />
          <span>Beranda</span>
        </button>

        <button
          @click="emit('navigate', 'builder')"
          :class="[
            'flex-1 py-1.5 text-xs font-bold rounded-xl text-center flex items-center justify-center space-x-1.5',
            activeTab === 'builder' ? 'bg-emerald-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700'
          ]"
        >
          <FileText class="w-3.5 h-3.5" />
          <span>Buat CV</span>
        </button>

        <!-- Clean Mobile Ruang Belajar Button -->
        <button
          @click="emit('navigate', 'ruang-belajar')"
          :class="[
            'flex-1 py-1.5 text-xs font-bold rounded-xl text-center flex items-center justify-center space-x-1.5',
            activeTab === 'ruang-belajar' ? 'bg-emerald-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700'
          ]"
        >
          <BookOpen :class="['w-3.5 h-3.5 shrink-0', activeTab === 'ruang-belajar' ? 'text-amber-300' : 'text-amber-500']" />
          <span>Ruang Belajar</span>
        </button>

        <button
          @click="emit('open-guide')"
          class="py-1.5 px-3 text-xs font-semibold rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center"
        >
          <HelpCircle class="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Home, FileText, BookOpen, HelpCircle, Sparkles, Download } from 'lucide-vue-next'

defineProps<{
  activeTab: 'landing' | 'builder' | 'ruang-belajar'
}>()

const emit = defineEmits<{
  (e: 'navigate', tab: 'landing' | 'builder' | 'ruang-belajar'): void
  (e: 'open-guide'): void
  (e: 'load-sample'): void
  (e: 'print-cv'): void
}>()

const canInstallPWA = ref(false)
let deferredPrompt: any = null

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault()
      deferredPrompt = e
      canInstallPWA.value = true
    })
  }
})

const installPWA = async () => {
  if (deferredPrompt) {
    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice
    if (outcome === 'accepted') {
      canInstallPWA.value = false
    }
    deferredPrompt = null
  }
}
</script>
