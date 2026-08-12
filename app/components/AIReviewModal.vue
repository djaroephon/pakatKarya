<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in no-print">
    <div class="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
      
      <!-- Modal Header -->
      <div class="px-6 py-4 bg-gradient-to-r from-emerald-800 via-emerald-700 to-emerald-900 text-white flex items-center justify-between relative overflow-hidden">
        <div class="absolute right-0 top-0 opacity-10 pointer-events-none transform translate-x-4 -translate-y-4">
          <PintoMotif :width="160" :height="160" fillColor="#ffffff" />
        </div>
        
        <div class="flex items-center space-x-3 z-10">
          <div class="w-10 h-10 rounded-xl bg-amber-400 text-slate-900 flex items-center justify-center font-bold shadow-md">
            <Sparkles class="w-5 h-5 text-amber-900 animate-spin-slow" />
          </div>
          <div>
            <h3 class="text-lg font-bold flex items-center gap-2">
              Review AI Meutuah
              <span class="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-amber-400/30 text-amber-200 border border-amber-400/40">
                AI Cerdas
              </span>
            </h3>
            <p class="text-xs text-emerald-100">Optimalisasi Kalimat CV dengan Kata Kerja Aksi Standar HRD</p>
          </div>
        </div>

        <button 
          @click="emit('close')"
          class="z-10 p-1.5 rounded-lg text-emerald-200 hover:text-white hover:bg-emerald-600/50 transition-all"
        >
          <X class="w-5 h-5" />
        </button>
      </div>

      <!-- Modal Body -->
      <div class="p-6 overflow-y-auto space-y-6">
        
        <!-- Loading State -->
        <div v-if="isLoading" class="py-12 flex flex-col items-center justify-center text-center space-y-4">
          <div class="relative w-20 h-20">
            <div class="absolute inset-0 rounded-full border-4 border-emerald-200 border-t-emerald-600 animate-spin"></div>
            <div class="absolute inset-2 rounded-full border-4 border-amber-200 border-b-amber-500 animate-spin-reverse"></div>
            <div class="absolute inset-0 flex items-center justify-center text-emerald-600 font-bold">
              <Sparkles class="w-8 h-8 text-emerald-600 animate-pulse" />
            </div>
          </div>
          <div>
            <h4 class="text-base font-bold text-slate-800">Mengasah Poin Pengalaman Kerja...</h4>
            <p class="text-xs text-slate-500 max-w-sm mt-1">
              AI sedang menyelaraskan kalimat Anda dengan kata kerja aksi aktif (Metode STAR) & standar Applicant Tracking System (ATS).
            </p>
          </div>
        </div>

        <!-- Result View -->
        <div v-else class="space-y-6">
          
          <!-- Original Raw Input Card -->
          <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
            <div class="flex items-center justify-between text-xs font-bold text-slate-500 mb-2">
              <span class="flex items-center gap-1">
                <FileText class="w-3.5 h-3.5" />
                Catatan Mentah Pengguna
              </span>
              <span class="text-slate-400">Sebelum</span>
            </div>
            <p class="text-sm text-slate-700 italic">"{{ rawText }}"</p>
          </div>

          <!-- HRD AI Advice Badge -->
          <div v-if="aiAdvice" class="p-3.5 bg-amber-50 border border-amber-200/80 rounded-xl flex items-start space-x-3 text-xs text-amber-900">
            <Info class="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span class="font-bold">Saran Evaluasi HRD: </span>
              <span>{{ aiAdvice }}</span>
            </div>
          </div>

          <!-- AI Enhanced Action Bullets -->
          <div class="space-y-3">
            <div class="flex items-center justify-between">
              <h4 class="text-sm font-bold text-slate-800 flex items-center gap-2">
                <CheckCircle2 class="w-4 h-4 text-emerald-600" />
                Rekomendasi Poin ATS Berstandar HRD (Metode STAR):
              </h4>
              <span class="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                Siap Diterapkan
              </span>
            </div>

            <div class="space-y-2">
              <div 
                v-for="(bullet, index) in enhancedBullets" 
                :key="index"
                class="p-3 bg-emerald-50/50 border border-emerald-200/70 hover:border-emerald-400 rounded-xl text-sm text-slate-800 flex items-start space-x-3 group transition-all"
              >
                <span class="w-5 h-5 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {{ index + 1 }}
                </span>
                <span class="flex-1 font-medium leading-relaxed">{{ bullet }}</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      <!-- Modal Footer -->
      <div v-if="!isLoading" class="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
        <button 
          @click="emit('retrigger')"
          class="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-emerald-700 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl transition-all flex items-center gap-1.5"
        >
          <RotateCw class="w-3.5 h-3.5" />
          <span>Generasi Ulang</span>
        </button>

        <div class="flex items-center space-x-3">
          <button 
            @click="emit('close')"
            class="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200/60 rounded-xl transition-all"
          >
            Batal
          </button>
          
          <button 
            @click="applyToCV"
            class="px-5 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 rounded-xl shadow-md shadow-emerald-600/20 active:scale-95 transition-all flex items-center gap-2"
          >
            <Check class="w-4 h-4" />
            <span>Terapkan ke CV Saya</span>
          </button>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { Sparkles, X, FileText, Info, CheckCircle2, RotateCw, Check } from 'lucide-vue-next'
import PintoMotif from './PintoMotif.vue'

const props = defineProps<{
  isOpen: boolean
  isLoading: boolean
  rawText: string
  enhancedBullets: string[]
  aiAdvice: string
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'retrigger'): void
  (e: 'apply', bullets: string[]): void
}>()

const applyToCV = () => {
  emit('apply', props.enhancedBullets)
  emit('close')
}
</script>
