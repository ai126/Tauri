<template>
  <div class="drawing-room">
    <!-- 顶部状态栏 -->
    <div class="status-bar">
      <div class="back-button" @click="goBack">
        <span class="material-icons">arrow_back</span>
      </div>
      <h1 class="page-title">互动抽牌室</h1>
      <div class="placeholder"></div>
    </div>

    <!-- 主要内容区域 -->
    <div class="main-content">
      <!-- 牌阵选择 -->
      <div class="spread-selector">
        <h2>选择牌阵</h2>
        <div class="spread-options">
          <div 
            v-for="spread in availableSpreads" 
            :key="spread.id"
            class="spread-option"
            :class="{ active: selectedSpread.id === spread.id }"
            @click="selectSpread(spread)"
          >
            <span>{{ spread.name }}</span>
            <span class="card-count">{{ spread.cardCount }}张</span>
          </div>
        </div>
      </div>

      <!-- 洗牌区域 -->
      <div class="shuffle-area">
        <div class="shuffle-button" @click="startShuffling" :disabled="isShuffling">
          <span class="material-icons">shuffle</span>
          <span>洗牌</span>
        </div>
        <div class="shuffle-animation" v-if="isShuffling">
          <div class="shuffling-cards">
            <div 
              v-for="i in 5" 
              :key="i"
              class="shuffling-card"
              :style="{ animationDelay: `${i * 0.1}s` }"
            ></div>
          </div>
        </div>
      </div>

      <!-- 扇形抽牌区域 -->
      <div class="fan-area" v-if="!isShuffling && !isDrawing">
        <div class="fan-cards" :style="fanStyle">
          <div 
            v-for="(_, index) in shuffledCards.slice(0, 10)" 
            :key="index"
            class="fan-card"
            :style="getFanCardStyle(index)"
            @click="selectCard(index)"
          ></div>
        </div>
      </div>

      <!-- 抽牌过程 -->
      <div class="drawing-area" v-if="isDrawing">
        <div class="drawing-card" :class="{ flipping: isFlipping }">
          <div class="card-front" v-if="!isFlipping">
            <img :src="'/cards/back.png'" alt="Card Back" />
          </div>
          <div class="card-back" v-else>
            <img :src="selectedCard.image" :alt="selectedCard.name" />
          </div>
        </div>
        <div class="drawing-progress">
          <div class="progress-bar">
            <div 
              class="progress-fill" 
              :style="{ width: `${(drawnCards.length / selectedSpread.cardCount) * 100}%` }"
            ></div>
          </div>
          <span>{{ drawnCards.length }} / {{ selectedSpread.cardCount }}</span>
        </div>
      </div>

      <!-- 已抽卡牌展示 -->
      <div class="drawn-cards" v-if="drawnCards.length > 0">
        <h3>已抽卡牌</h3>
        <div class="drawn-cards-container">
          <div 
            v-for="(card, index) in drawnCards" 
            :key="index"
            class="drawn-card"
            @click="viewCardDetails(card)"
          >
            <img :src="card.image" :alt="card.name" />
            <div class="card-position">{{ getCardPosition(index) }}</div>
          </div>
        </div>
      </div>

      <!-- 操作按钮 -->
      <div class="action-buttons">
        <button 
          class="primary-button" 
          @click="completeDrawing"
          :disabled="drawnCards.length < selectedSpread.cardCount"
        >
          完成抽牌
        </button>
        <button class="secondary-button" @click="resetDrawing">
          重新开始
        </button>
      </div>
    </div>

    <!-- 底部导航栏 -->
    <div class="bottom-nav">
      <div class="nav-item" @click="navigateTo('/')">
        <span class="material-icons">home</span>
        <span>首页</span>
      </div>
      <div class="nav-item" @click="navigateTo('/spreads')">
        <span class="material-icons">grid_view</span>
        <span>牌阵</span>
      </div>
      <div class="nav-item active">
        <span class="material-icons">tarot_card</span>
        <span>抽牌</span>
      </div>
      <div class="nav-item" @click="navigateTo('/history')">
        <span class="material-icons">history</span>
        <span>历史</span>
      </div>
      <div class="nav-item" @click="navigateTo('/profile')">
        <span class="material-icons">person</span>
        <span>我的</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useTarotStore } from '../store';

const router = useRouter();
const tarotStore = useTarotStore();

// 状态管理
const isShuffling = ref(false);
const isDrawing = ref(false);
const isFlipping = ref(false);
const selectedSpread = ref({
  id: 'single',
  name: '单张启示',
  cardCount: 1
});
const shuffledCards = ref<any[]>([]);
const drawnCards = ref<any[]>([]);
const selectedCard = ref<any>(null);

// 可用牌阵
const availableSpreads = [
  { id: 'single', name: '单张启示', cardCount: 1 },
  { id: 'three', name: '经典三张', cardCount: 3 },
  { id: 'triangle', name: '圣三角', cardCount: 3 },
  { id: 'celtic', name: '凯尔特十字', cardCount: 10 }
];

// 扇形布局样式
const fanStyle = computed(() => {
  return {
    transform: 'perspective(1000px) rotateX(15deg)'
  };
});

// 计算每张牌的扇形位置
const getFanCardStyle = (index: number) => {
  const totalCards = 10;
  const angle = (index - totalCards / 2) * 15;
  const distance = Math.abs(index - totalCards / 2) * 20;
  
  return {
    transform: `rotateZ(${angle}deg) translateZ(${-distance}px)`,
    zIndex: totalCards - Math.abs(index - totalCards / 2)
  };
};

// 选择牌阵
const selectSpread = (spread: any) => {
  selectedSpread.value = spread;
  resetDrawing();
};

// 开始洗牌
const startShuffling = async () => {
  isShuffling.value = true;
  
  // 洗牌动画持续时间
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // 洗牌逻辑
  shuffledCards.value = await tarotStore.shuffleCards();
  isShuffling.value = false;
};

// 选择卡牌
const selectCard = async (index: number) => {
  if (drawnCards.value.length >= selectedSpread.value.cardCount) return;
  
  isDrawing.value = true;
  const selectedCardData = shuffledCards.value[index];
  
  // 模拟抽牌过程
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // 翻牌动画
  isFlipping.value = true;
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // 调用后端抽牌方法，更新牌池状态
  const drawnCard = await tarotStore.drawCards(1);
  if (drawnCard && drawnCard.length > 0) {
    // 添加到已抽卡牌
    drawnCards.value.push(drawnCard[0]);
  }
  
  isDrawing.value = false;
  isFlipping.value = false;
};

// 获取卡牌位置描述
const getCardPosition = (index: number) => {
  switch (selectedSpread.value.id) {
    case 'single':
      return '启示';
    case 'three':
      const positions = ['过去', '现在', '未来'];
      return positions[index] || '';
    case 'triangle':
      const trianglePositions = ['过去', '现在', '未来'];
      return trianglePositions[index] || '';
    case 'celtic':
      const celticPositions = [
        '当前状况', '挑战', '过去', '未来', '意识', '潜意识',
        '自我', '环境', '希望与恐惧', '结果'
      ];
      return celticPositions[index] || '';
    default:
      return '';
  }
};

// 查看卡牌详情
const viewCardDetails = (card: any) => {
  router.push({ 
    path: '/insight', 
    query: { cardId: card.id, spreadId: selectedSpread.value.id } 
  });
};

// 完成抽牌
const completeDrawing = () => {
  if (drawnCards.value.length >= selectedSpread.value.cardCount) {
    // 保存到历史记录
    tarotStore.addToHistory({
      spread: selectedSpread.value,
      cards: drawnCards.value,
      timestamp: new Date().toISOString()
    });
    
    // 跳转到解析页面
    router.push({ 
      path: '/insight', 
      query: { 
        spreadId: selectedSpread.value.id,
        cardIds: drawnCards.value.map(card => card.id).join(',')
      } 
    });
  }
};

// 重置抽牌
const resetDrawing = () => {
  drawnCards.value = [];
  selectedCard.value = null;
  isDrawing.value = false;
  isFlipping.value = false;
};

// 导航回上一页
const goBack = () => {
  router.back();
};

// 导航到其他页面
const navigateTo = (path: string) => {
  router.push(path);
};

// 组件挂载时初始化
onMounted(() => {
  // 确保卡牌数据已加载
  if (tarotStore.cards.length === 0) {
    tarotStore.loadCards();
  }
});
</script>

<style scoped>
.drawing-room {
  min-height: 100vh;
  background: linear-gradient(135deg, #0F0721 0%, #050B1A 100%);
  color: #fff;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
}

/* 顶部状态栏 */
.status-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  background: rgba(15, 7, 33, 0.8);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.back-button {
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.back-button:hover {
  background: rgba(255, 255, 255, 0.1);
}

.page-title {
  font-size: 18px;
  font-weight: 600;
  margin: 0;
}

.placeholder {
  width: 40px;
}

/* 主要内容区域 */
.main-content {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  position: relative;
  z-index: 1;
}

/* 牌阵选择 */
.spread-selector {
  margin-bottom: 30px;
}

.spread-selector h2 {
  font-size: 16px;
  margin-bottom: 12px;
  color: rgba(255, 255, 255, 0.8);
}

.spread-options {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 10px;
}

.spread-option {
  padding: 10px 16px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.spread-option.active {
  background: linear-gradient(135deg, #6B46C1, #8B5CF6);
  box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
}

.spread-option:hover {
  background: rgba(255, 255, 255, 0.15);
  transform: translateY(-2px);
}

.card-count {
  font-size: 12px;
  opacity: 0.8;
}

/* 洗牌区域 */
.shuffle-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 30px;
}

.shuffle-button {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  background: linear-gradient(135deg, #6B46C1, #8B5CF6);
  border: none;
  border-radius: 25px;
  color: white;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
}

.shuffle-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(139, 92, 246, 0.4);
}

.shuffle-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.shuffle-animation {
  margin-top: 20px;
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.shuffling-cards {
  display: flex;
  position: relative;
  height: 100px;
  width: 70px;
}

.shuffling-card {
  position: absolute;
  width: 70px;
  height: 100px;
  background: url('/cards/back.png') center/contain no-repeat;
  border-radius: 8px;
  animation: shuffle 1s ease-in-out infinite;
}

@keyframes shuffle {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
    z-index: 1;
  }
  50% {
    transform: translateY(-20px) rotate(5deg);
    z-index: 10;
  }
}

/* 扇形抽牌区域 */
.fan-area {
  margin: 30px 0;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  perspective: 1000px;
}

.fan-cards {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  height: 150px;
}

.fan-card {
  position: absolute;
  width: 100px;
  height: 150px;
  background: url('/cards/back.png') center/contain no-repeat;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.fan-card:hover {
  transform: scale(1.1) !important;
  z-index: 100 !important;
}

/* 抽牌过程 */
.drawing-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 30px 0;
}

.drawing-card {
  width: 150px;
  height: 220px;
  position: relative;
  perspective: 1000px;
  margin-bottom: 20px;
}

.drawing-card.flipping .card-front {
  transform: rotateY(180deg);
}

.drawing-card.flipping .card-back {
  transform: rotateY(0deg);
}

.card-front, .card-back {
  width: 100%;
  height: 100%;
  position: absolute;
  backface-visibility: hidden;
  border-radius: 12px;
  transition: transform 1s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.card-front {
  transform: rotateY(0deg);
}

.card-back {
  transform: rotateY(180deg);
}

.card-front img, .card-back img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 12px;
  background: rgba(0, 0, 0, 0.2);
}

.drawing-progress {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  width: 100%;
  max-width: 300px;
}

.progress-bar {
  width: 100%;
  height: 8px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #6B46C1, #8B5CF6);
  border-radius: 4px;
  transition: width 0.3s ease;
}

/* 已抽卡牌展示 */
.drawn-cards {
  margin: 30px 0;
}

.drawn-cards h3 {
  font-size: 16px;
  margin-bottom: 12px;
  color: rgba(255, 255, 255, 0.8);
}

.drawn-cards-container {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding-bottom: 10px;
}

.drawn-card {
  position: relative;
  width: 80px;
  height: 120px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.drawn-card:hover {
  transform: translateY(-5px);
}

.drawn-card img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  background: rgba(0, 0, 0, 0.2);
}

.card-position {
  position: absolute;
  bottom: -20px;
  left: 0;
  right: 0;
  text-align: center;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
}

/* 操作按钮 */
.action-buttons {
  display: flex;
  gap: 12px;
  margin: 30px 0;
}

.primary-button, .secondary-button {
  flex: 1;
  padding: 14px;
  border: none;
  border-radius: 25px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.primary-button {
  background: linear-gradient(135deg, #6B46C1, #8B5CF6);
  color: white;
  box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
}

.primary-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(139, 92, 246, 0.4);
}

.primary-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.secondary-button {
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.secondary-button:hover {
  background: rgba(255, 255, 255, 0.15);
  transform: translateY(-2px);
}

/* 底部导航栏 */
.bottom-nav {
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 12px 0;
  background: rgba(15, 7, 33, 0.8);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  position: sticky;
  bottom: 0;
  z-index: 100;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
  transition: all 0.3s ease;
  color: rgba(255, 255, 255, 0.6);
}

.nav-item.active {
  color: #8B5CF6;
}

.nav-item:hover {
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.8);
}

.nav-item span.material-icons {
  font-size: 24px;
}

.nav-item span:last-child {
  font-size: 12px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .main-content {
    padding: 16px;
  }
  
  .fan-card {
    width: 80px;
    height: 120px;
  }
  
  .drawing-card {
    width: 120px;
    height: 180px;
  }
  
  .drawn-card {
    width: 70px;
    height: 105px;
  }
}
</style>