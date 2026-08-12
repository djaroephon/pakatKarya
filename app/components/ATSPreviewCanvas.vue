<template>
  <div class="bg-white rounded-2xl border border-slate-200/80 shadow-soft overflow-hidden flex flex-col h-full">
    
    <!-- Top Action Bar for Preview (Hidden when printing) -->
    <div class="p-4 border-b border-slate-200 bg-slate-50/80 flex items-center justify-between no-print">
      <div class="flex items-center space-x-3">
        <div class="w-8 h-8 rounded-lg bg-slate-800 text-white flex items-center justify-center font-bold text-xs">
          ATS
        </div>
        <div>
          <h3 class="text-xs font-bold text-slate-800">Live Preview Kanvas ATS</h3>
          <p class="text-[11px] text-slate-500">Standar Format Hitam-Putih Ketat HRD</p>
        </div>
      </div>

      <!-- ATS Compliance Score Pill -->
      <div class="flex items-center space-x-2 bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-xs">
        <span class="text-[11px] font-bold text-slate-500">Skor ATS:</span>
        <div class="w-16 bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
          <div 
            class="h-full transition-all duration-500 rounded-full"
            :class="[
              atsScore >= 80 ? 'bg-emerald-600' : atsScore >= 50 ? 'bg-amber-500' : 'bg-rose-500'
            ]"
            :style="{ width: atsScore + '%' }"
          ></div>
        </div>
        <span 
          class="text-xs font-extrabold"
          :class="[
            atsScore >= 80 ? 'text-emerald-700' : atsScore >= 50 ? 'text-amber-600' : 'text-rose-600'
          ]"
        >
          {{ atsScore }}%
        </span>
      </div>
    </div>

    <!-- Scrollable Canvas Container -->
    <div class="p-4 sm:p-6 overflow-y-auto flex-1 bg-slate-100/60 flex justify-center">
      
      <!-- REAL ATS PRINTABLE PAPER CANVAS -->
      <div 
        id="ats-canvas-printable"
        class="w-full max-w-[800px] bg-white text-black font-sans p-8 sm:p-10 shadow-lg rounded-sm border border-slate-200 space-y-5 text-left transition-all leading-normal"
        style="min-height: 1050px; font-family: Arial, Helvetica, sans-serif;"
      >
        
        <!-- HEADER: NAME & CONTACT -->
        <div class="border-b-2 border-black pb-3 text-center sm:text-left">
          <h1 class="text-2xl font-bold uppercase tracking-tight text-black">
            {{ cvData.personalInfo.fullName || 'NAMA LENGKAP KANDIDAT' }}
          </h1>
          <p class="text-sm font-semibold text-gray-800 mt-0.5">
            {{ cvData.personalInfo.title || 'Judul / Target Posisi Karir' }}
          </p>
          
          <div class="text-xs text-gray-700 mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 justify-center sm:justify-start">
            <span v-if="cvData.personalInfo.email">{{ cvData.personalInfo.email }}</span>
            <span v-if="cvData.personalInfo.email && cvData.personalInfo.phone">•</span>
            <span v-if="cvData.personalInfo.phone">{{ cvData.personalInfo.phone }}</span>
            <span v-if="cvData.personalInfo.location">•</span>
            <span v-if="cvData.personalInfo.location">{{ cvData.personalInfo.location }}</span>
            <span v-if="cvData.personalInfo.linkedin">•</span>
            <span v-if="cvData.personalInfo.linkedin">{{ cvData.personalInfo.linkedin }}</span>
            <span v-if="cvData.personalInfo.website">•</span>
            <span v-if="cvData.personalInfo.website">{{ cvData.personalInfo.website }}</span>
          </div>
        </div>

        <!-- PROFESSIONAL SUMMARY -->
        <div v-if="cvData.personalInfo.summary" class="space-y-1.5">
          <h2 class="text-xs font-bold uppercase tracking-wider text-black border-b border-black pb-0.5">
            RINGKASAN PROFESIONAL
          </h2>
          <p class="text-xs text-gray-900 leading-relaxed text-justify">
            {{ cvData.personalInfo.summary }}
          </p>
        </div>

        <!-- WORK EXPERIENCE -->
        <div v-if="cvData.workExperiences.length > 0" class="space-y-3">
          <h2 class="text-xs font-bold uppercase tracking-wider text-black border-b border-black pb-0.5">
            PENGALAMAN KERJA
          </h2>

          <div 
            v-for="exp in cvData.workExperiences" 
            :key="exp.id"
            class="space-y-1"
          >
            <div class="flex justify-between items-baseline text-xs font-bold text-black">
              <span>{{ exp.position || 'Jabatan' }} — <span class="font-normal italic">{{ exp.company || 'Nama Perusahaan' }}</span></span>
              <span class="text-gray-700 font-medium shrink-0 ml-2">
                {{ exp.startDate }} - {{ exp.endDate }} {{ exp.location ? '| ' + exp.location : '' }}
              </span>
            </div>

            <!-- Bullet Points -->
            <ul v-if="exp.bullets && exp.bullets.length > 0" class="list-disc list-inside text-xs text-gray-900 space-y-1 pl-1">
              <li 
                v-for="(bullet, bIdx) in exp.bullets" 
                :key="bIdx"
                v-show="bullet.trim()"
                class="leading-relaxed text-justify"
              >
                {{ bullet }}
              </li>
            </ul>
            <p v-else-if="exp.description" class="text-xs text-gray-900 italic">
              {{ exp.description }}
            </p>
          </div>
        </div>

        <!-- EDUCATION -->
        <div v-if="cvData.educationList.length > 0" class="space-y-2">
          <h2 class="text-xs font-bold uppercase tracking-wider text-black border-b border-black pb-0.5">
            RIWAYAT PENDIDIKAN
          </h2>

          <div 
            v-for="edu in cvData.educationList" 
            :key="edu.id"
            class="flex justify-between items-baseline text-xs text-black"
          >
            <div>
              <span class="font-bold">{{ edu.institution || 'Institusi Pendidikan' }}</span>
              <span v-if="edu.degree"> — {{ edu.degree }}</span>
              <span v-if="edu.fieldOfStudy" class="text-gray-700"> ({{ edu.fieldOfStudy }})</span>
            </div>
            <div class="text-gray-700 font-medium shrink-0 ml-2">
              <span>{{ edu.graduationYear }}</span>
              <span v-if="edu.gpa" class="ml-1 font-bold">| IPK: {{ edu.gpa }}</span>
            </div>
          </div>
        </div>

        <!-- SKILLS -->
        <div v-if="cvData.skills.length > 0" class="space-y-1.5">
          <h2 class="text-xs font-bold uppercase tracking-wider text-black border-b border-black pb-0.5">
            KEAHLIAN & KOMPETENSI
          </h2>
          <p class="text-xs text-gray-900 leading-relaxed">
            <span class="font-bold">Keahlian Utama: </span>
            {{ cvData.skills.join(', ') }}
          </p>
        </div>

        <!-- CERTIFICATIONS -->
        <div v-if="cvData.certifications.length > 0" class="space-y-1.5">
          <h2 class="text-xs font-bold uppercase tracking-wider text-black border-b border-black pb-0.5">
            SERTIFIKASI & LISENSI
          </h2>
          <ul class="list-disc list-inside text-xs text-gray-900 space-y-0.5">
            <li v-for="cert in cvData.certifications" :key="cert.id">
              <span class="font-bold">{{ cert.name }}</span> — {{ cert.issuer }} ({{ cert.year }})
            </li>
          </ul>
        </div>

      </div>
    </div>

    <!-- Bottom Canvas Actions (Hidden when printing) -->
    <div class="p-3 bg-white border-t border-slate-200 flex items-center justify-between no-print text-xs">
      <button 
        @click="copyText"
        class="px-3 py-1.5 font-semibold text-slate-700 hover:text-emerald-700 hover:bg-slate-100 rounded-lg transition-all flex items-center gap-1.5"
      >
        <Copy class="w-3.5 h-3.5 text-slate-500" />
        <span>{{ isCopied ? 'Teks Tersalin!' : 'Salin Teks ATS' }}</span>
      </button>

      <button 
        @click="emit('print')"
        class="px-4 py-1.5 font-bold text-white bg-slate-800 hover:bg-slate-900 rounded-xl shadow transition-all flex items-center gap-1.5"
      >
        <Printer class="w-3.5 h-3.5" />
        <span>Cetak PDF Kanvas</span>
      </button>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Printer, Copy } from 'lucide-vue-next'
import type { CVData } from '../composables/useCVState'

const props = defineProps<{
  cvData: CVData
  atsScore: number
}>()

const emit = defineEmits<{
  (e: 'print'): void
}>()

const isCopied = ref(false)

const copyText = () => {
  const elem = document.getElementById('ats-canvas-printable')
  if (elem) {
    const text = elem.innerText
    navigator.clipboard.writeText(text)
    isCopied.value = true
    setTimeout(() => {
      isCopied.value = false
    }, 2000)
  }
}
</script>
