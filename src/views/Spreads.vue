<template>
  <div class="spreads-container">
    <!-- 流体星云背景 -->
    <div class="nebula-background"></div>
    
    <!-- 顶部状态栏 -->
    <div class="top-status-bar">
      <div class="status-info">
        <button class="back-btn" @click="goBack">←</button>
        <h2>牌阵选择</h2>
        <div class="placeholder"></div>
      </div>
    </div>
    
    <!-- 主要内容 -->
    <div class="main-content">
      <!-- 搜索栏 -->
      <div class="search-section">
        <input 
          type="text" 
          placeholder="搜索牌阵..." 
          class="search-input"
          v-model="searchQuery"
        />
      </div>
      
      <!-- 牌阵分类 -->
      <div class="categories-section">
        <div 
          class="category-tab" 
          v-for="category in categories" 
          :key="category.id"
          :class="{ active: selectedCategory === category.id }"
          @click="selectedCategory = category.id"
        >
          {{ category.name }}
        </div>
      </div>
      
      <!-- 牌阵列表 -->
      <div class="spreads-list">
        <div 
          class="spread-card" 
          v-for="spread in filteredSpreads" 
          :key="spread.id"
          @click="selectSpread(spread)"
        >
          <div class="spread-icon">{{ spread.icon }}</div>
          <div class="spread-info">
            <h3>{{ spread.name }}</h3>
            <p>{{ spread.description }}</p>
            <div class="spread-meta">
              <span class="card-count">{{ spread.cardCount }}张牌</span>
              <span class="difficulty" :class="spread.difficulty">
                {{ spread.difficulty === 'beginner' ? '入门' : spread.difficulty === 'intermediate' ? '中级' : '高级' }}
              </span>
            </div>
          </div>
          <div class="spread-arrow">→</div>
        </div>
      </div>
    </div>
    
    <!-- 底部导航栏 -->
    <nav class="bottom-nav">
      <router-link to="/" class="nav-item">
        <span class="nav-icon">🏠</span>
        <span class="nav-text">首页</span>
      </router-link>
      <router-link to="/spreads" class="nav-item active">
        <span class="nav-icon">📋</span>
        <span class="nav-text">牌阵</span>
      </router-link>
      <router-link to="/drawing" class="nav-item">
        <span class="nav-icon">🃏</span>
        <span class="nav-text">抽牌</span>
      </router-link>
      <router-link to="/history" class="nav-item">
        <span class="nav-icon">📜</span>
        <span class="nav-text">历史</span>
      </router-link>
      <router-link to="/profile" class="nav-item">
        <span class="nav-icon">👤</span>
        <span class="nav-text">我的</span>
      </router-link>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useTarotStore } from '../store'

const router = useRouter()
const tarotStore = useTarotStore()
const searchQuery = ref('')
const selectedCategory = ref('all')

// 牌阵分类
const categories = [
  { id: 'all', name: '全部' },
  { id: 'beginner', name: '入门' },
  { id: 'intermediate', name: '中级' },
  { id: 'advanced', name: '高级' }
]

// 牌阵数据
const spreads = ref([
  {
    id: 'single-card',
    name: '单张启示',
    description: '一张牌快速获得今日启示',
    cardCount: 1,
    difficulty: 'beginner',
    icon: '🔮'
  },
  {
    id: 'past-present-future',
    name: '经典三张（时空轴）',
    description: '探索过去、现在与未来的联系',
    cardCount: 3,
    difficulty: 'beginner',
    icon: '⏰'
  },
  {
    id: 'celtic-cross',
    name: '凯尔特十字',
    description: '全面的人生状况分析',
    cardCount: 10,
    difficulty: 'advanced',
    icon: '✝️'
  },
  {
    id: 'holy-trinity',
    name: '圣三角',
    description: '身心灵三个层面的平衡',
    cardCount: 3,
    difficulty: 'intermediate',
    icon: '🔺'
  },
  {
    id: 'relationship',
    name: '爱情关系',
    description: '解析感情现状与未来',
    cardCount: 6,
    difficulty: 'intermediate',
    icon: '❤️'
  },
  {
    id: 'career',
    name: '事业发展',
    description: '职业路径与机遇分析',
    cardCount: 5,
    difficulty: 'intermediate',
    icon: '💼'
  }
])

// 过滤牌阵
const filteredSpreads = computed(() => {
  let result = spreads.value
  
  // 按分类过滤
  if (selectedCategory.value !== 'all') {
    result = result.filter(spread => spread.difficulty === selectedCategory.value)
  }
  
  // 按搜索词过滤
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(spread => 
      spread.name.toLowerCase().includes(query) ||
      spread.description.toLowerCase().includes(query)
    )
  }
  
  return result
})

// 返回上一页
const goBack = () => {
  router.back()
}

// 选择牌阵
const selectSpread = (spread: any) => {
  tarotStore.selectedSpread = spread.id
  router.push('/drawing')
}
</script>

<style scoped>
.spreads-container {
  width: 100vw;
  height: 100vh;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg, #0F0721 0%, #050B1A 100%);
  color: white;
}

/* 流体星云背景 */
.nebula-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: 
    radial-gradient(circle at 20% 30%, rgba(138, 43, 226, 0.3) 0%, transparent 50%),
    radial-gradient(circle at 80% 70%, rgba(255, 165, 0, 0.2) 0%, transparent 50%),
    radial-gradient(circle at 40% 80%, rgba(0, 191, 255, 0.2) 0%, transparent 50%);
  animation: nebulaMove 20s ease-in-out infinite;
  z-index: 0;
}

@keyframes nebulaMove {
  0%, 100% {
    transform: scale(1) rotate(0deg);
  }
  50% {
    transform: scale(1.1) rotate(180deg);
  }
}

/* 顶部状态栏 */
.top-status-bar {
  padding: 16px;
  background: rgba(15, 7, 33, 0.8);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  z-index: 10;
}

.status-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.back-btn {
  background: none;
  border: none;
  color: white;
  font-size: 24px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 8px;
  transition: background-color 0.3s ease;
}

.back-btn:hover {
  background: rgba(255, 255, 255, 0.1);
}

.status-info h2 {
  font-size: 18px;
  font-weight: bold;
  margin: 0;
}

.placeholder {
  width: 32px;
}

/* 主要内容 */
.main-content {
  flex: 1;
  padding: 20px;
  z-index: 1;
  overflow-y: auto;
}

/* 搜索栏 */
.search-section {
  margin-bottom: 20px;
}

.search-input {
  width: 100%;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  color: white;
  font-size: 14px;
}

.search-input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

/* 牌阵分类 */
.categories-section {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
  overflow-x: auto;
  padding-bottom: 8px;
}

.category-tab {
  padding: 8px 16px;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
}

.category-tab:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: translateY(-2px);
}

.category-tab.active {
  background: linear-gradient(135deg, #8a2be2, #ff6b6b);
  border-color: transparent;
  color: white;
}

/* 牌阵列表 */
.spreads-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.spread-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 20px;
  display: flex;
  align-items: center;
  transition: all 0.3s ease;
  cursor: pointer;
}

.spread-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(138, 43, 226, 0.3);
  border-color: rgba(138, 43, 226, 0.5);
}

.spread-icon {
  font-size: 32px;
  margin-right: 16px;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
}

.spread-info {
  flex: 1;
}

.spread-info h3 {
  font-size: 18px;
  margin-bottom: 4px;
  color: #c0c0ff;
}

.spread-info p {
  font-size: 14px;
  opacity: 0.8;
  margin-bottom: 8px;
}

.spread-meta {
  display: flex;
  gap: 12px;
  font-size: 12px;
  opacity: 0.7;
}

.card-count {
  background: rgba(255, 255, 255, 0.1);
  padding: 2px 8px;
  border-radius: 10px;
}

.difficulty {
  padding: 2px 8px;
  border-radius: 10px;
}

.difficulty.beginner {
  background: rgba(144, 238, 144, 0.2);
  color: #90ee90;
}

.difficulty.intermediate {
  background: rgba(255, 215, 0, 0.2);
  color: #ffd700;
}

.difficulty.advanced {
  background: rgba(255, 99, 71, 0.2);
  color: #ff6347;
}

.spread-arrow {
  font-size: 20px;
  opacity: 0.6;
}

/* 底部导航栏 */
.bottom-nav {
  background: rgba(15, 7, 33, 0.9);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  justify-content: space-around;
  padding: 12px 0;
  z-index: 10;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  transition: all 0.3s ease;
}

.nav-item:hover {
  color: white;
}

.nav-item.active {
  color: #ffd700;
}

.nav-icon {
  font-size: 20px;
  margin-bottom: 4px;
}

.nav-text {
  font-size: 12px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .main-content {
    padding: 16px;
  }
  
  .spread-card {
    padding: 16px;
  }
  
  .spread-icon {
    font-size: 24px;
    width: 50px;
    height: 50px;
  }
}
</style>