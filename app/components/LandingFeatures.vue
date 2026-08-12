<template>
  <section class="py-16 bg-white border-y border-slate-200/80">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      <!-- Section Header -->
      <div class="text-center max-w-3xl mx-auto space-y-3">
        <div class="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
          <Sparkles class="w-3.5 h-3.5 text-emerald-600" />
          <span>Keunggulan Utama PakatKarya</span>
        </div>

        <h2 class="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Solusi Terpadu Pembuatan CV ATS & Pemberdayaan Digital
        </h2>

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
        </div>
      </div>

      <!-- Feature Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <!-- Feature 1: Split Screen ATS -->
        <div class="p-6 bg-slate-50 border border-slate-200/90 rounded-2xl space-y-4 hover:border-emerald-300 hover:shadow-lg transition-all group">
          <div class="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold shadow-md shadow-emerald-600/20 group-hover:scale-110 transition-transform">
            <Layout class="w-6 h-6" />
          </div>
          <div class="space-y-1.5">
            <h3 class="text-base font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
              Split-Screen Kanvas ATS
            </h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              Pratinjau langsung CV format hitam-putih standar HRD secara real-time setiap kali Anda mengetik di formulir.
            </p>
          </div>
        </div>

        <!-- Feature 2: Review AI Metuah -->
        <div class="p-6 bg-slate-50 border border-slate-200/90 rounded-2xl space-y-4 hover:border-amber-300 hover:shadow-lg transition-all group">
          <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-600 to-amber-400 text-white flex items-center justify-center font-bold shadow-md group-hover:scale-110 transition-transform">
            <Sparkles class="w-6 h-6 text-amber-200" />
          </div>
          <div class="space-y-1.5">
            <h3 class="text-base font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
              Tombol Ajaib "Review AI Metuah"
            </h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              Didukung sistem AI Metuah untuk menyelaraskan catatan mentah pekerjaan Anda menjadi poin aksi aktif (Metode STAR).
            </p>
          </div>
        </div>

        <!-- Feature 3: Ruang Belajar -->
        <div class="p-6 bg-slate-50 border border-slate-200/90 rounded-2xl space-y-4 hover:border-emerald-300 hover:shadow-lg transition-all group">
          <div class="w-12 h-12 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold shadow-md shadow-amber-500/20 group-hover:scale-110 transition-transform">
            <BookOpen class="w-6 h-6 text-slate-950" />
          </div>
          <div class="space-y-1.5">
            <h3 class="text-base font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
              Ruang Belajar & Mini Kuis
            </h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              Artikel micro-learning & mini kuis interaktif dengan umpan balik instan dan klaim Poin Meutuah XP.
            </p>
          </div>
        </div>

        <!-- Feature 4: Cultural Identity & Logo Philosophy -->
        <div class="p-6 bg-slate-50 border border-slate-200/90 rounded-2xl space-y-4 hover:border-emerald-300 hover:shadow-lg transition-all group">
          <div class="w-12 h-12 rounded-xl bg-emerald-800 text-white flex items-center justify-center font-bold shadow-md group-hover:scale-110 transition-transform overflow-hidden">
            <img src="/logo.png" alt="Logo PakatKarya" class="w-full h-full object-contain" />
          </div>
          <div class="space-y-1.5">
            <h3 class="text-base font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
              Identitas Meutuah Aceh
            </h3>
            <p class="text-xs text-slate-600 leading-relaxed">
              Filosofi Buku Emas (Edukasi & CV Karya) dipadu Siluet Pinto Aceh (Sinergi Kolaborasi Pakat & Akselerasi Karir).
            </p>
          </div>
        </div>

      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { Layout, Sparkles, BookOpen } from 'lucide-vue-next'
</script>
