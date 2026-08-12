<template>
  <section class="py-16 bg-slate-50 relative overflow-hidden">
    
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      <!-- CTA Container Card for Ruang Belajar -->
      <div class="bg-gradient-to-r from-emerald-900 via-emerald-800 to-slate-900 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl border border-emerald-600/30">
        
        <div class="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-x-12 translate-y-12 -z-0">
          <PintoMotif :width="360" :height="360" fillColor="#ffffff" accentColor="#fbbf24" />
        </div>

        <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <!-- Text left -->
          <div class="lg:col-span-7 space-y-4 text-left">
            <div class="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-bold uppercase tracking-wider">
              <BookOpen class="w-4 h-4" />
              <span>Modul Artikel Ringkas & Mini Kuis Interaktif</span>
            </div>

            <h2 class="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Tingkatkan Skala Usaha & Skill Digital di <span class="text-amber-400">Ruang Belajar</span>
            </h2>

            <p class="text-sm sm:text-base text-emerald-100 font-medium leading-relaxed">
              Pelajari langkah praktis pendaftaran <span class="text-white font-bold">QRIS Usaha</span>, <span class="text-white font-bold">branding produk lokal</span>, fotografi HP estetik, hingga pembuatan CV ATS. Ikuti mini kuisnya dan kumpulkan <span class="text-amber-300 font-bold">Poin Meutuah XP!</span>
            </p>

            <!-- Popular Modules List -->
            <div class="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold text-emerald-200">
              <div class="flex items-center gap-2 bg-emerald-900/60 p-2.5 rounded-xl border border-emerald-600/40">
                <CheckCircle2 class="w-4 h-4 text-amber-400 shrink-0" />
                <span>Pendaftaran QRIS UMKM</span>
              </div>
              <div class="flex items-center gap-2 bg-emerald-900/60 p-2.5 rounded-xl border border-emerald-600/40">
                <CheckCircle2 class="w-4 h-4 text-amber-400 shrink-0" />
                <span>Branding Produk Lokal</span>
              </div>
              <div class="flex items-center gap-2 bg-emerald-900/60 p-2.5 rounded-xl border border-emerald-600/40">
                <CheckCircle2 class="w-4 h-4 text-amber-400 shrink-0" />
                <span>Fotografi Produk dengan HP</span>
              </div>
              <div class="flex items-center gap-2 bg-emerald-900/60 p-2.5 rounded-xl border border-emerald-600/40">
                <CheckCircle2 class="w-4 h-4 text-amber-400 shrink-0" />
                <span>Mini Kuis + Claim XP</span>
              </div>
            </div>

            <div class="pt-4 flex flex-wrap gap-4">
              <button 
                @click="emit('navigate', 'ruang-belajar')"
                class="px-6 py-3.5 text-sm font-extrabold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl shadow-lg transition-all flex items-center gap-2 group"
              >
                <BookOpen class="w-4 h-4" />
                <span>Buka Ruang Belajar & Kuis</span>
                <ArrowRight class="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button 
                @click="emit('navigate', 'builder')"
                class="px-6 py-3.5 text-sm font-bold text-white bg-emerald-700/80 hover:bg-emerald-700 rounded-xl border border-emerald-500/50 transition-all flex items-center gap-2"
              >
                <FileText class="w-4 h-4 text-amber-300" />
                <span>Buat CV ATS Sekarang</span>
              </button>
            </div>
          </div>

          <!-- Feature Cards right -->
          <div class="lg:col-span-5 grid grid-cols-1 gap-3">
            <div 
              @click="emit('navigate', 'ruang-belajar')"
              class="p-4 bg-white/10 backdrop-blur-md border border-white/10 hover:border-amber-400/50 rounded-2xl cursor-pointer transition-all flex items-center space-x-4 group"
            >
              <div class="w-12 h-12 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold text-lg shrink-0 group-hover:scale-105 transition-transform">
                <Trophy class="w-6 h-6 text-slate-950" />
              </div>
              <div>
                <span class="text-[10px] uppercase font-bold text-amber-300">Uji Pemahaman</span>
                <h4 class="text-sm font-bold text-white group-hover:text-amber-300 transition-colors">
                  Mini Kuis Interaktif (+100 XP)
                </h4>
                <p class="text-xs text-emerald-200">Umpan balik instan & penjelasan HRD</p>
              </div>
            </div>

            <div 
              @click="emit('navigate', 'ruang-belajar')"
              class="p-4 bg-white/10 backdrop-blur-md border border-white/10 hover:border-amber-400/50 rounded-2xl cursor-pointer transition-all flex items-center space-x-4 group"
            >
              <div class="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-lg shrink-0 group-hover:scale-105 transition-transform">
                <BookOpen class="w-6 h-6 text-white" />
              </div>
              <div>
                <span class="text-[10px] uppercase font-bold text-emerald-300">Modul Artikel Ringkas</span>
                <h4 class="text-sm font-bold text-white group-hover:text-amber-300 transition-colors">
                  Solusi Praktis QRIS & Branding
                </h4>
                <p class="text-xs text-emerald-200">3 Menit Baca • 100% Bebas Plagiarisme</p>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { BookOpen, ArrowRight, FileText, CheckCircle2, Trophy } from 'lucide-vue-next'
import PintoMotif from './PintoMotif.vue'

const emit = defineEmits<{
  (e: 'navigate', tab: 'builder' | 'ruang-belajar'): void
}>()
</script>
