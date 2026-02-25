<template>
  <div class="insight-page">
    <!-- 顶部状态栏 -->
    <div class="status-bar">
      <div class="back-button" @click="goBack">
        <span class="material-icons">arrow_back</span>
      </div>
      <h1 class="page-title">AI深度解析</h1>
      <div class="share-button" @click="shareInsight">
        <span class="material-icons">share</span>
      </div>
    </div>

    <!-- 主要内容区域 -->
    <div class="main-content">
      <!-- 卡牌展示区 -->
      <div class="card-display" v-if="selectedCards.length > 0">
        <div class="card-container" v-for="(card, index) in selectedCards" :key="index">
          <div class="card-wrapper" :class="{ reversed: card.isReversed }">
            <img :src="card.image" :alt="card.name" class="card-image" />
            <div class="card-overlay">
              <div class="card-name">{{ card.name }}</div>
              <div class="card-position" v-if="spreadInfo">
                {{ getCardPosition(index) }}
              </div>
              <div class="card-reversed" v-if="card.isReversed">
                <span class="material-icons">rotate_180</span>
                <span>逆位</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- AI解析加载状态 -->
      <div class="loading-container" v-if="isLoading">
        <div class="loading-spinner"></div>
        <p>AI正在解析中...</p>
      </div>

      <!-- AI解析结果 -->
      <div class="insight-content" v-else-if="insightResult">
        <!-- 牌阵整体解读 -->
        <div class="spread-insight" v-if="spreadInfo">
          <div class="insight-card">
            <div class="insight-header">
              <span class="material-icons">psychology</span>
              <h2>牌阵解读</h2>
            </div>
            <div class="insight-body">
              <p>{{ insightResult.spreadInsight }}</p>
            </div>
          </div>
        </div>

        <!-- 卡牌个体解读 -->
        <div class="card-insights" v-for="(card, index) in selectedCards" :key="index">
          <div class="insight-card">
            <div class="insight-header">
              <span class="material-icons">tarot_card</span>
              <h2>{{ card.name }} {{ card.isReversed ? '(逆位)' : '(正位)' }}</h2>
            </div>
            
            <!-- 意象解读 -->
            <div class="insight-section">
              <h3 class="section-title">
                <span class="material-icons">visibility</span>
                意象
              </h3>
              <div class="section-content">
                <p>{{ card.insights?.imagery || 'AI正在分析...' }}</p>
              </div>
            </div>
            
            <!-- 核心解读 -->
            <div class="insight-section">
              <h3 class="section-title">
                <span class="material-icons">crisis_alert</span>
                核心
              </h3>
              <div class="section-content">
                <p>{{ card.insights?.core || 'AI正在分析...' }}</p>
              </div>
            </div>
            
            <!-- 行动建议 -->
            <div class="insight-section">
              <h3 class="section-title">
                <span class="material-icons">lightbulb</span>
                行动建议
              </h3>
              <div class="section-content">
                <p>{{ card.insights?.action || 'AI正在分析...' }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- 综合建议 -->
        <div class="insight-card final-insight">
          <div class="insight-header">
            <span class="material-icons">summarize</span>
            <h2>综合建议</h2>
          </div>
          <div class="insight-body">
            <p>{{ insightResult.summary }}</p>
          </div>
        </div>
      </div>

      <!-- 解析失败状态 -->
      <div class="error-container" v-else-if="error">
        <span class="material-icons">error_outline</span>
        <p>{{ error }}</p>
        <button class="primary-button" @click="generateInsight">重新解析</button>
      </div>

      <!-- 空状态 -->
      <div class="empty-container" v-else>
        <span class="material-icons">tarot_card</span>
        <p>请先抽牌获取解析</p>
        <button class="primary-button" @click="navigateTo('/drawing')">去抽牌</button>
      </div>

      <!-- 操作按钮 -->
      <div class="action-buttons" v-if="insightResult">
        <button class="secondary-button" @click="saveToHistory">
          <span class="material-icons">save</span>
          保存到历史
        </button>
        <button class="primary-button" @click="generateInsight">
          <span class="material-icons">refresh</span>
          重新解析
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
      <div class="nav-item" @click="navigateTo('/drawing')">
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
import { ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useTarotStore } from '../store';
import { AIService } from '../services/AIService';

const router = useRouter();
const route = useRoute();
const tarotStore = useTarotStore();
const aiService = new AIService();

// 状态管理
const selectedCards = ref<any[]>([]);
const spreadInfo = ref<any>(null);
const insightResult = ref<any>(null);
const isLoading = ref(false);
const error = ref<string | null>(null);

// 从路由参数获取卡牌信息
const loadCardsFromRoute = () => {
  const cardId = route.query.cardId as string;
  const cardIds = route.query.cardIds as string;
  const spreadId = route.query.spreadId as string;

  if (cardId) {
    // 单个卡牌解析
    const card = tarotStore.cards.find(c => c.id === cardId);
    if (card) {
      selectedCards.value = [card];
    }
  } else if (cardIds) {
    // 多个卡牌解析
    const ids = cardIds.split(',');
    selectedCards.value = ids.map(id => {
      return tarotStore.cards.find(c => c.id === id) || null;
    }).filter(Boolean);
  }

  // 加载牌阵信息
  if (spreadId) {
    const spreads = [
      { id: 'single', name: '单张启示', cardCount: 1 },
      { id: 'three', name: '经典三张', cardCount: 3 },
      { id: 'triangle', name: '圣三角', cardCount: 3 },
      { id: 'celtic', name: '凯尔特十字', cardCount: 10 }
    ];
    spreadInfo.value = spreads.find(s => s.id === spreadId);
  }
};

// 获取卡牌位置描述
const getCardPosition = (index: number) => {
  if (!spreadInfo.value) return '';

  switch (spreadInfo.value.id) {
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

// 生成AI解析
const generateInsight = async () => {
  if (selectedCards.value.length === 0) return;

  isLoading.value = true;
  error.value = null;

  try {
    // 为每张卡牌生成随机的正逆位
    selectedCards.value.forEach(card => {
      card.isReversed = Math.random() > 0.5;
    });

    // 调用AI服务生成解析
    const result = await aiService.generateInsight(selectedCards.value, spreadInfo.value);
    insightResult.value = result;

    // 为每张卡牌添加解析结果
    selectedCards.value.forEach((card, index) => {
      card.insights = result.cardInsights[index];
    });
  } catch (err) {
    console.error('生成解析失败:', err);
    error.value = 'AI解析失败，请稍后重试';
  } finally {
    isLoading.value = false;
  }
};

// 保存到历史记录
const saveToHistory = () => {
  if (selectedCards.value.length === 0 || !insightResult.value) return;

  tarotStore.addToHistory({
    spread: spreadInfo.value,
    cards: selectedCards.value,
    insights: insightResult.value,
    timestamp: new Date().toISOString()
  });

  // 显示保存成功提示
  alert('已保存到历史记录');
};

// 分享解析
const shareInsight = () => {
  if (!insightResult.value) return;

  // 这里可以实现分享功能，例如复制到剪贴板或分享到社交媒体
  const shareText = `塔罗牌解析\n\n${insightResult.value.summary}`;
  navigator.clipboard.writeText(shareText).then(() => {
    alert('解析已复制到剪贴板');
  });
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
onMounted(async () => {
  // 确保卡牌数据已加载
  if (tarotStore.cards.length === 0) {
    await tarotStore.loadCards();
  }

  // 加载路由参数中的卡牌信息
  loadCardsFromRoute();

  // 如果有卡牌信息，自动生成解析
  if (selectedCards.value.length > 0) {
    await generateInsight();
  }
});
</script>

<style scoped>
.insight-page {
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

.back-button, .share-button {
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.back-button:hover, .share-button:hover {
  background: rgba(255, 255, 255, 0.1);
}

.page-title {
  font-size: 18px;
  font-weight: 600;
  margin: 0;
}

/* 主要内容区域 */
.main-content {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  position: relative;
  z-index: 1;
  max-height: calc(100vh - 60px - 70px); /* 减去顶部状态栏和底部导航栏的高度 */
  scrollbar-width: thin;
  scrollbar-color: rgba(139, 92, 246, 0.5) rgba(15, 7, 33, 0.8);
}

/* 自定义滚动条 */
.main-content::-webkit-scrollbar {
  width: 6px;
}

.main-content::-webkit-scrollbar-track {
  background: rgba(15, 7, 33, 0.8);
  border-radius: 3px;
}

.main-content::-webkit-scrollbar-thumb {
  background: rgba(139, 92, 246, 0.5);
  border-radius: 3px;
}

.main-content::-webkit-scrollbar-thumb:hover {
  background: rgba(139, 92, 246, 0.8);
}

/* 卡牌展示区 */
.card-display {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 30px;
}

.card-container {
  perspective: 1000px;
}

.card-wrapper {
  width: 200px;
  height: 300px;
  position: relative;
  transition: all 0.6s ease;
  transform-style: preserve-3d;
}

.card-wrapper.reversed .card-image {
  transform: rotate(180deg);
}

.card-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
  padding: 16px;
  border-radius: 0 0 16px 16px;
  color: white;
  z-index: 1;
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  transition: all 0.3s ease;
  background: rgba(0, 0, 0, 0.2);
}

.card-wrapper:hover .card-image {
  transform: scale(1.05);
  box-shadow: 0 12px 32px rgba(139, 92, 246, 0.3);
}

.card-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
  padding: 16px;
  border-radius: 0 0 16px 16px;
  color: white;
}

.card-name {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 4px;
}

.card-position {
  font-size: 14px;
  opacity: 0.8;
  margin-bottom: 8px;
}

.card-reversed {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  color: #F472B6;
}

/* 加载状态 */
.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  gap: 16px;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid rgba(255, 255, 255, 0.2);
  border-top: 3px solid #8B5CF6;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* 解析内容 */
.insight-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.insight-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
}

.insight-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(139, 92, 246, 0.2);
  border-color: rgba(139, 92, 246, 0.3);
}

.insight-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.insight-header h2 {
  font-size: 18px;
  font-weight: 600;
  margin: 0;
  color: #8B5CF6;
}

.insight-body {
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.9);
}

/* 解析章节 */
.insight-section {
  margin-bottom: 16px;
}

.insight-section:last-child {
  margin-bottom: 0;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 8px;
  color: rgba(255, 255, 255, 0.8);
}

.section-content {
  background: rgba(255, 255, 255, 0.03);
  padding: 12px;
  border-radius: 8px;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.7);
  word-wrap: break-word;
  overflow-wrap: break-word;
}

/* 综合建议 */
.final-insight {
  background: linear-gradient(135deg, rgba(107, 70, 193, 0.1), rgba(139, 92, 246, 0.1));
  border-color: rgba(139, 92, 246, 0.3);
}

/* 错误状态 */
.error-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  gap: 16px;
  text-align: center;
}

.error-container span.material-icons {
  font-size: 48px;
  color: #F472B6;
}

/* 空状态 */
.empty-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  gap: 16px;
  text-align: center;
}

.empty-container span.material-icons {
  font-size: 48px;
  color: rgba(255, 255, 255, 0.3);
}

/* 操作按钮 */
.action-buttons {
  display: flex;
  gap: 12px;
  margin-top: 30px;
}

.primary-button, .secondary-button {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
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

.primary-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(139, 92, 246, 0.4);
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
  
  .card-wrapper {
    width: 160px;
    height: 240px;
  }
  
  .insight-card {
    padding: 16px;
  }
  
  .insight-header h2 {
    font-size: 16px;
  }
  
  .section-title {
    font-size: 14px;
  }
}
</style>