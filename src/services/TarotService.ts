import { TarotCard } from '../models/TarotCard'

// 塔罗牌数据类型
export interface TarotCardWithOrientation {
  card: TarotCard
  upright: boolean
}

export class TarotService {
  private cards: TarotCard[] = []
  private drawnCards: Set<string> = new Set()

  constructor() {
    this.loadTarotCards()
  }

  // 加载塔罗牌数据
  private loadTarotCards() {
    // 从JSON文件加载数据
    this.cards = [
      {"Id":"TheFool","Name":"I 愚者","UprightMeaning":"新的开始、信任直觉、保持天真与勇气。","ReversedMeaning":"冲动、缺乏计划、逃避责任。","ImagePath":"major_00_fool.jpg"},
      {"Id":"TheMagician","Name":"II 魔术师","UprightMeaning":"资源齐备、意志集中、善用沟通与行动力实现目标。","ReversedMeaning":"技巧被误用、虚张声势、缺乏真实行动。","ImagePath":"major_01_magician.jpg"},
      {"Id":"TheHighPriestess","Name":"III 女祭司","UprightMeaning":"内在的直觉、潜意识、神秘的知识、平静的等待。","ReversedMeaning":"忽略直觉、信息封闭、自欺欺人。","ImagePath":"major_02_high_priestess.jpg"},
      {"Id":"TheEmpress","Name":"IV 女皇","UprightMeaning":"丰饶、创造力、母性、艺术与自然的启发。","ReversedMeaning":"创造力受阻、过度依赖、忽视责任。","ImagePath":"major_03_empress.jpg"},
      {"Id":"TheEmperor","Name":"V 皇帝","UprightMeaning":"权威、结构、领导力、稳定与保护。","ReversedMeaning":"专制、控制欲强、缺乏灵活性。","ImagePath":"major_04_emperor.jpg"},
      {"Id":"TheHierophant","Name":"VI 教皇","UprightMeaning":"传统、规矩、学习、向有经验之人请教。","ReversedMeaning":"盲从权威、思维刻板、形式大于内在。","ImagePath":"major_05_hierophant.jpg"},
      {"Id":"TheLovers","Name":"VII 恋人","UprightMeaning":"选择、关系、吸引力、心与心的连结。","ReversedMeaning":"犹豫不决、感情失衡、价值观冲突。","ImagePath":"major_06_lovers.jpg"},
      {"Id":"TheChariot","Name":"VIII 战车","UprightMeaning":"意志坚定、向前推进、掌控局面。","ReversedMeaning":"方向混乱、冲动行事、缺乏自律。","ImagePath":"major_07_chariot.jpg"},
      {"Id":"Strength","Name":"IX 力量","UprightMeaning":"耐心、温柔而坚定的力量、自我掌控。","ReversedMeaning":"自卑、情绪失控、压抑内在力量。","ImagePath":"major_08_strength.jpg"},
      {"Id":"TheHermit","Name":"X 隐者","UprightMeaning":"独处思考、自省、寻找内在的答案。","ReversedMeaning":"过度孤立、逃避现实、封闭自己。","ImagePath":"major_09_hermit.jpg"},
      {"Id":"WheelOfFortune","Name":"XI 命运之轮","UprightMeaning":"转机、周期变化、机遇来到。","ReversedMeaning":"反复、停滞、不顺的循环需要被打破。","ImagePath":"major_10_wheel_of_fortune.jpg"},
      {"Id":"Justice","Name":"XII 正义","UprightMeaning":"公平、平衡、法律、因果、做出正确的决定。","ReversedMeaning":"偏见、不公、逃避责任、滥用权力。","ImagePath":"major_11_justice.jpg"},
      {"Id":"TheHangedMan","Name":"XIII 倒吊人","UprightMeaning":"牺牲、等待、新视角、放下。","ReversedMeaning":"固执、无谓的牺牲、抗拒改变。","ImagePath":"major_12_hanged_man.jpg"},
      {"Id":"Death","Name":"XIV 死神","UprightMeaning":"结束、转型、重生、放下旧的。","ReversedMeaning":"恐惧改变、抗拒结束、停滞不前。","ImagePath":"major_13_death.jpg"},
      {"Id":"Temperance","Name":"XV 节制","UprightMeaning":"平衡、调和、适度、耐心。","ReversedMeaning":"失衡、过度、缺乏耐心、自我放纵。","ImagePath":"major_14_temperance.jpg"},
      {"Id":"TheDevil","Name":"XVI 恶魔","UprightMeaning":"诱惑、束缚、物质欲望、成瘾。","ReversedMeaning":"摆脱束缚、自我解放、找回自由。","ImagePath":"major_15_devil.jpg"},
      {"Id":"TheTower","Name":"XVII 高塔","UprightMeaning":"突然的改变、崩溃、觉醒、释放。","ReversedMeaning":"抗拒改变、恐惧崩溃、延误必要的转变。","ImagePath":"major_16_tower.jpg"},
      {"Id":"TheStar","Name":"XVIII 星星","UprightMeaning":"希望、灵感、信仰、和平。","ReversedMeaning":"绝望、失去信心、缺乏灵感。","ImagePath":"major_17_star.jpg"},
      {"Id":"TheMoon","Name":"XIX 月亮","UprightMeaning":"潜意识、直觉、恐惧、梦境。","ReversedMeaning":"错觉、困惑、逃避现实、情绪波动。","ImagePath":"major_18_moon.jpg"},
      {"Id":"TheSun","Name":"XX 太阳","UprightMeaning":"成功、快乐、活力、温暖。","ReversedMeaning":"缺乏活力、抑郁、成功延迟。","ImagePath":"major_19_sun.jpg"},
      {"Id":"Judgement","Name":"XXI 审判","UprightMeaning":"觉醒、重生、清算、新开始。","ReversedMeaning":"自我批判、内疚、拒绝改变。","ImagePath":"major_20_judgement.jpg"},
      {"Id":"TheWorld","Name":"XXII 世界","UprightMeaning":"完成、成功、实现、整合。","ReversedMeaning":"未完成、停滞、缺乏 closure。","ImagePath":"major_21_world.jpg"},
      {"Id":"Wands_Ace","Name":"权杖首牌","UprightMeaning":"新的行动、灵感与热情的开始。","ReversedMeaning":"动力不足、计划受阻。","ImagePath":"minor_wands_ace.jpg"},
      {"Id":"Wands_Two","Name":"权杖二","UprightMeaning":"规划未来、权衡选择。","ReversedMeaning":"犹豫不决、视野受限。","ImagePath":"minor_wands_2.jpg"},
      {"Id":"Wands_Three","Name":"权杖三","UprightMeaning":"发展、合作、等待成果。","ReversedMeaning":"进展缓慢、计划变动。","ImagePath":"minor_wands_3.jpg"},
      {"Id":"Wands_Four","Name":"权杖四","UprightMeaning":"庆祝、稳定、小小的阶段成果。","ReversedMeaning":"庆祝延后、不安定感。","ImagePath":"minor_wands_4.jpg"},
      {"Id":"Wands_Five","Name":"权杖五","UprightMeaning":"竞争、讨论、磨合。","ReversedMeaning":"冲突升级、无效争执。","ImagePath":"minor_wands_5.jpg"},
      {"Id":"Wands_Six","Name":"权杖六","UprightMeaning":"胜利、认可、受到鼓舞。","ReversedMeaning":"虚荣、胜利不稳。","ImagePath":"minor_wands_6.jpg"},
      {"Id":"Wands_Seven","Name":"权杖七","UprightMeaning":"坚持立场、维护成果。","ReversedMeaning":"防御心过强、感到压力。","ImagePath":"minor_wands_7.jpg"},
      {"Id":"Wands_Eight","Name":"权杖八","UprightMeaning":"迅速行动、新方向、旅行。","ReversedMeaning":"延迟、方向错误。","ImagePath":"minor_wands_8.jpg"},
      {"Id":"Wands_Nine","Name":"权杖九","UprightMeaning":"警觉、防备、坚持到最后。","ReversedMeaning":"疲惫、怀疑是否继续。","ImagePath":"minor_wands_9.jpg"},
      {"Id":"Wands_Ten","Name":"权杖十","UprightMeaning":"责任过重、负担累积。","ReversedMeaning":"学会放下部分压力。","ImagePath":"minor_wands_10.jpg"},
      {"Id":"Wands_Page","Name":"权杖侍从","UprightMeaning":"新消息、学习行动、年轻的热情。","ReversedMeaning":"浮躁、三分钟热度。","ImagePath":"minor_wands_page.jpg"},
      {"Id":"Wands_Knight","Name":"权杖骑士","UprightMeaning":"大胆前进、旅行、冲劲十足。","ReversedMeaning":"冲动鲁莽、易怒。","ImagePath":"minor_wands_knight.jpg"},
      {"Id":"Wands_Queen","Name":"权杖皇后","UprightMeaning":"自信、热情、鼓舞他人。","ReversedMeaning":"情绪化、占有欲。","ImagePath":"minor_wands_queen.jpg"},
      {"Id":"Wands_King","Name":"权杖国王","UprightMeaning":"领导力、远见、执行力强。","ReversedMeaning":"专断、急躁。","ImagePath":"minor_wands_king.jpg"},
      {"Id":"Cups_Ace","Name":"圣杯首牌","UprightMeaning":"新的情感、爱与亲密的开始。","ReversedMeaning":"情感封闭、机会错失。","ImagePath":"minor_cups_ace.jpg"},
      {"Id":"Cups_Two","Name":"圣杯二","UprightMeaning":"互相吸引、合作、真诚交流。","ReversedMeaning":"关系失衡、误会。","ImagePath":"minor_cups_2.jpg"},
      {"Id":"Cups_Three","Name":"圣杯三","UprightMeaning":"聚会、友谊、共享喜悦。","ReversedMeaning":"过度玩乐、流言。","ImagePath":"minor_cups_3.jpg"},
      {"Id":"Cups_Four","Name":"圣杯四","UprightMeaning":"情绪低落、对机会视而不见。","ReversedMeaning":"重新振作、开始留意周围。","ImagePath":"minor_cups_4.jpg"},
      {"Id":"Cups_Five","Name":"圣杯五","UprightMeaning":"失落、后悔、关注失去的。","ReversedMeaning":"走出悲伤、看到尚存的。","ImagePath":"minor_cups_5.jpg"},
      {"Id":"Cups_Six","Name":"圣杯六","UprightMeaning":"回忆、童年、单纯的善意。","ReversedMeaning":"沉溺过去、难以前行。","ImagePath":"minor_cups_6.jpg"},
      {"Id":"Cups_Seven","Name":"圣杯七","UprightMeaning":"选择众多、幻想、需要辨别真实。","ReversedMeaning":"回归现实、做出实际决定。","ImagePath":"minor_cups_7.jpg"},
      {"Id":"Cups_Eight","Name":"圣杯八","UprightMeaning":"离开、寻求更深的满足。","ReversedMeaning":"害怕改变、停滞不前。","ImagePath":"minor_cups_8.jpg"},
      {"Id":"Cups_Nine","Name":"圣杯九","UprightMeaning":"满足、情感丰富、享受当下。","ReversedMeaning":"过度自我满足、情感依赖。","ImagePath":"minor_cups_9.jpg"},
      {"Id":"Cups_Ten","Name":"圣杯十","UprightMeaning":"家庭和谐、情感满足、团队成功。","ReversedMeaning":"家庭矛盾、情感空虚。","ImagePath":"minor_cups_10.jpg"},
      {"Id":"Cups_Page","Name":"圣杯侍从","UprightMeaning":"情感表达、艺术天赋、敏感。","ReversedMeaning":"情绪不稳定、缺乏经验。","ImagePath":"minor_cups_page.jpg"},
      {"Id":"Cups_Knight","Name":"圣杯骑士","UprightMeaning":"浪漫、情感表达、温柔体贴。","ReversedMeaning":"情感波动、犹豫不决。","ImagePath":"minor_cups_knight.jpg"},
      {"Id":"Cups_Queen","Name":"圣杯皇后","UprightMeaning":"母性、情感支持、直觉力强。","ReversedMeaning":"情绪化、过度关怀。","ImagePath":"minor_cups_queen.jpg"},
      {"Id":"Cups_King","Name":"圣杯国王","UprightMeaning":"情感稳定、成熟、有艺术眼光。","ReversedMeaning":"情感冷漠、缺乏共情。","ImagePath":"minor_cups_king.jpg"},
      {"Id":"Swords_Ace","Name":"宝剑首牌","UprightMeaning":"新的思考、清晰的计划、决定性的行动。","ReversedMeaning":"思维混乱、计划受阻。","ImagePath":"minor_swords_ace.jpg"},
      {"Id":"Swords_Two","Name":"宝剑二","UprightMeaning":"平衡、选择、中立。","ReversedMeaning":"逃避、犹豫不决、无法做决定。","ImagePath":"minor_swords_2.jpg"},
      {"Id":"Swords_Three","Name":"宝剑三","UprightMeaning":"痛苦、悲伤、心碎。","ReversedMeaning":"疗愈、放下过去。","ImagePath":"minor_swords_3.jpg"},
      {"Id":"Swords_Four","Name":"宝剑四","UprightMeaning":"休息、冥想、暂时退出。","ReversedMeaning":"过度休息、逃避责任。","ImagePath":"minor_swords_4.jpg"},
      {"Id":"Swords_Five","Name":"宝剑五","UprightMeaning":"冲突、竞争、胜利但代价高。","ReversedMeaning":"和解、妥协、合作。","ImagePath":"minor_swords_5.jpg"},
      {"Id":"Swords_Six","Name":"宝剑六","UprightMeaning":"平静、过渡、缓慢但稳定的前进。","ReversedMeaning":"进展困难、情绪波动。","ImagePath":"minor_swords_6.jpg"},
      {"Id":"Swords_Seven","Name":"宝剑七","UprightMeaning":"策略、智谋、间接方法。","ReversedMeaning":"欺骗、不诚实、偷偷摸摸。","ImagePath":"minor_swords_7.jpg"},
      {"Id":"Swords_Eight","Name":"宝剑八","UprightMeaning":"限制、困境、自我设限。","ReversedMeaning":"突破限制、获得自由。","ImagePath":"minor_swords_8.jpg"},
      {"Id":"Swords_Nine","Name":"宝剑九","UprightMeaning":"焦虑、失眠、精神压力。","ReversedMeaning":"释放压力、找到平静。","ImagePath":"minor_swords_9.jpg"},
      {"Id":"Swords_Ten","Name":"宝剑十","UprightMeaning":"痛苦的结束、新的开始、彻底转变。","ReversedMeaning":"困境持续、无法结束痛苦。","ImagePath":"minor_swords_10.jpg"},
      {"Id":"Swords_Page","Name":"宝剑侍从","UprightMeaning":"新的想法、学习、沟通。","ReversedMeaning":"消息延迟、沟通不畅。","ImagePath":"minor_swords_page.jpg"},
      {"Id":"Swords_Knight","Name":"宝剑骑士","UprightMeaning":"行动迅速、思维敏捷、直率。","ReversedMeaning":"冲动、冲突、说话不经大脑。","ImagePath":"minor_swords_knight.jpg"},
      {"Id":"Swords_Queen","Name":"宝剑皇后","UprightMeaning":"理性、清晰、有洞察力。","ReversedMeaning":"过于理性、冷漠、挑剔。","ImagePath":"minor_swords_queen.jpg"},
      {"Id":"Swords_King","Name":"宝剑国王","UprightMeaning":"权威、公正、领导力、清晰的思维。","ReversedMeaning":"专制、固执、缺乏同理心。","ImagePath":"minor_swords_king.jpg"},
      {"Id":"Pentacles_Ace","Name":"星币首牌","UprightMeaning":"新的机会、财务稳定、物质基础。","ReversedMeaning":"财务困难、机会错失。","ImagePath":"minor_pentacles_ace.jpg"},
      {"Id":"Pentacles_Two","Name":"星币二","UprightMeaning":"平衡、灵活应对、多任务处理。","ReversedMeaning":"不平衡、财务压力、精力分散。","ImagePath":"minor_pentacles_2.jpg"},
      {"Id":"Pentacles_Three","Name":"星币三","UprightMeaning":"合作、团队工作、技能提升。","ReversedMeaning":"缺乏合作、技能不足。","ImagePath":"minor_pentacles_3.jpg"},
      {"Id":"Pentacles_Four","Name":"星币四","UprightMeaning":"储蓄、稳定、财务安全。","ReversedMeaning":"吝啬、占有欲强、缺乏分享。","ImagePath":"minor_pentacles_4.jpg"},
      {"Id":"Pentacles_Five","Name":"星币五","UprightMeaning":"财务困难、物质缺乏、需要帮助。","ReversedMeaning":"获得支持、改善财务。","ImagePath":"minor_pentacles_5.jpg"},
      {"Id":"Pentacles_Six","Name":"星币六","UprightMeaning":"慈善、分享、平衡给予与接受。","ReversedMeaning":"不公平、贪婪、施舍式的帮助。","ImagePath":"minor_pentacles_6.jpg"},
      {"Id":"Pentacles_Seven","Name":"星币七","UprightMeaning":"耐心、投资、长期规划。","ReversedMeaning":"缺乏耐心、短视。","ImagePath":"minor_pentacles_7.jpg"},
      {"Id":"Pentacles_Eight","Name":"星币八","UprightMeaning":"专注、技能提升、勤奋工作。","ReversedMeaning":"工作过度、缺乏享受。","ImagePath":"minor_pentacles_8.jpg"},
      {"Id":"Pentacles_Nine","Name":"星币九","UprightMeaning":"独立、财务成功、自我满足。","ReversedMeaning":"孤独、物质主义、缺乏情感满足。","ImagePath":"minor_pentacles_9.jpg"},
      {"Id":"Pentacles_Ten","Name":"星币十","UprightMeaning":"家庭财富、安全感、传承。","ReversedMeaning":"家庭矛盾、财务不稳定。","ImagePath":"minor_pentacles_10.jpg"},
      {"Id":"Pentacles_Page","Name":"星币侍从","UprightMeaning":"学习技能、财务规划、新机会。","ReversedMeaning":"不切实际、缺乏责任感。","ImagePath":"minor_pentacles_page.jpg"},
      {"Id":"Pentacles_Knight","Name":"星币骑士","UprightMeaning":"务实、可靠、稳步前进。","ReversedMeaning":"保守、缺乏冒险精神。","ImagePath":"minor_pentacles_knight.jpg"},
      {"Id":"Pentacles_Queen","Name":"星币皇后","UprightMeaning":"富足、慷慨、有商业头脑。","ReversedMeaning":"物质主义、过度慷慨。","ImagePath":"minor_pentacles_queen.jpg"},
      {"Id":"Pentacles_King","Name":"星币国王","UprightMeaning":"成功的商业人士、财务稳定、领导力。","ReversedMeaning":"贪婪、独裁、缺乏情感。","ImagePath":"minor_pentacles_king.jpg"}
    ].map(card => ({
      id: card.Id,
      name: card.Name,
      imagePath: card.ImagePath,
      uprightMeaning: card.UprightMeaning,
      reversedMeaning: card.ReversedMeaning
    }))
  }

  // 抽牌方法
  drawCards(count: number): TarotCardWithOrientation[] {
    const draws: TarotCardWithOrientation[] = []
    const availableCards = this.cards.filter(card => !this.drawnCards.has(card.id))

    if (availableCards.length < count) {
      // 如果牌池不足，重置牌池
      this.drawnCards.clear()
      return this.drawCards(count)
    }

    for (let i = 0; i < count; i++) {
      const randomIndex = Math.floor(Math.random() * availableCards.length)
      const card = availableCards[randomIndex]
      const upright = Math.random() > 0.5
      
      draws.push({ card, upright })
      this.drawnCards.add(card.id)
      availableCards.splice(randomIndex, 1)
    }

    return draws
  }

  // 重置牌池
  resetDeck() {
    this.drawnCards.clear()
  }

  // 获取牌池剩余数量
  getRemainingCount(): number {
    return this.cards.length - this.drawnCards.size
  }

  // 获取所有卡牌
  async getAllCards(): Promise<TarotCard[]> {
    // 这里可以从API或本地文件加载卡牌数据
    // 暂时返回内存中的卡牌数据
    return this.cards
  }

  // 洗牌
  async shuffleCards(): Promise<TarotCard[]> {
    // 创建卡牌副本
    const shuffled = [...this.cards]
    
    //  Fisher-Yates 洗牌算法
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    
    return shuffled
  }
}
