<template>
  <div class="history-page">
    <!-- 顶部状态栏 -->
    <div class="status-bar">
      <div class="back-button" @click="goBack">
        <span class="material-icons">arrow_back</span>
      </div>
      <h1 class="page-title">时空档案库</h1>
      <div class="clear-button" @click="clearHistory" v-if="history.length > 0">
        <span class="material-icons">delete_sweep</span>
      </div>
    </div>

    <!-- 主要内容区域 -->
    <div class="main-content">
      <!-- 历史记录时间轴 -->
      <div class="timeline" v-if="history.length > 0">
        <div 
          v-for="(record, index) in history" 
          :key="index"
          class="timeline-item"
          @click="viewRecord(record)"
        >
          <!-- 时间轴节点 -->
          <div class="timeline-node">
            <div class="node-dot"></div>
            <div class="node-line" v-if="index < history.length - 1"></div>
          </div>
          
          <!-- 记录卡片 -->
          <div class="timeline-card">
            <div class="card-header">
              <h3 class="spread-name">{{ record.spread?.name || '单张启示' }}</h3>
              <span class="timestamp">{{ formatDate(record.timestamp) }}</span>
            </div>
            
            <div class="card-content">
              <!-- 卡牌预览 -->
              <div class="card-preview">
                <div 
                  v-for="(card, cardIndex) in record.cards.slice(0, 3)" 
                  :key="cardIndex"
                  class="preview-card"
                >
                  <img :src="card.image" :alt="card.name" />
                </div>
                <div class="more-cards" v-if="record.cards.length > 3">
                  +{{ record.cards.length - 3 }}
                </div>
              </div>
              
              <!-- 解析摘要 -->
              <div class="insight-summary" v-if="record.insights?.summary">
                <p>{{ truncateText(record.insights.summary, 80) }}</p>
              </div>
            </div>
            
            <div class="card-footer">
              <span class="material-icons">chevron_right</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 空状态 -->
      <div class="empty-container" v-else>
        <span class="material-icons">history</span>
        <h3>暂无占卜记录</h3>
        <p>开始你的第一次占卜之旅吧</p>
        <button class="primary-button" @click="navigateTo('/drawing')">去抽牌</button>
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
      <div class="nav-item active">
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
import { useRouter } from 'vue-router';
import { useTarotStore } from '../store';

const router = useRouter();
const tarotStore = useTarotStore();

// 状态管理
const history = ref<any[]>([]);

// 加载历史记录
const loadHistory = () => {
  history.value = tarotStore.history;
};

// 格式化日期
const formatDate = (timestamp: string) => {
  const date = new Date(timestamp);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 1) {
    return '昨天';
  } else if (diffDays === 0) {
    return '今天';
  } else if (diffDays < 7) {
    return `${diffDays}天前`;
  } else {
    return date.toLocaleDateString('zh-CN');
  }
};

// 截断文本
const truncateText = (text: string, maxLength: number) => {
  if (text.length <= maxLength) {
    return text;
  }
  return text.substring(0, maxLength) + '...';
};

// 查看记录详情
const viewRecord = (record: any) => {
  // 构建卡牌ID字符串
  const cardIds = record.cards.map((card: any) => card.id).join(',');
  
  // 跳转到解析页面
  router.push({
    path: '/insight',
    query: {
      spreadId: record.spread?.id || 'single',
      cardIds: cardIds,
      history: 'true'
    }
  });
};

// 清空历史记录
const clearHistory = () => {
  if (confirm('确定要清空所有历史记录吗？')) {
    tarotStore.clearHistory();
    loadHistory();
  }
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
  loadHistory();
});
</script>

<style scoped>
.history-page {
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

.back-button, .clear-button {
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.back-button:hover, .clear-button:hover {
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
}

/* 时间轴 */
.timeline {
  position: relative;
  padding-left: 30px;
}

.timeline-item {
  display: flex;
  margin-bottom: 24px;
  cursor: pointer;
}

/* 时间轴节点 */
.timeline-node {
  position: relative;
  margin-right: 16px;
}

.node-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: linear-gradient(135deg, #6B46C1, #8B5CF6);
  box-shadow: 0 0 12px rgba(139, 92, 246, 0.5);
  z-index: 2;
  position: relative;
}

.node-line {
  position: absolute;
  top: 12px;
  left: 5px;
  width: 2px;
  height: calc(100% + 24px);
  background: rgba(255, 255, 255, 0.2);
  z-index: 1;
}

/* 记录卡片 */
.timeline-card {
  flex: 1;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 16px;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.timeline-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(139, 92, 246, 0.2);
  border-color: rgba(139, 92, 246, 0.3);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.spread-name {
  font-size: 16px;
  font-weight: 600;
  margin: 0;
  color: #8B5CF6;
}

.timestamp {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
}

.card-content {
  margin-bottom: 12px;
}

/* 卡牌预览 */
.card-preview {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
  align-items: center;
}

.preview-card {
  width: 60px;
  height: 90px;
  border-radius: 6px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.preview-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.more-cards {
  width: 60px;
  height: 90px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

/* 解析摘要 */
.insight-summary {
  font-size: 14px;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.7);
  background: rgba(255, 255, 255, 0.03);
  padding: 12px;
  border-radius: 8px;
}

.card-footer {
  display: flex;
  justify-content: flex-end;
  color: rgba(255, 255, 255, 0.4);
}

/* 空状态 */
.empty-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  gap: 16px;
  text-align: center;
}

.empty-container span.material-icons {
  font-size: 64px;
  color: rgba(255, 255, 255, 0.2);
}

.empty-container h3 {
  font-size: 18px;
  font-weight: 600;
  margin: 0;
  color: rgba(255, 255, 255, 0.8);
}

.empty-container p {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
}

.primary-button {
  margin-top: 16px;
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

.primary-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(139, 92, 246, 0.4);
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
  
  .timeline {
    padding-left: 24px;
  }
  
  .preview-card {
    width: 50px;
    height: 75px;
  }
  
  .more-cards {
    width: 50px;
    height: 75px;
  }
  
  .card-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
  
  .timestamp {
    font-size: 11px;
  }
}
</style>