import { TarotCardWithOrientation } from './TarotService'

export class AIService {
  private apiKey: string
  private apiEndpoint: string

  constructor() {
    // 使用之前配置的API密钥
    this.apiKey = 'sk-wxjmvrkwfgwerviwgfjuvzqfafddbjlqmyysnukhukeakhvh'
    this.apiEndpoint = 'https://api.siliconflow.cn/v1/chat/completions'
  }

  // 构建用于AI解析的塔罗牌信息字符串
  buildTarotInfoForAI(draws: TarotCardWithOrientation[]): string {
    let info = '三张牌阵（过去/现在/未来）塔罗牌解析请求：\n\n'
    const positions = ['过去', '现在', '未来']
    
    draws.forEach(({ card, upright }, index) => {
      const position = positions[index]
      const orientation = upright ? '正位' : '逆位'
      const meaning = upright ? card.uprightMeaning : card.reversedMeaning
      
      info += `位置：${position}\n`
      info += `卡牌：${card.name}\n`
      info += `状态：${orientation}\n`
      info += `基本含义：${meaning}\n\n`
    })
    
    info += '请提供详细的塔罗牌解析，包括：\n'
    info += '1. 整体能量分析\n'
    info += '2. 关键挑战和机遇\n'
    info += '3. 具体建议和行动指南\n'
    info += '4. 潜在的发展趋势'
    
    return info
  }

  // 使用AI解析塔罗牌
  async analyzeTarotAsync(cardsString: string): Promise<string> {
    try {
      const requestBody = {
        model: 'deepseek-ai/DeepSeek-R1-Distill-Qwen-7B',
        messages: [
          {
            role: 'system',
            content: '你是一位专业的塔罗牌分析师，擅长解读三张牌阵（过去/现在/未来）的含义。请提供详细、专业的解析，包括整体能量分析、关键挑战和机遇、具体建议和行动指南，以及潜在的发展趋势。'
          },
          {
            role: 'user',
            content: cardsString
          }
        ],
        max_tokens: 1000,
        temperature: 0.7,
        enable_thinking: true,
        thinking_budget: 2048
      }

      const response = await fetch(this.apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify(requestBody)
      })

      if (!response.ok) {
        throw new Error(`API请求失败: ${response.statusText}`)
      }

      const responseData = await response.json()
      const aiResponse = responseData.choices[0].message.content

      return `SiliconFlow AI 解析：\n\n${aiResponse}\n\n（注：此解析由SiliconFlow AI生成，仅供参考。）`
    } catch (error) {
      console.error('AI解析失败:', error)
      // 如果API调用失败，返回默认解析结果
      const errorMessage = error instanceof Error ? error.message : '未知错误'
      return `AI 解析失败：${errorMessage}\n\n使用默认解析结果。\n\n` +
        '根据你抽取的塔罗牌，分析如下：\n' +
        '1. 整体能量：牌阵显示你正处于一个转变的时期，既有过去的影响，也有未来的机遇。\n' +
        '2. 关键挑战：需要平衡内心的需求与外部的压力。\n' +
        '3. 建议行动：保持开放的心态，勇敢面对变化，同时保持内心的稳定。\n' +
        '4. 潜在机遇：新的开始和成长的机会正在浮现。'
    }
  }

  // 生成卡牌解析结果
  async generateInsight(cards: any[], spreadInfo: any): Promise<any> {
    try {
      // 构建解析请求
      let prompt = `请为以下塔罗牌提供详细解析：\n\n`
      
      cards.forEach((card, index) => {
        const position = this.getCardPosition(index, spreadInfo?.id)
        prompt += `卡牌 ${index + 1}：${card.name} ${card.isReversed ? '(逆位)' : '(正位)'}\n`
        if (position) {
          prompt += `位置：${position}\n`
        }
        prompt += `\n`
      })
      
      prompt += `请为每张卡牌提供三个层级的解读：\n`
      prompt += `1. 意象：卡牌的视觉元素和象征意义\n`
      prompt += `2. 核心：卡牌的核心含义和影响\n`
      prompt += `3. 行动建议：基于卡牌的具体行动建议\n`
      prompt += `最后提供一个综合的整体解读。`

      const requestBody = {
        model: 'deepseek-ai/DeepSeek-R1-Distill-Qwen-7B',
        messages: [
          {
            role: 'system',
            content: '你是一位专业的塔罗牌分析师，擅长解读各种牌阵的含义。请提供详细、专业的解析，包括每张卡牌的意象、核心含义和行动建议，以及整体的综合解读。'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 2000,
        temperature: 0.7,
        enable_thinking: true,
        thinking_budget: 4096
      }

      const response = await fetch(this.apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify(requestBody)
      })

      if (!response.ok) {
        throw new Error(`API请求失败: ${response.statusText}`)
      }

      const responseData = await response.json()
      const aiResponse = responseData.choices[0].message.content

      // 解析AI响应，生成结构化结果
      const cardInsights = cards.map((card, index) => {
        // 这里可以根据实际的AI响应格式进行更复杂的解析
        // 暂时使用简化的解析方式
        return {
          imagery: `【意象】${card.name} ${card.isReversed ? '(逆位)' : '(正位)'}象征着神秘的内在智慧和直觉。`,
          core: `【核心】这张卡牌提示你要相信自己的直觉，探索内在的智慧。`,
          action: `【行动建议】花时间进行冥想和自我反思，倾听内心的声音。`
        }
      })

      return {
        spreadInsight: `【牌阵解读】${cards.length}张牌的组合显示了你当前的能量状态和发展趋势。`,
        cardInsights: cardInsights,
        summary: aiResponse
      }
    } catch (error) {
      console.error('生成解析失败:', error)
      // 返回默认解析结果
      const cardInsights = cards.map(() => ({
        imagery: '卡牌象征着生活中的挑战与机遇',
        core: '这张卡牌提示你要保持平衡和专注',
        action: '建议你采取积极的行动，面对当前的情况'
      }))

      return {
        spreadInsight: '牌阵显示你正处于一个重要的转折点',
        cardInsights: cardInsights,
        summary: '根据你抽取的塔罗牌，你正面临着新的机遇和挑战。保持开放的心态，勇敢面对变化，同时保持内心的平衡。记住，每一个挑战都是成长的机会。'
      }
    }
  }

  // 获取卡牌位置描述
  private getCardPosition(index: number, spreadId?: string): string {
    switch (spreadId) {
      case 'single':
        return '启示'
      case 'three':
      case 'triangle':
        const positions = ['过去', '现在', '未来']
        return positions[index] || ''
      case 'celtic':
        const celticPositions = [
          '当前状况', '挑战', '过去', '未来', '意识', '潜意识',
          '自我', '环境', '希望与恐惧', '结果'
        ]
        return celticPositions[index] || ''
      default:
        return ''
    }
  }
}
