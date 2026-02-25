<template>
  <div class="home-container">
    <!-- 流体星云背景 -->
    <div class="nebula-background"></div>
    
    <!-- 顶部状态栏 -->
    <div class="top-status-bar">
      <div class="status-info">
        <span class="date">{{ currentDate }}</span>
        <span class="moon-phase">🌙 满月</span>
      </div>
    </div>
    
    <!-- 主要内容 -->
    <div class="main-content">
      <!-- 欢迎语 -->
      <div class="welcome-section">
        <h1>塔罗牌解读</h1>
        <p>探索你的内在智慧与未来可能性</p>
      </div>
      
      <!-- 每日一牌 -->
      <div class="daily-card-section">
        <h2>每日启示</h2>
        <div class="daily-card">
          <img src="/src/assets/tarot/major_00_fool.jpg" alt="每日一牌" class="card-image" />
          <div class="card-info">
            <h3>愚人</h3>
            <p>新的开始，冒险精神</p>
          </div>
        </div>
      </div>
      
      <!-- 运势简报 -->
      <div class="fortune-section">
        <h2>今日运势</h2>
        <div class="fortune-metrics">
          <div class="metric">
            <div class="metric-icon">⚖️</div>
            <div class="metric-info">
              <h4>平衡</h4>
              <div class="metric-bar">
                <div class="metric-fill" style="width: 75%"></div>
              </div>
              <span>良好</span>
            </div>
          </div>
          <div class="metric">
            <div class="metric-icon">💡</div>
            <div class="metric-info">
              <h4>灵感</h4>
              <div class="metric-bar">
                <div class="metric-fill" style="width: 90%"></div>
              </div>
              <span>极佳</span>
            </div>
          </div>
          <div class="metric">
            <div class="metric-icon">❤️</div>
            <div class="metric-info">
              <h4>情感</h4>
              <div class="metric-bar">
                <div class="metric-fill" style="width: 60%"></div>
              </div>
              <span>稳定</span>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 核心占卜按钮 -->
      <div class="divination-section">
        <button class="divination-btn" @click="startDivination">
          <span class="btn-text">开始占卜</span>
          <span class="btn-icon">🔮</span>
        </button>
        <p class="divination-hint">探索你的过去、现在与未来</p>
      </div>
    </div>
    
    <!-- 底部导航栏 -->
    <nav class="bottom-nav">
      <router-link to="/" class="nav-item active">
        <span class="nav-icon">🏠</span>
        <span class="nav-text">首页</span>
      </router-link>
      <router-link to="/spreads" class="nav-item">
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
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const currentDate = ref('')

onMounted(() => {
  // 格式化当前日期
  const now = new Date()
  currentDate.value = now.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  })
})

// 开始占卜
const startDivination = () => {
  router.push('/spreads')
}
</script>

<style scoped>
.home-container {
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
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  opacity: 0.8;
}

/* 主要内容 */
.main-content {
  flex: 1;
  padding: 24px;
  z-index: 1;
  overflow-y: auto;
}

/* 欢迎语 */
.welcome-section {
  text-align: center;
  margin-bottom: 32px;
}

.welcome-section h1 {
  font-size: 32px;
  font-weight: bold;
  margin-bottom: 8px;
  background: linear-gradient(135deg, #ffffff, #c0c0ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.welcome-section p {
  font-size: 16px;
  opacity: 0.8;
}

/* 每日一牌 */
.daily-card-section {
  margin-bottom: 32px;
}

.daily-card-section h2 {
  font-size: 20px;
  margin-bottom: 16px;
  color: #c0c0ff;
}

.daily-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 20px;
  display: flex;
  align-items: center;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}

.daily-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(138, 43, 226, 0.3);
}

.card-image {
  width: 80px;
  height: 120px;
  object-fit: contain;
  border-radius: 8px;
  margin-right: 16px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(0, 0, 0, 0.2);
}

.card-info h3 {
  font-size: 18px;
  margin-bottom: 4px;
  color: #ffd700;
}

.card-info p {
  font-size: 14px;
  opacity: 0.8;
}

/* 运势简报 */
.fortune-section {
  margin-bottom: 32px;
}

.fortune-section h2 {
  font-size: 20px;
  margin-bottom: 16px;
  color: #c0c0ff;
}

.fortune-metrics {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.metric {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 16px;
  display: flex;
  align-items: center;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.metric-icon {
  font-size: 24px;
  margin-right: 16px;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
}

.metric-info {
  flex: 1;
}

.metric-info h4 {
  font-size: 16px;
  margin-bottom: 8px;
}

.metric-bar {
  width: 100%;
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  overflow: hidden;
  margin-bottom: 4px;
}

.metric-fill {
  height: 100%;
  background: linear-gradient(90deg, #8a2be2, #ffd700);
  border-radius: 3px;
  transition: width 1s ease;
}

.metric-info span {
  font-size: 12px;
  opacity: 0.8;
}

/* 核心占卜按钮 */
.divination-section {
  text-align: center;
  margin-bottom: 24px;
}

.divination-btn {
  background: linear-gradient(135deg, #8a2be2, #ff6b6b);
  border: none;
  border-radius: 24px;
  padding: 16px 32px;
  font-size: 18px;
  font-weight: bold;
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin: 0 auto 12px;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(138, 43, 226, 0.4);
}

.divination-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(138, 43, 226, 0.6);
}

.btn-icon {
  font-size: 20px;
}

.divination-hint {
  font-size: 14px;
  opacity: 0.7;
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
  
  .welcome-section h1 {
    font-size: 28px;
  }
  
  .daily-card {
    flex-direction: column;
    text-align: center;
  }
  
  .card-image {
    margin-right: 0;
    margin-bottom: 12px;
  }
}
</style>