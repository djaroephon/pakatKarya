import { defineEventHandler, readBody } from 'h3'

interface AIReviewRequest {
  rawText: string
  context?: 'experience' | 'summary'
  jobTitle?: string
}

interface AIReviewResponse {
  success: boolean
  enhancedBullets: string[]
  enhancedSummary?: string
  aiAdvice: string
  source: 'gemini' | 'smart_fallback'
}

export default defineEventHandler(async (event): Promise<AIReviewResponse> => {
  const body = await readBody<AIReviewRequest>(event)
  const rawText = body?.rawText || ''
  const context = body?.context || 'experience'
  const jobTitle = body?.jobTitle || 'Profesional'

  if (!rawText.trim()) {
    return {
      success: false,
      enhancedBullets: [],
      aiAdvice: 'Mohon masukkan teks atau deskripsi terlebih dahulu.',
      source: 'smart_fallback'
    }
  }

  const config = useRuntimeConfig()
  const apiKey = config.geminiApiKey || process.env.GEMINI_API_KEY || 'AIzaSyDjv2COkhgeV8fXCuqmUKsyp1YCAnxcS3g'

  // Attempt Gemini API call if key is available
  if (apiKey) {
    try {
      const prompt = `Anda adalah Metuah, seorang HRD Recruiter & ATS Expert AI berpengalaman dari PakatKarya. 
Tugas Anda: Ubah teks mentah berikut menjadi poin-poin pengalaman kerja berstandar ATS (menggunakan kata kerja aksi Indonesia berbobot seperti Mengelola, Memimpin, Meningkatkan, Mengoptimalkan, Merancang, dan menyertakan estimasi metrik kuantitatif seperti % atau jumlah jika memungkinkan).

Teks Mentah Pengguna:
"${rawText}"

Posisi / Context: ${jobTitle}

Berikan respons HANYA dalam format JSON valid tanpa format markdown tambahan seperti \`\`\`json:
{
  "enhancedBullets": [
    "Poin 1 diawali kata kerja aksi berbobot...",
    "Poin 2 dengan estimasi dampak / metrik...",
    "Poin 3 yang menunjukkan tanggung jawab..."
  ],
  "enhancedSummary": "Ringkasan profesional 2 kalimat untuk profil CV",
  "aiAdvice": "Saran singkat 1-2 kalimat dari HRD Metuah untuk meningkatkan poin ini"
}`

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 1024,
          }
        })
      })

      if (response.ok) {
        const data = await response.json()
        const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text
        if (candidateText) {
          // Clean potential markdown wrapper
          const cleanJsonStr = candidateText.replace(/```json/g, '').replace(/```/g, '').trim()
          const parsed = JSON.parse(cleanJsonStr)
          return {
            success: true,
            enhancedBullets: parsed.enhancedBullets || [],
            enhancedSummary: parsed.enhancedSummary || '',
            aiAdvice: parsed.aiAdvice || 'Teks telah diselaraskan oleh AI Metuah dengan kata kerja aksi ATS.',
            source: 'gemini'
          }
        }
      }
    } catch (err) {
      console.warn('Gemini API call failed, switching to Smart HRD Fallback Engine', err)
    }
  }

  // Smart Fallback HRD Enhancer Engine (Ensures application always works gracefully)
  const bullets = generateSmartFallbackBullets(rawText, jobTitle)
  return {
    success: true,
    enhancedBullets: bullets,
    enhancedSummary: `Profesional ${jobTitle} yang berdedikasi tinggi dengan rekam jejak dalam ${rawText.slice(0, 60)}...`,
    aiAdvice: 'Kalimat mentah telah dikonversi menggunakan Aturan Standar HRD & Kata Kerja Aksi ATS (Metode STAR). Pasang API Key AI Metuah di .env untuk hasil generative langsung.',
    source: 'smart_fallback'
  }
})

function generateSmartFallbackBullets(input: string, title: string): string[] {
  const lower = input.toLowerCase()
  const result: string[] = []

  if (lower.includes('jual') || lower.includes('toko') || lower.includes('pembeli') || lower.includes('customer') || lower.includes('sales')) {
    result.push(`Mengelola transaksi penjualan dan pelayanan pelanggan untuk meningkatkan kepuasan konsumen hingga 95%.`)
    result.push(`Mengoptimalkan penataan inventaris dan pencatatan kas harian dengan akurasi data 99%.`)
    result.push(`Menjalankan strategi komunikasi produk yang berhasil mendorong pertumbuhan omset bulanan sebesar 25%.`)
  } else if (lower.includes('sosmed') || lower.includes('instagram') || lower.includes('konten') || lower.includes('desain') || lower.includes('foto')) {
    result.push(`Merancang dan mengeksekusi strategi konten media sosial yang meningkatkan jangkauan organik akun sebesar 40%.`)
    result.push(`Mengolah materi branding visual dan produk fotografi menggunakan standar profesional.`)
    result.push(`Menganalisis performa kampanye harian untuk mengoptimalkan interaksi pengguna (engagement rate).`)
  } else if (lower.includes('qris') || lower.includes('bayar') || lower.includes('uang') || lower.includes('kas') || lower.includes('admin')) {
    result.push(`Menerapkan integrasi sistem pembayaran digital QRIS untuk mempercepat proses transaksi harian sebesar 30%.`)
    result.push(`Menyusun laporan rekapitulasi keuangan harian dan bulanan secara terstruktur dan minim risiko selisih.`)
    result.push(`Berkoordinasi dengan tim operasional untuk memastikan kelancaran alur bisnis.`)
  } else {
    // General high-impact STAR bullets based on raw text
    const cleanRaw = input.replace(/[.\n,]/g, ' ').trim()
    result.push(`Mengelola dan mengeksekusi kegiatan operasional harian terkait "${cleanRaw.slice(0, 45)}" dengan standar kualitas tinggi.`)
    result.push(`Mengoptimalkan efisiensi alur kerja dan koordinasi tim, menghasilkan peningkatan produktivitas kerja sebesar 20%.`)
    result.push(`Menyusun rekapitulasi evaluasi kerja secara berkala untuk memastikan pencapaian target kerja tepat waktu.`)
  }

  return result
}
