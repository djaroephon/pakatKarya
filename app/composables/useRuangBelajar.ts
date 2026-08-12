import { ref, computed, onMounted } from 'vue'

export interface RuangBelajarProgress {
  completedModuleIds: string[]
  totalXP: number
  quizAnswers: Record<string, number>
}

const STORAGE_KEY = 'pakatkarya_ruang_belajar_v1'

export function useRuangBelajar() {
  const completedModuleIds = ref<string[]>([])
  const totalXP = ref<number>(0)
  const quizAnswers = ref<Record<string, number>>({})

  const loadProgress = () => {
    if (typeof window === 'undefined') return
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed: RuangBelajarProgress = JSON.parse(saved)
        completedModuleIds.value = parsed.completedModuleIds || []
        totalXP.value = parsed.totalXP || 0
        quizAnswers.value = parsed.quizAnswers || {}
      }
    } catch (e) {
      console.error('Failed to load Ruang Belajar progress', e)
    }
  }

  const saveProgress = () => {
    if (typeof window === 'undefined') return
    try {
      const progress: RuangBelajarProgress = {
        completedModuleIds: completedModuleIds.value,
        totalXP: totalXP.value,
        quizAnswers: quizAnswers.value
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch (e) {
      console.error('Failed to save Ruang Belajar progress', e)
    }
  }

  const markModuleCompleted = (moduleId: string, xpReward: number = 100) => {
    if (!completedModuleIds.value.includes(moduleId)) {
      completedModuleIds.value.push(moduleId)
      totalXP.value += xpReward
      saveProgress()
    }
  }

  const saveQuizAnswer = (moduleId: string, answerIndex: number) => {
    quizAnswers.value[moduleId] = answerIndex
    saveProgress()
  }

  const isModuleCompleted = (moduleId: string) => {
    return completedModuleIds.value.includes(moduleId)
  }

  onMounted(() => {
    loadProgress()
  })

  return {
    completedModuleIds,
    totalXP,
    quizAnswers,
    markModuleCompleted,
    saveQuizAnswer,
    isModuleCompleted
  }
}
