import { ref, computed, watch, onMounted } from 'vue'

export interface WorkExperience {
  id: string
  company: string
  position: string
  location: string
  startDate: string
  endDate: string
  isCurrent: boolean
  description: string
  bullets: string[]
}

export interface Education {
  id: string
  institution: string
  degree: string
  fieldOfStudy: string
  graduationYear: string
  gpa: string
}

export interface Certification {
  id: string
  name: string
  issuer: string
  year: string
}

export interface CVData {
  personalInfo: {
    fullName: string
    title: string
    email: string
    phone: string
    location: string
    linkedin: string
    website: string
    summary: string
  }
  workExperiences: WorkExperience[]
  educationList: Education[]
  skills: string[]
  certifications: Certification[]
}

const STORAGE_KEY = 'pakatkarya_cv_data_v3'

const sampleCVData: CVData = {
  personalInfo: {
    fullName: 'Cut Sarah Syahira',
    title: 'Digital Business & Operations Specialist',
    email: 'cut.sarah@pakatkarya.id',
    phone: '+62 812-3456-7890',
    location: 'Banda Aceh, Indonesia',
    linkedin: 'linkedin.com/in/cut-sarah-syahira',
    website: 'cut-sarah.portfolio.id',
    summary: 'Spesialis Operasional Bisnis Digital & Pemasaran dengan pengalaman lebih dari 3 tahun dalam mengoptimalkan proses bisnis UMKM, mengelola transaksi pembayaran digital (QRIS), serta meningkatkan penjualan produk lokal melalui strategi kampanye media sosial berbasis data.'
  },
  workExperiences: [
    {
      id: 'exp-1',
      company: 'PT Meutuah Karya Nusantara',
      position: 'Senior Digital Operations Officer',
      location: 'Banda Aceh',
      startDate: 'Jan 2023',
      endDate: 'Sekarang',
      isCurrent: true,
      description: 'Mengelola operasional toko online dan digitalisasi pembayaran QRIS untuk 40+ mitra UMKM.',
      bullets: [
        'Memimpin integrasi gerbang pembayaran QRIS untuk 40+ unit usaha UMKM lokal, meningkatkan efisiensi pencatatan kas harian sebesar 35%.',
        'Mengembangkan dan mengeksekusi kampanye branding digital di Instagram & TikTok yang menghasilkan peningkatan penjualan bulanan sebesar 45%.',
        'Mengelola layanan pelanggan (customer relationship) dengan tingkat kepuasan pelanggan 98% melalui sistem respons cepat.'
      ]
    },
    {
      id: 'exp-2',
      company: 'Sentra Kreatif Aceh (Rumah BUMN)',
      position: 'Marketing & Content Coordinator',
      location: 'Banda Aceh',
      startDate: 'Agu 2021',
      endDate: 'Des 2022',
      isCurrent: false,
      description: 'Membuat konten branding produk dan melatih pelaku UMKM daerah.',
      bullets: [
        'Merancang strategi branding visual dan strategi konten produk kopi serta kerajinan tangan lokal yang diakses lebih dari 50.000 pengikut.',
        'Mengorganisir 12 lokakarya literasi keuangan & pemasaran digital untuk 200+ pelaku usaha mikro daerah.',
        'Menyusun katalog digital interaktif produk UMKM unggulan untuk pameran tingkat nasional.'
      ]
    }
  ],
  educationList: [
    {
      id: 'edu-1',
      institution: 'Universitas Syiah Kuala (USK)',
      degree: 'Sarjana Ekonomi (S.E.)',
      fieldOfStudy: 'Manajemen Bisnis & Akuntansi',
      graduationYear: '2021',
      gpa: '3.82 / 4.00 (Cumlaude)'
    }
  ],
  skills: [
    'Digital Marketing Strategy',
    'Integrasi QRIS & FinTech',
    'Branding Produk UMKM',
    'Analisis Penjualan & Kas',
    'Social Media Ads (Meta & TikTok)',
    'Canva & Product Photography',
    'Manajemen Hubungan Pelanggan (CRM)',
    'Microsoft Office / Google Workspace'
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'Google Digital Marketing & E-Commerce Certificate',
      issuer: 'Coursera / Google',
      year: '2023'
    },
    {
      id: 'cert-2',
      name: 'Sertifikasi Literasi Pembayaran Digital QRIS',
      issuer: 'Bank Indonesia Representative Office',
      year: '2022'
    }
  ]
}

const createEmptyCVData = (): CVData => ({
  personalInfo: {
    fullName: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    website: '',
    summary: ''
  },
  workExperiences: [
    {
      id: 'exp-1',
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      isCurrent: false,
      description: '',
      bullets: ['']
    }
  ],
  educationList: [
    {
      id: 'edu-1',
      institution: '',
      degree: '',
      fieldOfStudy: '',
      graduationYear: '',
      gpa: ''
    }
  ],
  skills: [],
  certifications: []
})

export function useCVState() {
  const cvData = ref<CVData>(createEmptyCVData())

  const isLoaded = ref(false)

  // Auto-Save / Load from LocalStorage
  const loadSavedData = () => {
    if (typeof window === 'undefined') return
    try {
      // Check URL query param ?sample=1
      const urlParams = new URLSearchParams(window.location.search)
      if (urlParams.get('sample') === '1') {
        loadSampleData()
        return
      }

      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        // If parsed data is sample data or invalid, default to clean empty form with placeholders
        if (parsed?.personalInfo?.fullName === 'Cut Sarah Syahira') {
          cvData.value = createEmptyCVData()
        } else {
          cvData.value = parsed
        }
      } else {
        // Default to 100% clean empty state so placeholders are displayed
        cvData.value = createEmptyCVData()
      }
    } catch (e) {
      cvData.value = createEmptyCVData()
    }
    isLoaded.value = true
  }

  const saveData = () => {
    if (typeof window === 'undefined') return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cvData.value))
    } catch (e) {
      console.error('Failed to save CV state', e)
    }
  }

  const loadSampleData = () => {
    cvData.value = JSON.parse(JSON.stringify(sampleCVData))
    saveData()
  }

  const resetData = () => {
    cvData.value = createEmptyCVData()
    saveData()
  }

  // Work Experience Helpers
  const addWorkExperience = () => {
    cvData.value.workExperiences.push({
      id: 'exp-' + Date.now(),
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      isCurrent: false,
      description: '',
      bullets: ['']
    })
    saveData()
  }

  const removeWorkExperience = (index: number) => {
    cvData.value.workExperiences.splice(index, 1)
    saveData()
  }

  const addWorkBullet = (expIndex: number) => {
    if (!cvData.value.workExperiences[expIndex].bullets) {
      cvData.value.workExperiences[expIndex].bullets = []
    }
    cvData.value.workExperiences[expIndex].bullets.push('')
    saveData()
  }

  const removeWorkBullet = (expIndex: number, bulletIndex: number) => {
    cvData.value.workExperiences[expIndex].bullets.splice(bulletIndex, 1)
    saveData()
  }

  // Education Helpers
  const addEducation = () => {
    cvData.value.educationList.push({
      id: 'edu-' + Date.now(),
      institution: '',
      degree: '',
      fieldOfStudy: '',
      graduationYear: '',
      gpa: ''
    })
    saveData()
  }

  const removeEducation = (index: number) => {
    cvData.value.educationList.splice(index, 1)
    saveData()
  }

  // Skill Helpers
  const addSkill = (skillName: string) => {
    const trimmed = skillName.trim()
    if (trimmed && !cvData.value.skills.includes(trimmed)) {
      cvData.value.skills.push(trimmed)
      saveData()
    }
  }

  const removeSkill = (index: number) => {
    cvData.value.skills.splice(index, 1)
    saveData()
  }

  // Certifications Helpers
  const addCertification = () => {
    cvData.value.certifications.push({
      id: 'cert-' + Date.now(),
      name: '',
      issuer: '',
      year: ''
    })
    saveData()
  }

  const removeCertification = (index: number) => {
    cvData.value.certifications.splice(index, 1)
    saveData()
  }

  // Calculate ATS Compliance Score (0 - 100%)
  const atsScore = computed(() => {
    let score = 0
    const info = cvData.value.personalInfo

    // Personal Info criteria (25 pts)
    if (info.fullName.trim()) score += 5
    if (info.title.trim()) score += 5
    if (info.email.trim()) score += 5
    if (info.phone.trim()) score += 5
    if (info.summary.trim().length > 30) score += 5

    // Work Experience criteria (35 pts)
    if (cvData.value.workExperiences.length > 0) {
      score += 10
      let totalBullets = 0
      cvData.value.workExperiences.forEach(exp => {
        if (exp.company && exp.position) score += 5
        if (exp.bullets && exp.bullets.some(b => b.trim().length > 10)) totalBullets++
      })
      if (totalBullets > 0) score += 15
    }

    // Education criteria (20 pts)
    if (cvData.value.educationList.length > 0) {
      const edu = cvData.value.educationList[0]
      if (edu.institution && edu.degree) score += 20
    }

    // Skills criteria (15 pts)
    if (cvData.value.skills.length >= 3) score += 15
    else if (cvData.value.skills.length > 0) score += 8

    // Certifications (5 pts)
    if (cvData.value.certifications.length > 0) score += 5

    return Math.min(100, score)
  })

  // Watch deeply to auto-save on changes
  watch(cvData, () => {
    saveData()
  }, { deep: true })

  onMounted(() => {
    loadSavedData()
  })

  return {
    cvData,
    isLoaded,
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
  }
}
