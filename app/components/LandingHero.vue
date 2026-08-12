<template>
  <section class="relative overflow-hidden pt-8 pb-16 sm:pb-24 bg-gradient-to-b from-slate-50 via-emerald-50/20 to-slate-50">
    
    <!-- Pinto Aceh Background Watermark & Ornaments (Sent to extreme background with low opacity) -->
    <div class="absolute right-0 top-0 opacity-5 pointer-events-none transform translate-x-24 -translate-y-12 -z-10">
      <PintoMotif :width="320" :height="320" fillColor="#059669" accentColor="#fbbf24" />
    </div>
    <div class="absolute left-0 bottom-0 opacity-5 pointer-events-none transform -translate-x-24 translate-y-12 -z-10">
      <PintoMotif :width="280" :height="280" fillColor="#059669" accentColor="#fbbf24" />
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
      
      <!-- Main Hero Text Content -->
      <div class="text-center max-w-4xl mx-auto space-y-6">
        
        <!-- Meutuah Badge -->
      

        <!-- Main Headline (Clean & Unobstructed) -->
        <h1 class="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
          Akselerasi Karir & Usaha Lokal dengan <br class="hidden sm:block" />
          <span class="bg-gradient-to-r from-emerald-600 via-emerald-700 to-emerald-900 bg-clip-text text-transparent">
            CV ATS Cerdas & Ruang Belajar
          </span>
        </h1>

        <!-- Subheadline -->
        <p class="text-base sm:text-lg text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
          Ubah deskripsi kerja kasar Anda menjadi poin berstandar HRD menggunakan <span class="text-emerald-700 font-bold">Review AI Metuah</span>, pantau kanvas ATS real-time, dan pelajari tutorial bisnis praktis seperti <span class="text-amber-600 font-bold">pendaftaran QRIS & branding produk</span>.
        </p>

        <!-- CTA Buttons Group -->
        <div class="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            @click="emit('navigate', 'builder')"
            class="w-full sm:w-auto px-8 py-4 text-base font-extrabold text-white bg-gradient-to-r from-emerald-600 via-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 rounded-2xl shadow-xl shadow-emerald-600/25 active:scale-98 transition-all flex items-center justify-center gap-2 group"
          >
            <FileText class="w-5 h-5 text-amber-300 group-hover:scale-110 transition-transform" />
            <span>Buat CV ATS Gratis Sekarang</span>
            <ArrowRight class="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button 
            @click="emit('navigate', 'ruang-belajar')"
            class="w-full sm:w-auto px-8 py-4 text-base font-bold text-slate-700 hover:text-emerald-700 bg-white hover:bg-slate-100 border border-slate-300/80 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2"
          >
            <BookOpen class="w-5 h-5 text-amber-500" />
            <span>Jelajahi Ruang Belajar</span>
          </button>
        </div>

        <!-- Social Proof Stats Bar -->
        <div class="pt-6 flex flex-wrap items-center justify-center gap-8 text-xs sm:text-sm font-semibold text-slate-600 border-t border-slate-200/60 max-w-3xl mx-auto">
          <div class="flex items-center gap-2">
            <CheckCircle2 class="w-4 h-4 text-emerald-600" />
            <span>100% Format ATS Ketat HRD</span>
          </div>
          <div class="flex items-center gap-2">
            <Sparkles class="w-4 h-4 text-amber-500" />
            <span>Review AI Berbasis Sistem AI Metuah</span>
          </div>
          <div class="flex items-center gap-2">
            <BookOpen class="w-4 h-4 text-emerald-600" />
            <span>Modul QRIS & Branding UMKM</span>
          </div>
        </div>

      </div>

      <!-- App Interface Mockup Preview Box -->
      <div class="relative max-w-5xl mx-auto rounded-3xl bg-slate-900 p-2 sm:p-4 shadow-2xl border border-slate-800 ring-1 ring-slate-900/10">
        
        <!-- Mockup Window Header -->
        <div class="flex items-center justify-between px-4 py-2 border-b border-slate-800 text-xs text-slate-400 mb-2">
          <div class="flex items-center space-x-2">
            <div class="w-3 h-3 rounded-full bg-rose-500"></div>
            <div class="w-3 h-3 rounded-full bg-amber-500"></div>
            <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
            <span class="ml-2 font-mono text-[11px] text-slate-400 hidden sm:inline">app.pakatkarya.id — Live Split Screen & Review AI Metuah</span>
          </div>
          <span class="px-2 py-0.5 rounded bg-emerald-900/60 text-emerald-300 font-bold text-[10px]">
            Mode Live Interactive
          </span>
        </div>

        <!-- Inner Split-Screen Visual Representation -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-4 bg-slate-100 p-3 sm:p-5 rounded-2xl">
          
          <!-- Left Mock Form -->
          <div class="md:col-span-7 bg-white p-4 rounded-xl border border-slate-200 space-y-3 shadow-xs">
            <div class="flex items-center justify-between border-b border-slate-100 pb-2">
              <span class="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Edit3 class="w-3.5 h-3.5 text-emerald-600" />
                Formulir Pengalaman Kerja
              </span>
              <!-- MAGIC BUTTON HIGHLIGHT -->
              <span class="px-2.5 py-1 text-[11px] font-extrabold text-white bg-gradient-to-r from-emerald-600 to-amber-400 rounded-lg shadow-xs flex items-center gap-1">
                <Sparkles class="w-3 h-3 text-amber-200 animate-spin-slow" />
                Tombol Ajaib "Review AI Metuah"
              </span>
            </div>

            <div class="space-y-2 text-left">
              <div class="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs">
                <span class="text-[10px] font-bold text-slate-400 uppercase">Input Mentah Pengguna:</span>
                <p class="text-slate-700 italic mt-0.5">"saya dulu jualan baju online di IG, handle customer via WA dan rekap kas harian"</p>
              </div>

              <div class="p-2.5 bg-emerald-50 border border-emerald-200 rounded-lg text-xs space-y-1">
                <span class="text-[10px] font-bold text-emerald-800 uppercase flex items-center gap-1">
                  <CheckCircle2 class="w-3 h-3 text-emerald-600" />
                  Hasil Review AI Metuah (Metode STAR ATS):
                </span>
                <ul class="text-[11px] text-slate-800 space-y-1 list-disc pl-4 font-medium">
                  <li>Mengelola transaksi penjualan online dan integrasi QRIS untuk meningkatkan efisiensi kas sebesar 35%.</li>
                  <li>Menjalankan layanan pelanggan (customer relationship) dengan tingkat kepuasan 98%.</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Right Mock Canvas ATS -->
          <div class="md:col-span-5 bg-white p-4 rounded-xl border border-slate-300 text-left space-y-3 shadow-xs font-sans">
            <div class="border-b border-black pb-2">
              <h4 class="text-sm font-bold text-black uppercase">CUT SARAH SYAHIRA</h4>
              <p class="text-[10px] text-gray-700 font-semibold">Digital Operations Specialist • Banda Aceh</p>
            </div>
            <div class="space-y-1 text-[10px] text-black">
              <span class="font-bold uppercase text-[9px] border-b border-black block">PENGALAMAN KERJA</span>
              <p class="font-bold">Senior Digital Officer — PT Meutuah Karya</p>
              <ul class="list-disc pl-3 text-[9px] text-gray-900 space-y-0.5">
                <li>Memimpin integrasi gerbang pembayaran QRIS untuk 40+ unit usaha UMKM lokal.</li>
                <li>Mengembangkan kampanye branding digital dengan pertumbuhan omset 45%.</li>
              </ul>
            </div>
          </div>

        </div>

      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { Sparkles, FileText, ArrowRight, BookOpen, CheckCircle2, Edit3 } from 'lucide-vue-next'
import PintoMotif from './PintoMotif.vue'

const emit = defineEmits<{
  (e: 'navigate', tab: 'builder' | 'ruang-belajar'): void
}>()
</script>
