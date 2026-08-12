import { defineEventHandler, readBody } from 'h3'

interface EducationAIRequest {
  action: 'generate_module' | 'ask_assistant' | 'sync_quizzes'
  topic?: string
  question?: string
  contextModule?: {
    title?: string
    category?: string
    excerpt?: string
  }
}

interface QuizQuestion {
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

interface GeneratedModule {
  id: string
  title: string
  category: string
  readTime: string
  excerpt: string
  paragraphs: string[]
  takeaways: string[]
  quiz: QuizQuestion
}

interface EducationAIResponse {
  success: boolean
  action: string
  module?: GeneratedModule
  answer?: string
  quizzes?: QuizQuestion[]
  message?: string
  source: 'ai' | 'smart_fallback'
}

export default defineEventHandler(async (event): Promise<EducationAIResponse> => {
  const body = await readBody<EducationAIRequest>(event)
  const action = body?.action || 'generate_module'
  const topic = body?.topic || 'Pengembangan UMKM & Digitalisasi'
  const userQuestion = body?.question || ''

  const config = useRuntimeConfig()
  const apiKey = config.geminiApiKey || process.env.GEMINI_API_KEY || 'AIzaSyDjv2COkhgeV8fXCuqmUKsyp1YCAnxcS3g'

  // Attempt Gemini API call if key is available
  if (apiKey) {
    try {
      if (action === 'generate_module') {
        const prompt = `Anda adalah konsultan ahli UMKM & Mentor Karir Digital Indonesia.
Tugas Anda: Buatkan 1 modul bacaan edukasi mikro (micro-learning) & 1 mini kuis interaktif seputar topik: "${topic}".

Format output HANYA JSON valid tanpa markdown tambahan:
{
  "id": "ai-mod-${Date.now()}",
  "title": "Judul Menarik & Berdaya Guna (Bahasa Indonesia)",
  "category": "Kategori yang cocok (PILIH SALAH SATU: 'Pembayaran Digital & QRIS', 'Branding & Marketing', 'Skill Digital & Fotografi', atau 'Penyusunan CV & Karir')",
  "readTime": "3 Menit Baca",
  "excerpt": "Ringkasan 1-2 kalimat daya pikat artikel ini bagi UMKM/Pencari kerja.",
  "paragraphs": [
    "Paragraf 1: Penjelasan konsep dasar secara praktis dan mendalam.",
    "Paragraf 2: Langkah konkret penerapan untuk usaha mikro/karir.",
    "Paragraf 3: Manfaat jangka panjang dan kiat menghindari kesalahan umum."
  ],
  "takeaways": [
    "Langkah praktis 1",
    "Langkah praktis 2",
    "Langkah praktis 3"
  ],
  "quiz": {
    "question": "Pertanyaan kuis pilihan ganda yang menguji pemahaman dari bacaan di atas",
    "options": [
      "Pilihan A",
      "Pilihan B",
      "Pilihan C",
      "Pilihan D"
    ],
    "correctIndex": 1,
    "explanation": "Penjelasan detail mengapa jawaban tersebut benar."
  }
}`

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.5,
              maxOutputTokens: 1500,
            }
          })
        })

        if (response.ok) {
          const data = await response.json()
          const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text
          if (candidateText) {
            const cleanJsonStr = candidateText.replace(/```json/g, '').replace(/```/g, '').trim()
            const parsed: GeneratedModule = JSON.parse(cleanJsonStr)
            return {
              success: true,
              action,
              module: parsed,
              source: 'ai'
            }
          }
        }
      } else if (action === 'ask_assistant') {
        const contextStr = body.contextModule ? `Terkait Modul: "${body.contextModule.title}" (${body.contextModule.category})` : ''
        const prompt = `Anda adalah Metuah, Asisten AI Cerdas PakatKarya (Pakar UMKM, QRIS, Branding & Karir).
Pertanyaan Pengguna: "${userQuestion}"
${contextStr}

Berikan jawaban yang ramah, praktis, to the point (2-3 paragraf singkat), menggunakan bahasa Indonesia yang sopan dan memberikan solusi nyata untuk UMKM atau pencari kerja.`

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.6,
              maxOutputTokens: 800,
            }
          })
        })

        if (response.ok) {
          const data = await response.json()
          const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text
          if (candidateText) {
            return {
              success: true,
              action,
              answer: candidateText.trim(),
              source: 'ai'
            }
          }
        }
      }
    } catch (err) {
      console.warn('AI Education API call failed, falling back to smart engine:', err)
    }
  }

  // Smart Fallback Engine for Education
  if (action === 'generate_module') {
    const fallbackMod = generateSmartEducationFallback(topic)
    return {
      success: true,
      action,
      module: fallbackMod,
      source: 'smart_fallback'
    }
  } else if (action === 'ask_assistant') {
    const fallbackAnswer = generateSmartAssistantFallback(userQuestion, body.contextModule?.title)
    return {
      success: true,
      action,
      answer: fallbackAnswer,
      source: 'smart_fallback'
    }
  }

  return {
    success: false,
    action,
    message: 'Aksi tidak dikenali',
    source: 'smart_fallback'
  }
})

function generateSmartEducationFallback(topic: string): GeneratedModule {
  const tLower = topic.toLowerCase()
  const modId = `mod-ai-${Date.now()}`

  if (tLower.includes('sosmed') || tLower.includes('instagram') || tLower.includes('wa') || tLower.includes('marketing')) {
    return {
      id: modId,
      title: `Panduan Strategi Pemasaran Digital & WA Business: ${topic}`,
      category: 'Branding & Marketing',
      readTime: '3 Menit Baca',
      excerpt: `Langkah praktis memanfaatkan WhatsApp Business dan media sosial untuk menggaet pembeli setia bagi usaha UMKM Anda.`,
      paragraphs: [
        `Pemasaran digital modern bagi UMKM tidak selalu memerlukan biaya iklan besar. Kunci utamanya adalah konsistensi membangun komunikasi personal dengan calon pembeli via WhatsApp Business dan konten media sosial.`,
        `Fitur WhatsApp Business seperti Katalog Produk, Pesan Otomatis (Greeting Message), dan Label Pelanggan mempermudah pengelolaan calon pembeli tanpa ada pesanan yang terlewat.`,
        `Pastikan Anda selalu menampilkan foto produk asli yang jernih dan memberikan respon cepat dalam hitungan menit untuk meningkatkan angka konversi penjualan.`
      ],
      takeaways: [
        'Aktifkan Fitur Katalog & Pesan Otomatis di WhatsApp Business',
        'Upload foto produk jernih dengan pencahayaan alami',
        'Gunakan Label Pelanggan untuk memilah pembeli baru vs pelanggan setia'
      ],
      quiz: {
        question: 'Fitur manakah di WhatsApp Business yang paling efektif memajang daftar produk lengkap beserta harga untuk pembeli?',
        options: [
          'Fitur Status WA Biasa',
          'Fitur Katalog Produk Resmi',
          'Fitur Blokir Kontak',
          'Fitur Ubah Foto Profil'
        ],
        correctIndex: 1,
        explanation: 'Tepat! Katalog Produk WhatsApp Business memungkinkan calon pembeli melihat-lihat barang jualan beserta deskripsi & harga secara rapi tanpa harus bertanya satu per satu.'
      }
    }
  } else if (tLower.includes('keuangan') || tLower.includes('kas') || tLower.includes('hpp') || tLower.includes('modal')) {
    return {
      id: modId,
      title: `Manajemen Keuangan Sederhana & Pembukuan Kas UMKM: ${topic}`,
      category: 'Pembayaran Digital & QRIS',
      readTime: '3 Menit Baca',
      excerpt: `Cara memisahkan uang pribadi dengan uang kas usaha serta menghitung Harga Pokok Penjualan (HPP) agar usaha tidak rugi terselubung.`,
      paragraphs: [
        `Kesalahan terbanyak pelaku usaha pemula adalah mencampur uang kantong pribadi dengan uang hasil penjualan toko. Hal ini menyebabkan usaha terlihat ramai tetapi kas selalu kosong.`,
        `Terapkan prinsip memisahkan dompet usaha dan dompet pribadi sejak hari pertama. Tetapkan 'gaji tetap' untuk diri sendiri sebagai pengelola toko agar modal usaha tidak terpakai untuk keperluan pribadi.`,
        `Gunakan pembukuan sederhana yang mencatat 3 komponen utama: Pemasukan Kas, Pengeluaran Operasional, dan Rekapitulasi Pembayaran QRIS Digital.`
      ],
      takeaways: [
        'Pisahkan dompet/rekening usaha dari rekening pribadi',
        'Hitung HPP mencakup bahan baku, kemasan, dan biaya listrik/tenaga',
        'Rekap penerimaan QRIS & Tunai setiap penutupan toko'
      ],
      quiz: {
        question: 'Apa akibat paling berbahaya jika pelaku UMKM mencampurkan rekening pribadi dengan rekening kas usaha?',
        options: [
          'Uang modal usaha terpakai untuk konsumsi pribadi sehingga kas toko kosong',
          'Toko akan otomatis terkenal di seluruh media sosial',
          'Bank akan memberikan imbalan bonus uang gratis',
          'Jumlah pembeli akan meningkat 200%'
        ],
        correctIndex: 0,
        explanation: 'Benar sekali! Pencampuran kas membuat pemilik usaha tidak tahu apakah usahanya benar-benar untung atau malah rugi karena modal terpakai konsumsi harian.'
      }
    }
  }

  return {
    id: modId,
    title: `Panduan Praktis Digitalisasi & Pengembangan Usaha: ${topic}`,
    category: 'Skill Digital & Fotografi',
    readTime: '3 Menit Baca',
    excerpt: `Wawasan mendalam dan kiat solutif untuk memperkuat daya saing usaha mikro di era serba digital.`,
    paragraphs: [
      `Mengembangkan usaha mikro di masa kini membutuhkan kombinasi antara kualitas produk lokal yang unggul dan adopsi teknologi digital yang tepat guna.`,
      `Mulai dari standarisasi kemasan, penerimaan pembayaran QRIS non-tunai, hingga pembuatan sertifikasi legalitas usaha (NIB) merupakan fondasi utama agar bisnis dapat naik kelas.`,
      `Evaluasi secara berkala feedback dari pelanggan dan tingkatkan efisiensi alur kerja harian usaha Anda agar terus tumbuh secara berkelanjutan.`
    ],
    takeaways: [
      'Gunakan teknologi tepat guna (QRIS, Catatan Kas Digital)',
      'Perhatikan kemasan & standar legalitas usaha (NIB)',
      'Dengarkan umpan balik pembeli untuk perbaikan berkelanjutan'
    ],
    quiz: {
      question: 'Manakah kombinasi fondasi utama agar UMKM lokal dapat naik kelas dan dipercaya oleh pelanggan luas?',
      options: [
        'Produk berkualitas, kemasan rapi, pembayaran digital QRIS & kelengkapan NIB',
        'Menjual produk tanpa label nama dan hanya menerima pembayaran emas',
        'Mengabaikan kebersihan produk dan tidak memiliki lokasi usaha',
        'Selalu menaikkan harga tanpa meningkatkan standar kualitas'
      ],
      correctIndex: 0,
      explanation: 'Sangat tepat! Kualitas produk yang baik dipadu kelengkapan identitas usaha dan pembayaran QRIS memberikan rasa aman dan kepercayaan tinggi bagi pembeli.'
    }
  }
}

function generateSmartAssistantFallback(question: string, contextTitle?: string): string {
  const q = question.toLowerCase()
  
  if (q.includes('qris') || q.includes('bayar') || q.includes('transfer')) {
    return `Untuk pembayaran digital QRIS, Anda cukup menyiapkan KTP dan foto produk/lokasi usaha. Pendaftaran gratis melalui merchant Penyelenggara Jasa Pembayaran (PJP) BI. Manfaat utamanya: transaksi dari GoPay, OVO, Dana, ShopeePay, maupun m-Banking bank mana saja langsung masuk ke 1 rekening kas Anda secara otomatis tanpa biaya potongan rumit!`
  } else if (q.includes('cv') || q.includes('ats') || q.includes('kerja') || q.includes('lamar')) {
    return `Untuk menyusun CV ATS yang baik: gunakan format rata kiri hitam-putih tanpa tabel ganda yang kompleks. Awali setiap poin pengalaman kerja Anda dengan kata kerja aksi (seperti: Mengelola, Memimpin, Meningkatkan) dan sertakan estimasi angka persentase dampak (misal: "Meningkatkan penjualan 25%"). Anda bisa memanfaatkan fitur Review AI Metuah di PakatKarya untuk membuat poin ini otomatis!`
  } else if (q.includes('brand') || q.includes('logo') || q.includes('kemasan') || q.includes('foto')) {
    return `Kunci sukses branding produk UMKM adalah konsistensi! Tentukan 2-3 warna khas identitas produk Anda, sertakan cerita keunikan bahan baku lokal pada kemasan, dan ambil foto produk di pagi hari (jam 8-10 pagi) dengan pencahayaan alami tanpa flash HP agar hasilnya sangat jernih dan profesional.`
  }

  return `Terima kasih atas pertanyaannya! ${contextTitle ? `Terkait topik "${contextTitle}": ` : ''}Fokus utama dalam pengembangan usaha/karir adalah konsistensi perbaikan kecil setiap hari. Mulailah dari langkah paling mudah yang bisa dieksekusi hari ini, seperti merapikan pembukuan kas atau memperbarui poin pengalaman di CV ATS PakatKarya.`
}
