import { defineStore } from 'pinia'
import { TarotService } from './services/TarotService'

// 塔罗牌状态管理
export const useTarotStore = defineStore('tarot', {
  state: () => ({
    // 塔罗牌服务实例
    tarotService: new TarotService(),
    // 所有卡牌
    cards: [] as Array<{
      id: string
      name: string
      image: string
    }>,
    // 抽牌结果
    drawnCards: [] as Array<{
      name: string
      image: string
      upright: boolean
      position: string
    }>,
    // 单张牌义
    individualInterpretation: '',
    // AI解析结果
    aiInterpretation: '',
    // 选择的牌阵
    selectedSpread: 'past-present-future',
    // 历史记录
    history: [] as Array<{
      id: string
      timestamp: string
      spread: any
      cards: Array<any>
      insights?: any
      individualInterpretation?: string
      aiInterpretation?: string
    }>,
    // 加载状态
    isLoading: false,
    // 错误信息
    error: '',
    // 牌池剩余数量
    remainingCards: 78
  }),

  actions: {
    // 加载卡牌数据
    async loadCards() {
      try {
        const allCards = await this.tarotService.getAllCards()
        this.cards = allCards.map(card => ({
          id: card.id.toString(),
          name: card.name,
          image: `/cards/${card.imagePath}`
        }))
      } catch (error) {
        console.error('加载卡牌失败:', error)
      }
    },

    // 洗牌
    async shuffleCards() {
      try {
        const shuffled = await this.tarotService.shuffleCards()
        return shuffled.map(card => ({
          id: card.id.toString(),
          name: card.name,
          image: `/cards/${card.imagePath}`
        }))
      } catch (error) {
        console.error('洗牌失败:', error)
        return []
      }
    },

    // 抽牌
    async drawCards(count: number) {
      this.isLoading = true
      this.error = ''
      
      try {
        const draws = this.tarotService.drawCards(count)
        
        // 转换抽牌结果
        const positions = ['过去', '现在', '未来']
        this.drawnCards = draws.map((draw, index) => ({
          id: draw.card.id,
          name: draw.card.name,
          image: `/cards/${draw.card.imagePath}`,
          upright: draw.upright,
          position: positions[index] || `位置${index + 1}`
        }))
        
        // 更新牌池剩余数量
        this.remainingCards = this.tarotService.getRemainingCount()
        
        return this.drawnCards
      } catch (error) {
        this.error = error instanceof Error ? error.message : '抽牌失败'
        return []
      } finally {
        this.isLoading = false
      }
    },

    // 设置解析结果
    setInterpretations(individual: string, ai: string) {
      this.individualInterpretation = individual
      this.aiInterpretation = ai
    },

    // 添加到历史记录
    addToHistory(record: any) {
      const newRecord = {
        id: Date.now().toString(),
        ...record
      }
      
      this.history.unshift(newRecord) // 添加到历史记录开头
      
      // 保存到本地存储
      localStorage.setItem('tarotHistory', JSON.stringify(this.history))
    },

    // 保存到历史记录
    saveToHistory() {
      if (this.drawnCards.length === 0) return
      
      const record = {
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
        spread: this.selectedSpread,
        cards: [...this.drawnCards],
        individualInterpretation: this.individualInterpretation,
        aiInterpretation: this.aiInterpretation
      }
      
      this.history.unshift(record) // 添加到历史记录开头
      
      // 保存到本地存储
      localStorage.setItem('tarotHistory', JSON.stringify(this.history))
    },

    // 从本地存储加载历史记录
    loadHistory() {
      const savedHistory = localStorage.getItem('tarotHistory')
      if (savedHistory) {
        try {
          this.history = JSON.parse(savedHistory)
        } catch {
          this.history = []
        }
      }
    },

    // 清除历史记录
    clearHistory() {
      this.history = []
      localStorage.removeItem('tarotHistory')
    },

    // 重置状态
    resetState() {
      this.drawnCards = []
      this.individualInterpretation = ''
      this.aiInterpretation = ''
      this.error = ''
    }
  }
})

// 用户偏好设置状态管理
export const useSettingsStore = defineStore('settings', {
  state: () => ({
    // 牌组风格
    deckStyle: 'classic',
    // AI指导风格
    aiStyle: 'professional',
    // 主题模式
    theme: 'dark',
    // 音效开关
    soundEnabled: true
  }),

  actions: {
    // 更新设置
    updateSettings(settings: Partial<{
      deckStyle: string
      aiStyle: string
      theme: string
      soundEnabled: boolean
    }>) {
      Object.assign(this, settings)
      // 保存到本地存储
      localStorage.setItem('tarotSettings', JSON.stringify(this.$state))
    },

    // 从本地存储加载设置
    loadSettings() {
      const savedSettings = localStorage.getItem('tarotSettings')
      if (savedSettings) {
        try {
          Object.assign(this, JSON.parse(savedSettings))
        } catch {
          // 使用默认设置
        }
      }
    }
  }
})
