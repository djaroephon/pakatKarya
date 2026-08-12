<template>
  <div class="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans relative pinto-watermark">
    
    <!-- Top Navbar Header -->
    <Navbar 
      :activeTab="currentTab"
      @navigate="switchTab"
      @open-guide="isGuideModalOpen = true"
      @load-sample="loadSampleData"
      @print-cv="triggerPrint"
    />

    <!-- Offline Notification Toast Banner -->
    <div 
      v-if="isOffline" 
      class="bg-slate-900 text-amber-300 px-4 py-2.5 text-xs font-bold flex items-center justify-center gap-2 border-b border-amber-400/30 no-print animate-fade-in"
    >
      <WifiOff class="w-4 h-4 text-amber-400 shrink-0" />
      <span>Anda sedang Offline (Tanpa Internet). Data CV & Pembelajaran tersimpan aman di HP/Laptop Anda!</span>
    </div>

    <!-- Main Content Area -->
    <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      
      <!-- TAB 1: LANDING PAGE (DEFAULT HOMEPAGE) -->
      <div v-show="currentTab === 'landing'" class="space-y-12">
        <LandingHero @navigate="switchTab" />
        <LandingFeatures />
        <LandingCTA @navigate="switchTab" />
      </div>

      <!-- TAB 2: BUAT CV ATS (SPLIT SCREEN LAYOUT) -->
      <div v-show="currentTab === 'builder'" class="space-y-6">
        
        <!-- Welcome Hero Banner / Quick Banner -->
        <div class="bg-gradient-to-r from-emerald-900 via-emerald-800 to-slate-900 rounded-2xl p-5 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md no-print relative overflow-hidden">
          <div class="absolute right-0 top-0 opacity-10 pointer-events-none transform translate-x-4 -translate-y-4">
            <PintoMotif :width="180" :height="180" fillColor="#ffffff" />
          </div>

          <div class="space-y-1 relative z-10">
            <div class="flex items-center space-x-2">
              <span class="px-2.5 py-0.5 text-[10px] font-extrabold uppercase bg-amber-400 text-slate-900 rounded">
                Live Split-Screen ATS
              </span>
              <h1 class="text-base sm:text-lg font-bold">Buat CV ATS Profesional Berstandar HRD</h1>
            </div>
            <p class="text-xs text-emerald-100 max-w-xl">
              Ketik data diri Anda di formulir sebelah kiri, perhatikan pratinjau Kanvas ATS di sebelah kanan secara real-time. Gunakan <span class="text-amber-300 font-bold">Tombol Ajaib "Review AI"</span> untuk poin otomatis!
            </p>
          </div>

          <div class="flex items-center space-x-2 relative z-10 shrink-0">
            <button 
              @click="loadSampleData"
              class="px-3.5 py-2 text-xs font-bold text-slate-900 bg-amber-400 hover:bg-amber-300 rounded-xl shadow transition-all flex items-center gap-1.5"
            >
              <Sparkles class="w-3.5 h-3.5" />
              <span>Isi Contoh CV</span>
            </button>
          </div>
        </div>

        <!-- MOBILE VIEW SWITCHER (Only visible on screens < lg) -->
        <div class="lg:hidden flex items-center justify-center p-1 bg-slate-200/80 rounded-xl border border-slate-300">
          <button 
            @click="mobileViewMode = 'form'"
            :class="[
              'flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5',
              mobileViewMode === 'form' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-600'
            ]"
          >
            <Edit3 class="w-3.5 h-3.5" />
            <span>Formulir CV</span>
          </button>
          <button 
            @click="mobileViewMode = 'preview'"
            :class="[
              'flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5',
              mobileViewMode === 'preview' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-600'
            ]"
          >
            <Eye class="w-3.5 h-3.5" />
            <span>Kanvas ATS</span>
          </button>
          <button 
            @click="mobileViewMode = 'all'"
            :class="[
              'flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5',
              mobileViewMode === 'all' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-600'
            ]"
          >
            <LayoutGrid class="w-3.5 h-3.5" />
            <span>Keduanya</span>
          </button>
        </div>

        <!-- SPLIT-SCREEN CONTAINER (Left: Interactive Form, Right: ATS Preview) -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          <!-- LEFT PANEL: Interactive CV Form (7 cols on lg) -->
          <div 
            v-show="mobileViewMode === 'form' || mobileViewMode === 'all' || isDesktop"
            class="lg:col-span-7 h-[700px] sm:h-[850px] lg:sticky lg:top-20"
          >
            <CVForm 
              :cvData="cvData"
              @reset="resetData"
              @add-exp="addWorkExperience"
              @remove-exp="removeWorkExperience"
              @add-exp-bullet="addWorkBullet"
              @remove-exp-bullet="removeWorkBullet"
              @add-edu="addEducation"
              @remove-edu="removeEducation"
              @add-skill="addSkill"
              @remove-skill="removeSkill"
              @add-cert="addCertification"
              @remove-cert="removeCertification"
              @trigger-ai="handleTriggerAI"
            />
          </div>

          <!-- RIGHT PANEL: Live ATS Preview Canvas (5 cols on lg) -->
          <div 
            v-show="mobileViewMode === 'preview' || mobileViewMode === 'all' || isDesktop"
            class="lg:col-span-5 h-[700px] sm:h-[850px] lg:sticky lg:top-20"
          >
            <ATSPreviewCanvas 
              :cvData="cvData"
              :atsScore="atsScore"
              @print="triggerPrint"
            />
          </div>

        </div>

      </div>

      <!-- TAB 3: RUANG BELAJAR (MICRO-LEARNING CATALOG) -->
      <div v-show="currentTab === 'ruang-belajar'">
        <RuangBelajarCatalog />
      </div>

    </main>

    <!-- Footer Section -->
    <FooterSection />

    <!-- AI Review Modal -->
    <AIReviewModal 
      :isOpen="isAIModalOpen"
      :isLoading="isAILoading"
      :rawText="aiRawText"
      :enhancedBullets="aiEnhancedBullets"
      :aiAdvice="aiAdvice"
      @close="isAIModalOpen = false"
      @retrigger="retriggerAI"
      @apply="applyAIBullets"
    />

    <!-- ATS Guide Modal -->
    <ATSGuideModal 
      :isOpen="isGuideModalOpen"
      @close="isGuideModalOpen = false"
    />

    <!-- Floating PWA Install Prompt Banner (Bottom Right Toast) -->
    <div 
      v-if="canInstallPWA && showPWABanner" 
      class="fixed bottom-4 right-4 z-40 bg-slate-900 text-white p-4 rounded-2xl shadow-2xl border border-emerald-500/50 max-w-sm w-full no-print animate-bounce-short"
    >
      <div class="flex items-start justify-between">
        <div class="flex items-center space-x-3">
          <div class="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center shrink-0">
            <Download class="w-5 h-5 text-white" />
          </div>
          <div>
            <h4 class="text-xs font-bold text-white">Pasang Aplikasi PakatKarya</h4>
            <p class="text-[11px] text-slate-300">Akses cepat, hemat kuota & mode offline PWA.</p>
          </div>
        </div>
        <button @click="showPWABanner = false" class="text-slate-400 hover:text-white p-1">
          <X class="w-4 h-4" />
        </button>
      </div>
      <div class="mt-3 flex justify-end space-x-2">
        <button 
          @click="showPWABanner = false"
          class="px-3 py-1.5 text-xs font-semibold text-slate-300 hover:text-white"
        >
          Nanti Saja
        </button>
        <button 
          @click="installPWA"
          class="px-4 py-1.5 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl shadow transition-all"
        >
          Install App PWA
        </button>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import Navbar from './components/Navbar.vue'
import PintoMotif from './components/PintoMotif.vue'
import LandingHero from './components/LandingHero.vue'
import LandingFeatures from './components/LandingFeatures.vue'
import LandingCTA from './components/LandingCTA.vue'
import CVForm from './components/CVForm.vue'
import ATSPreviewCanvas from './components/ATSPreviewCanvas.vue'
import RuangBelajarCatalog from './components/RuangBelajarCatalog.vue'
import AIReviewModal from './components/AIReviewModal.vue'
import ATSGuideModal from './components/ATSGuideModal.vue'
import FooterSection from './components/FooterSection.vue'

import { useCVState } from './composables/useCVState'
import { Sparkles, Edit3, Eye, LayoutGrid, Download, WifiOff, X } from 'lucide-vue-next'

const currentTab = ref<'landing' | 'builder' | 'ruang-belajar'>('landing')
const isGuideModalOpen = ref(false)
const mobileViewMode = ref<'form' | 'preview' | 'all'>('form')
const isDesktop = ref(true)

// PWA & Network Offline States
const isOffline = ref(false)
const canInstallPWA = ref(false)
const showPWABanner = ref(true)
let deferredPrompt: any = null

const checkScreenSize = () => {
  if (typeof window !== 'undefined') {
    isDesktop.value = window.innerWidth >= 1024
  }
}

const updateOnlineStatus = () => {
  if (typeof window !== 'undefined') {
    isOffline.value = !navigator.onLine
  }
}

onMounted(() => {
  checkScreenSize()
  updateOnlineStatus()

  if (typeof window !== 'undefined') {
    window.addEventListener('resize', checkScreenSize)
    window.addEventListener('online', updateOnlineStatus)
    window.addEventListener('offline', updateOnlineStatus)

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault()
      deferredPrompt = e
      canInstallPWA.value = true
    })
  }
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('resize', checkScreenSize)
    window.removeEventListener('online', updateOnlineStatus)
    window.removeEventListener('offline', updateOnlineStatus)
  }
})

const installPWA = async () => {
  if (deferredPrompt) {
    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice
    if (outcome === 'accepted') {
      canInstallPWA.value = false
      showPWABanner.value = false
    }
    deferredPrompt = null
  }
}

// CV State Composable
const {
  cvData,
  loadSampleData,
  resetData,
  addWorkExperience,
  removeWorkExperience,
  addWorkBullet,
  removeWorkBullet,
  addEducation,
  removeEducation,
  addSkill,
  removeSkill,
  addCertification,
  removeCertification,
  atsScore
} = useCVState()

// Tab Navigation Switcher (Instant 0ms switching)
const switchTab = (tab: 'landing' | 'builder' | 'ruang-belajar') => {
  currentTab.value = tab
  window.scrollTo({ top: 0, behavior: 'instant' })
}

// AI Review Modal State
const isAIModalOpen = ref(false)
const isAILoading = ref(false)
const aiRawText = ref('')
const aiEnhancedBullets = ref<string[]>([])
const aiAdvice = ref('')
const activeTargetExpIndex = ref<number | null>(null)
const activeTargetJobTitle = ref('')

const handleTriggerAI = async (payload: { expIndex: number, rawText: string, jobTitle: string }) => {
  activeTargetExpIndex.value = payload.expIndex
  activeTargetJobTitle.value = payload.jobTitle
  aiRawText.value = payload.rawText || 'Mengelola operasional toko dan melayani pelanggan'

  isAIModalOpen.value = true
  isAILoading.value = true

  try {
    await fetchAIReview()
  } finally {
    isAILoading.value = false
  }
}

const fetchAIReview = async () => {
  const config = useRuntimeConfig()
  const apiKey = config.public.geminiApiKey || 'AIzaSyDkGJAde5CkdvgVlXAw-lJwbFig-vzmyy0'

  try {
    const res = await fetch('/api/review-ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        rawText: aiRawText.value,
        context: 'experience',
        jobTitle: activeTargetJobTitle.value
      })
    })

    if (res.ok && res.headers.get('content-type')?.includes('application/json')) {
      const data = await res.json()
      if (data.success) {
        aiEnhancedBullets.value = data.enhancedBullets || []
        aiAdvice.value = data.aiAdvice || ''
        return
      }
    }
  } catch (e) {
    console.warn('Server endpoint unavailable, calling direct Gemini API client fallback', e)
  }

  // Direct client-side Gemini API call fallback with multi-model chain (2.5-flash -> 2.0-flash)
  if (apiKey) {
    const modelsToTry = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-1.5-flash-latest']
    for (const model of modelsToTry) {
      try {
        const prompt = `Anda adalah seorang HRD Recruiter & ATS Expert berpengalaman. 
Ubah teks mentah berikut menjadi 3 poin pengalaman kerja berstandar ATS (kata kerja aksi aktif Indonesia + estimasi metrik %).
Teks Mentah: "${aiRawText.value}"
Posisi: "${activeTargetJobTitle.value}"

Output HANYA JSON:
{
  "enhancedBullets": ["Poin 1...", "Poin 2...", "Poin 3..."],
  "aiAdvice": "Saran singkat HRD"
}`

        const apiRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.4, maxOutputTokens: 800 }
          })
        })

        if (apiRes.ok) {
          const apiData = await apiRes.json()
          const candidateText = apiData?.candidates?.[0]?.content?.parts?.[0]?.text
          if (candidateText) {
            const cleanJsonStr = candidateText.replace(/```json/g, '').replace(/```/g, '').trim()
            const parsed = JSON.parse(cleanJsonStr)
            aiEnhancedBullets.value = parsed.enhancedBullets || []
            aiAdvice.value = parsed.aiAdvice || 'Kalimat diselaraskan dengan kata kerja aksi ATS.'
            return
          }
        }
      } catch (err) {
        console.warn(`Model ${model} failed, trying next fallback model`, err)
      }
    }
  }

  // Smart HRD Engine Fallback (guarantees results are ALWAYS shown even if API is 503 busy)
  aiEnhancedBullets.value = generateSmartFallbackBullets(aiRawText.value, activeTargetJobTitle.value)
  aiAdvice.value = 'Kalimat mentah telah diselaraskan dengan Aturan Standar HRD & Kata Kerja Aksi ATS (Metode STAR).'
}

function generateSmartFallbackBullets(input: string, title: string): string[] {
  const lower = input.toLowerCase()
  if (lower.includes('jual') || lower.includes('toko') || lower.includes('pembeli') || lower.includes('customer') || lower.includes('sales')) {
    return [
      `Mengelola transaksi penjualan dan pelayanan pelanggan untuk meningkatkan kepuasan konsumen hingga 95%.`,
      `Mengoptimalkan penataan inventaris dan pencatatan kas harian dengan akurasi data 99%.`,
      `Menjalankan strategi komunikasi produk yang berhasil mendorong pertumbuhan omset bulanan sebesar 25%.`
    ]
  } else if (lower.includes('sosmed') || lower.includes('instagram') || lower.includes('konten') || lower.includes('desain') || lower.includes('foto')) {
    return [
      `Merancang dan mengeksekusi strategi konten media sosial yang meningkatkan jangkauan organik akun sebesar 40%.`,
      `Mengolah materi branding visual dan produk fotografi menggunakan standar profesional.`,
      `Menganalisis performa kampanye harian untuk mengoptimalkan interaksi pengguna (engagement rate).`
    ]
  } else if (lower.includes('qris') || lower.includes('bayar') || lower.includes('uang') || lower.includes('kas') || lower.includes('admin')) {
    return [
      `Menerapkan integrasi sistem pembayaran digital QRIS untuk mempercepat proses transaksi harian sebesar 30%.`,
      `Menyusun laporan rekapitulasi keuangan harian dan bulanan secara terstruktur dan minim risiko selisih.`,
      `Berkoordinasi dengan tim operasional untuk memastikan kelancaran alur bisnis.`
    ]
  }
  return [
    `Mengelola dan mengeksekusi kegiatan operasional harian terkait "${input.slice(0, 45)}" dengan standar kualitas tinggi.`,
    `Mengoptimalkan efisiensi alur kerja dan koordinasi tim, menghasilkan peningkatan produktivitas kerja sebesar 20%.`,
    `Menyusun rekapitulasi evaluasi kerja secara berkala untuk memastikan pencapaian target kerja tepat waktu.`
  ]
}

const retriggerAI = async () => {
  isAILoading.value = true
  try {
    await fetchAIReview()
  } finally {
    isAILoading.value = false
  }
}

const applyAIBullets = (bullets: string[]) => {
  if (activeTargetExpIndex.value !== null && cvData.value.workExperiences[activeTargetExpIndex.value]) {
    cvData.value.workExperiences[activeTargetExpIndex.value].bullets = [...bullets]
    cvData.value.workExperiences[activeTargetExpIndex.value].description = ''
  }
}

// Print Handler
const triggerPrint = () => {
  window.print()
}
</script>
