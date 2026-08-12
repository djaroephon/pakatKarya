<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in no-print">
    <div class="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
      
      <!-- Header -->
      <div class="px-6 py-4 bg-slate-800 text-white flex items-center justify-between">
        <div class="flex items-center space-x-3">
          <div class="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-bold text-xs">
            ATS
          </div>
          <div>
            <h3 class="text-sm font-bold">Panduan Lolos Seleksi ATS & HRD</h3>
            <p class="text-xs text-slate-300">Standar Pengisian CV PakatKarya</p>
          </div>
        </div>
        <button @click="emit('close')" class="text-slate-400 hover:text-white p-1">
          <X class="w-5 h-5" />
        </button>
      </div>

      <!-- Content -->
      <div class="p-6 overflow-y-auto space-y-5 text-sm text-slate-700">
        
        <div class="p-4 bg-emerald-50 border border-emerald-200 rounded-xl space-y-2">
          <h4 class="font-bold text-emerald-900 flex items-center gap-2">
            <CheckCircle2 class="w-4 h-4 text-emerald-600" />
            Aturan Emas CV ATS (Applicant Tracking System):
          </h4>
          <ul class="text-xs space-y-1.5 text-slate-700 list-disc pl-5">
            <li>Gunakan layout rata kiri tanpa kolom terpisah yang kompleks.</li>
            <li>Gunakan teks biasa hitam putih tanpa icon grafis berwarna di area dokumen.</li>
            <li>Awali setiap poin pengalaman kerja dengan **Kata Kerja Aksi** (Action Verbs).</li>
            <li>Sertakan **angka kuantitatif/persentase** (misal: "Meningkatkan penjualan 30%").</li>
          </ul>
        </div>

        <div class="space-y-3">
          <h4 class="font-bold text-slate-800">Kata Kerja Aksi Populer Indonesia:</h4>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
            <span class="p-2 bg-slate-100 rounded-lg text-center font-medium">Mengelola</span>
            <span class="p-2 bg-slate-100 rounded-lg text-center font-medium">Memimpin</span>
            <span class="p-2 bg-slate-100 rounded-lg text-center font-medium">Mengintegrasikan</span>
            <span class="p-2 bg-slate-100 rounded-lg text-center font-medium">Mengoptimalkan</span>
            <span class="p-2 bg-slate-100 rounded-lg text-center font-medium">Meningkatkan</span>
            <span class="p-2 bg-slate-100 rounded-lg text-center font-medium">Merancang</span>
          </div>
        </div>

        <div class="p-4 bg-amber-50 border border-amber-200 rounded-xl space-y-1">
          <h5 class="text-xs font-bold text-amber-900">Senjata Utama PakatKarya:</h5>
          <p class="text-xs text-amber-800">
            Gunakan **Tombol Ajaib "Review AI Metuah"** di formulir pengalaman kerja. Sistem AI Metuah akan mengubah catatan kasar Anda menjadi kalimat berstandar STAR otomatis!
          </p>
        </div>

      </div>

      <!-- Footer -->
      <div class="px-6 py-3 bg-slate-50 border-t border-slate-200 flex justify-end">
        <button @click="emit('close')" class="px-5 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl">
          Saya Mengerti
        </button>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { X, CheckCircle2 } from 'lucide-vue-next'

defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()
</script>
