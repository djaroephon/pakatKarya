<template>
  <div class="bg-white rounded-2xl border border-slate-200/80 shadow-soft overflow-hidden flex flex-col h-full">
    
    <!-- Form Header & Section Tabs -->
    <div class="p-4 sm:p-5 border-b border-slate-200 bg-slate-50/50">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h2 class="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Edit3 class="w-5 h-5 text-emerald-600" />
            Formulir Data CV ATS
          </h2>
          <p class="text-xs text-slate-500">Lengkapi data diri Anda. Perubahan akan diperbarui secara real-time pada Kanvas ATS.</p>
        </div>

        <!-- Reset Button -->
        <button
          @click="emit('reset')"
          class="px-2.5 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-50 border border-rose-200 rounded-lg transition-all flex items-center gap-1"
          title="Kosongkan formulir"
        >
          <RotateCcw class="w-3.5 h-3.5" />
          <span class="hidden sm:inline">Reset</span>
        </button>
      </div>

      <!-- Navigation Tabs -->
      <div class="flex items-center space-x-1 bg-slate-200/60 p-1 rounded-xl overflow-x-auto no-scrollbar">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          @click="activeFormTab = tab.id"
          :class="[
            'px-3.5 py-2 text-xs font-bold rounded-lg transition-all flex items-center space-x-1.5 whitespace-nowrap',
            activeFormTab === tab.id
              ? 'bg-white text-emerald-700 shadow-sm border border-slate-200/60'
              : 'text-slate-600 hover:text-emerald-600 hover:bg-slate-100'
          ]"
        >
          <component :is="tab.icon" class="w-4 h-4 text-emerald-600" />
          <span>{{ tab.label }}</span>
        </button>
      </div>
    </div>

    <!-- Form Content Area -->
    <div class="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6">

      <!-- TAB 1: DATA PRIBADI -->
      <div v-if="activeFormTab === 'personal'" class="space-y-4">
        <h3 class="text-sm font-bold text-slate-800 border-b border-slate-100 pb-2 flex items-center gap-2">
          <User class="w-4 h-4 text-emerald-600" />
          Informasi Utama
        </h3>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Nama Lengkap *</label>
            <input 
              v-model="cvData.personalInfo.fullName"
              type="text" 
              placeholder="Contoh: Cut Sarah Syahira"
              class="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/10 transition-all font-medium"
            />
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Judul Profesional / Target *</label>
            <input 
              v-model="cvData.personalInfo.title"
              type="text" 
              placeholder="Contoh: Digital Marketing Specialist"
              class="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/10 transition-all font-medium"
            />
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Email *</label>
            <input 
              v-model="cvData.personalInfo.email"
              type="email" 
              placeholder="Contoh: cut.sarah@email.com"
              class="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/10 transition-all font-medium"
            />
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Nomor Telepon / WhatsApp *</label>
            <input 
              v-model="cvData.personalInfo.phone"
              type="text" 
              placeholder="Contoh: +62 812-3456-7890"
              class="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/10 transition-all font-medium"
            />
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Domisili / Lokasi *</label>
            <input 
              v-model="cvData.personalInfo.location"
              type="text" 
              placeholder="Contoh: Banda Aceh, Indonesia"
              class="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/10 transition-all font-medium"
            />
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Tautan LinkedIn</label>
            <input 
              v-model="cvData.personalInfo.linkedin"
              type="text" 
              placeholder="Contoh: linkedin.com/in/cut-sarah-syahira"
              class="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/10 transition-all font-medium"
            />
          </div>
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Portofolio / Website / GitHub</label>
          <input 
            v-model="cvData.personalInfo.website"
            type="text" 
            placeholder="Contoh: cut-sarah.portfolio.id"
            class="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/10 transition-all font-medium"
          />
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Ringkasan Diri (Professional Summary)</label>
          <textarea 
            v-model="cvData.personalInfo.summary"
            rows="4" 
            placeholder="Tuliskan 2-4 kalimat ringkasan pencapaian dan keahlian utama Anda..."
            class="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/10 transition-all font-medium leading-relaxed"
          ></textarea>
        </div>
      </div>

      <!-- TAB 2: PENGALAMAN KERJA -->
      <div v-if="activeFormTab === 'experience'" class="space-y-6">
        <div class="flex items-center justify-between border-b border-slate-100 pb-2">
          <div>
            <h3 class="text-sm font-bold text-slate-800 flex items-center gap-2">
              <Briefcase class="w-4 h-4 text-emerald-600" />
              Pengalaman Kerja & Magang
            </h3>
            <p class="text-[11px] text-slate-500">Gunakan Tombol Ajaib "Review AI Metuah" untuk mengubah deskripsi kasar Anda menjadi poin ATS HRD!</p>
          </div>
          <button 
            @click="emit('add-exp')"
            class="px-3 py-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 rounded-xl transition-all flex items-center gap-1"
          >
            <Plus class="w-4 h-4" />
            <span>Tambah Posisi</span>
          </button>
        </div>

        <!-- Dynamic List of Experiences with AutoAnimate -->
        <div class="space-y-6" v-auto-animate>
          <div 
            v-for="(exp, index) in cvData.workExperiences" 
            :key="exp.id"
            class="p-4 sm:p-5 bg-slate-50/70 border border-slate-200/90 rounded-2xl space-y-4 relative group hover:border-emerald-300 transition-all"
          >
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold text-emerald-700 bg-emerald-100/70 px-2.5 py-0.5 rounded-md">
                Posisi {{ index + 1 }}
              </span>
              <button 
                @click="emit('remove-exp', index)"
                class="p-1 text-slate-400 hover:text-rose-600 rounded-lg transition-all"
                title="Hapus posisi ini"
              >
                <Trash2 class="w-4 h-4" />
              </button>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Nama Perusahaan / Organisasi *</label>
                <input 
                  v-model="exp.company"
                  type="text" 
                  placeholder="Contoh: PT Meutuah Karya Nusantara"
                  class="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-600 font-medium"
                />
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Jabatan / Posisi *</label>
                <input 
                  v-model="exp.position"
                  type="text" 
                  placeholder="Contoh: Senior Digital Operations Officer"
                  class="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-600 font-medium"
                />
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Tanggal / Bulan Mulai</label>
                <input 
                  v-model="exp.startDate"
                  type="text" 
                  placeholder="Contoh: Jan 2023"
                  class="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-600 font-medium"
                />
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Tanggal Selesai / Status</label>
                <input 
                  v-model="exp.endDate"
                  type="text" 
                  placeholder="Contoh: Sekarang / Des 2023"
                  class="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-600 font-medium"
                />
              </div>
            </div>

            <!-- Description / Raw notes input with MAGIC AI BUTTON -->
            <div class="space-y-2">
              <div class="flex items-center justify-between">
                <label class="block text-xs font-bold text-slate-700">Catatan Mentah / Deskripsi Singkat Pekerjaan</label>
                
                <!-- TOMBOL AJAIB "REVIEW AI METUAH" (SENJATA UTAMA) -->
                <button
                  @click="emit('trigger-ai', { expIndex: index, rawText: exp.description || exp.bullets.join('\n'), jobTitle: exp.position || 'Profesional' })"
                  class="px-3.5 py-1.5 text-xs font-extrabold text-white bg-gradient-to-r from-emerald-600 via-emerald-500 to-amber-400 hover:from-emerald-700 hover:to-amber-500 shadow-md shadow-emerald-600/20 active:scale-95 rounded-xl transition-all flex items-center gap-1.5"
                  title="Olah deskripsi kasar menjadi poin ATS HRD otomatis dengan AI Metuah"
                >
                  <Sparkles class="w-3.5 h-3.5 text-amber-200 animate-pulse" />
                  <span>Tombol Ajaib "Review AI Metuah"</span>
                </button>
              </div>

              <textarea
                v-model="exp.description"
                rows="2"
                placeholder="Contoh: Saya mengelola operasional toko online, melayani pelanggan via WA, dan merekap kas harian..."
                class="w-full px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-600 font-medium"
              ></textarea>
            </div>

            <!-- Bullet Points list -->
            <div class="space-y-2">
              <div class="flex items-center justify-between">
                <label class="block text-xs font-bold text-slate-700">Poin Poin Pencapaian & Tanggung Jawab (Bullet Points ATS)</label>
                <button 
                  @click="emit('add-exp-bullet', index)"
                  class="text-[11px] font-bold text-emerald-600 hover:underline flex items-center gap-1"
                >
                  <Plus class="w-3 h-3" /> Tambah Poin
                </button>
              </div>

              <div class="space-y-2" v-auto-animate>
                <div 
                  v-for="(bullet, bIdx) in exp.bullets" 
                  :key="bIdx"
                  class="flex items-center space-x-2"
                >
                  <span class="w-2 h-2 rounded-full bg-emerald-600 shrink-0"></span>
                  <input 
                    v-model="exp.bullets[bIdx]"
                    type="text"
                    placeholder="Contoh: Memimpin integrasi gerbang pembayaran QRIS untuk 40+ unit UMKM..."
                    class="flex-1 px-3 py-1.5 text-xs sm:text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600 font-medium"
                  />
                  <button 
                    @click="emit('remove-exp-bullet', index, bIdx)"
                    class="p-1 text-slate-400 hover:text-rose-600"
                  >
                    <X class="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <!-- TAB 3: PENDIDIKAN -->
      <div v-if="activeFormTab === 'education'" class="space-y-6">
        <div class="flex items-center justify-between border-b border-slate-100 pb-2">
          <div>
            <h3 class="text-sm font-bold text-slate-800 flex items-center gap-2">
              <GraduationCap class="w-4 h-4 text-emerald-600" />
              Riwayat Pendidikan
            </h3>
            <p class="text-[11px] text-slate-500">Masukkan perguruan tinggi, sekolah, atau institusi pendidikan formal Anda.</p>
          </div>
          <button 
            @click="emit('add-edu')"
            class="px-3 py-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 rounded-xl transition-all flex items-center gap-1"
          >
            <Plus class="w-4 h-4" />
            <span>Tambah Pendidikan</span>
          </button>
        </div>

        <div class="space-y-4" v-auto-animate>
          <div 
            v-for="(edu, index) in cvData.educationList" 
            :key="edu.id"
            class="p-4 bg-slate-50/70 border border-slate-200 rounded-2xl space-y-3 relative group"
          >
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold text-emerald-700 bg-emerald-100/70 px-2.5 py-0.5 rounded-md">
                Pendidikan {{ index + 1 }}
              </span>
              <button 
                @click="emit('remove-edu', index)"
                class="p-1 text-slate-400 hover:text-rose-600"
              >
                <Trash2 class="w-4 h-4" />
              </button>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Nama Institusi / Universitas *</label>
                <input 
                  v-model="edu.institution"
                  type="text" 
                  placeholder="Contoh: Universitas Syiah Kuala (USK)"
                  class="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-600 font-medium"
                />
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Gelar (Degree) *</label>
                <input 
                  v-model="edu.degree"
                  type="text" 
                  placeholder="Contoh: Sarjana Ekonomi (S.E.)"
                  class="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-600 font-medium"
                />
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Jurusan / Bidang Studi</label>
                <input 
                  v-model="edu.fieldOfStudy"
                  type="text" 
                  placeholder="Contoh: Manajemen Bisnis & Akuntansi"
                  class="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-600 font-medium"
                />
              </div>

              <div class="grid grid-cols-2 gap-2">
                <div>
                  <label class="block text-xs font-bold text-slate-700 mb-1">Tahun Lulus</label>
                  <input 
                    v-model="edu.graduationYear"
                    type="text" 
                    placeholder="Contoh: 2021"
                    class="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-600 font-medium"
                  />
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-700 mb-1">IPK / Predikat</label>
                  <input 
                    v-model="edu.gpa"
                    type="text" 
                    placeholder="Contoh: 3.82 / 4.00"
                    class="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-600 font-medium"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- TAB 4: KEAHLIAN & SERTIFIKASI -->
      <div v-if="activeFormTab === 'skills'" class="space-y-6">
        <!-- Skills Section -->
        <div class="space-y-3">
          <h3 class="text-sm font-bold text-slate-800 border-b border-slate-100 pb-2 flex items-center gap-2">
            <Award class="w-4 h-4 text-emerald-600" />
            Keahlian Utama (Hard & Soft Skills)
          </h3>

          <div class="flex items-center space-x-2">
            <input 
              v-model="newSkillInput"
              @keyup.enter="handleAddSkill"
              type="text" 
              placeholder="Ketik keahlian (misal: Integrasi QRIS, Meta Ads, Excel) lalu tekan Enter"
              class="flex-1 px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-600 font-medium"
            />
            <button 
              @click="handleAddSkill"
              class="px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow transition-all"
            >
              + Tambah
            </button>
          </div>

          <!-- Tags List with AutoAnimate -->
          <div class="flex flex-wrap gap-2 pt-2" v-auto-animate>
            <span 
              v-for="(skill, sIdx) in cvData.skills" 
              :key="sIdx"
              class="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-full"
            >
              {{ skill }}
              <button @click="emit('remove-skill', sIdx)" class="hover:text-rose-600">
                <X class="w-3 h-3" />
              </button>
            </span>
          </div>
        </div>

        <!-- Certifications Section -->
        <div class="space-y-3 pt-4 border-t border-slate-100">
          <div class="flex items-center justify-between">
            <h3 class="text-sm font-bold text-slate-800 flex items-center gap-2">
              <CheckCircle2 class="w-4 h-4 text-amber-500" />
              Sertifikasi & Lisensi
            </h3>
            <button 
              @click="emit('add-cert')"
              class="px-3 py-1 text-xs font-bold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-300 rounded-xl transition-all flex items-center gap-1"
            >
              <Plus class="w-3.5 h-3.5" />
              <span>Tambah Sertifikat</span>
            </button>
          </div>

          <div class="space-y-3" v-auto-animate>
            <div 
              v-for="(cert, cIdx) in cvData.certifications" 
              :key="cert.id"
              class="p-3 bg-slate-50 border border-slate-200 rounded-xl grid grid-cols-1 sm:grid-cols-3 gap-2 items-center"
            >
              <input 
                v-model="cert.name"
                type="text" 
                placeholder="Contoh: Sertifikasi QRIS"
                class="px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg font-medium"
              />
              <input 
                v-model="cert.issuer"
                type="text" 
                placeholder="Contoh: Bank Indonesia"
                class="px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg font-medium"
              />
              <div class="flex items-center space-x-2">
                <input 
                  v-model="cert.year"
                  type="text" 
                  placeholder="Contoh: 2023"
                  class="w-28 px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg font-medium"
                />
                <button @click="emit('remove-cert', cIdx)" class="p-1 text-slate-400 hover:text-rose-600">
                  <Trash2 class="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { vAutoAnimate } from '@formkit/auto-animate/vue'
import { Edit3, RotateCcw, User, Briefcase, GraduationCap, Award, Plus, Trash2, X, Sparkles, CheckCircle2 } from 'lucide-vue-next'
import type { CVData } from '../composables/useCVState'

const props = defineProps<{
  cvData: CVData
}>()

const emit = defineEmits<{
  (e: 'reset'): void
  (e: 'add-exp'): void
  (e: 'remove-exp', index: number): void
  (e: 'add-exp-bullet', expIndex: number): void
  (e: 'remove-exp-bullet', expIndex: number, bulletIndex: number): void
  (e: 'add-edu'): void
  (e: 'remove-edu', index: number): void
  (e: 'add-skill', skill: string): void
  (e: 'remove-skill', index: number): void
  (e: 'add-cert'): void
  (e: 'remove-cert', index: number): void
  (e: 'trigger-ai', payload: { expIndex: number, rawText: string, jobTitle: string }): void
}>()

const activeFormTab = ref<'personal' | 'experience' | 'education' | 'skills'>('personal')
const newSkillInput = ref('')

const tabs = [
  { id: 'personal', label: 'Data Diri', icon: User },
  { id: 'experience', label: 'Pengalaman', icon: Briefcase },
  { id: 'education', label: 'Pendidikan', icon: GraduationCap },
  { id: 'skills', label: 'Keahlian', icon: Award },
]

const handleAddSkill = () => {
  if (newSkillInput.value.trim()) {
    emit('add-skill', newSkillInput.value)
    newSkillInput.value = ''
  }
}
</script>
