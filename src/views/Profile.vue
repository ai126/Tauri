<template>
  <div class="profile-page">
    <!-- 顶部状态栏 -->
    <div class="status-bar">
      <div class="back-button" @click="goBack">
        <span class="material-icons">arrow_back</span>
      </div>
      <h1 class="page-title">灵魂个人中心</h1>
      <div class="placeholder"></div>
    </div>

    <!-- 主要内容区域 -->
    <div class="main-content">
      <!-- 用户信息卡片 -->
      <div class="profile-card">
        <div class="avatar-container">
          <div class="avatar">
            <span class="material-icons">psychology</span>
          </div>
        </div>
        <h2 class="user-name">灵魂探索者</h2>
        <p class="user-description">开启你的塔罗牌之旅</p>
      </div>

      <!-- 个人偏好设置 -->
      <div class="settings-section">
        <h3 class="section-title">
          <span class="material-icons">tune</span>
          个人偏好
        </h3>
        
        <div class="setting-card">
          <div class="setting-header">
            <span>牌组风格</span>
            <span class="current-value">{{ selectedDeckStyle }}</span>
          </div>
          <div class="deck-styles">
            <div 
              v-for="style in deckStyles" 
              :key="style.id"
              class="deck-style-option"
              :class="{ active: settings.deckStyle === style.id }"
              @click="selectDeckStyle(style.id)"
            >
              <div class="style-preview" :style="{ background: style.preview }">
                <span class="material-icons">{{ style.icon }}</span>
              </div>
              <span>{{ style.name }}</span>
            </div>
          </div>
        </div>

        <div class="setting-card">
          <div class="setting-header">
            <span>主题模式</span>
            <span class="current-value">{{ settings.theme === 'dark' ? '深色' : '浅色' }}</span>
          </div>
          <div class="theme-toggle">
            <label class="toggle-switch">
              <input 
                type="checkbox" 
                :checked="settings.theme === 'dark'"
                @change="toggleTheme"
              >
              <span class="toggle-slider"></span>
            </label>
          </div>
        </div>
      </div>

      <!-- AI指导风格设置 -->
      <div class="settings-section">
        <h3 class="section-title">
          <span class="material-icons">psychology_alt</span>
          AI指导风格
        </h3>
        
        <div class="setting-card">
          <div class="setting-header">
            <span>解读风格</span>
          </div>
          <div class="ai-style-options">
            <div 
              v-for="style in aiStyles" 
              :key="style.id"
              class="ai-style-option"
              :class="{ active: settings.aiStyle === style.id }"
              @click="selectAIStyle(style.id)"
            >
              <span class="style-name">{{ style.name }}</span>
              <span class="style-description">{{ style.description }}</span>
            </div>
          </div>
        </div>

        <div class="setting-card">
          <div class="setting-header">
            <span>解读深度</span>
          </div>
          <div class="depth-slider">
            <input 
              type="range" 
              min="1" 
              max="3" 
              v-model.number="settings.aiDepth"
              @input="updateAIDepth"
            >
            <div class="depth-labels">
              <span>基础</span>
              <span>中等</span>
              <span>深度</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 行业合规声明 -->
      <div class="settings-section">
        <h3 class="section-title">
          <span class="material-icons">description</span>
          行业合规
        </h3>
        
        <div class="setting-card compliance-card">
          <h4>免责声明</h4>
          <p>本应用提供的塔罗牌解读仅供娱乐和个人反思之用，不应被视为专业的心理、法律或财务建议。塔罗牌是一种工具，用于启发思考和自我探索，其结果不应被用作做出重要决定的唯一依据。</p>
          
          <h4>隐私政策</h4>
          <p>我们重视您的隐私。本应用不会收集或存储您的个人信息，所有占卜记录仅存储在您的本地设备上。我们不会将您的数据分享给任何第三方。</p>
          
          <h4>使用条款</h4>
          <p>使用本应用即表示您同意遵守以下条款：本应用仅供个人使用，不得用于商业目的；不得修改、复制或分发本应用的任何部分；如因使用本应用而产生任何损失或损害，本应用不承担任何责任。</p>
        </div>
      </div>

      <!-- 关于应用 -->
      <div class="settings-section">
        <h3 class="section-title">
          <span class="material-icons">info</span>
          关于应用
        </h3>
        
        <div class="setting-card">
          <div class="app-info">
            <div class="info-item">
              <span>应用版本</span>
              <span>1.0.0</span>
            </div>
            <div class="info-item">
              <span>开发团队</span>
              <span>灵魂探索者团队</span>
            </div>
            <div class="info-item">
              <span>联系我们</span>
              <span>contact@tarotapp.com</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 操作按钮 -->
      <div class="action-buttons">
        <button class="secondary-button" @click="resetSettings">
          <span class="material-icons">refresh</span>
          重置设置
        </button>
        <button class="primary-button" @click="saveSettings">
          <span class="material-icons">save</span>
          保存设置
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
      <div class="nav-item active">
        <span class="material-icons">person</span>
        <span>我的</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useSettingsStore } from '../store';

const router = useRouter();
const settingsStore = useSettingsStore();

// 状态管理
const settings = ref({
  deckStyle: 'classic',
  theme: 'dark',
  aiStyle: 'balanced',
  aiDepth: 2
});

// 牌组风格选项
const deckStyles = [
  { id: 'classic', name: '经典韦特', icon: 'diamond', preview: 'linear-gradient(135deg, #6B46C1, #8B5CF6)' },
  { id: 'modern', name: '现代风格', icon: 'circle', preview: 'linear-gradient(135deg, #EC4899, #F472B6)' },
  { id: 'minimal', name: '极简风格', icon: 'square', preview: 'linear-gradient(135deg, #10B981, #34D399)' },
  { id: 'vintage', name: '复古风格', icon: 'star', preview: 'linear-gradient(135deg, #F59E0B, #FBBF24)' }
];

// AI风格选项
const aiStyles = [
  { id: 'balanced', name: '平衡客观', description: '提供平衡的解读，兼顾积极和挑战' },
  { id: 'inspirational', name: '鼓舞激励', description: '注重积极面，提供鼓舞人心的建议' },
  { id: 'practical', name: '实用导向', description: '提供具体可行的行动建议' },
  { id: 'mystical', name: '神秘深邃', description: '探索象征意义和精神层面的解读' }
];

// 计算当前选中的牌组风格名称
const selectedDeckStyle = computed(() => {
  const style = deckStyles.find(s => s.id === settings.value.deckStyle);
  return style ? style.name : '经典韦特';
});

// 选择牌组风格
const selectDeckStyle = (styleId: string) => {
  settings.value.deckStyle = styleId;
};

// 切换主题
const toggleTheme = () => {
  settings.value.theme = settings.value.theme === 'dark' ? 'light' : 'dark';
  // 这里可以添加主题切换的逻辑
};

// 选择AI风格
const selectAIStyle = (styleId: string) => {
  settings.value.aiStyle = styleId;
};

// 更新AI解读深度
const updateAIDepth = () => {
  // 深度值已通过v-model绑定
};

// 保存设置
const saveSettings = () => {
  // 这里可以添加保存设置的逻辑，例如存储到本地存储
  settingsStore.updateSettings(settings.value);
  alert('设置已保存');
};

// 重置设置
const resetSettings = () => {
  if (confirm('确定要重置所有设置吗？')) {
    settings.value = {
      deckStyle: 'classic',
      theme: 'dark',
      aiStyle: 'balanced',
      aiDepth: 2
    };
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
  // 从存储中加载设置
  settingsStore.loadSettings();
  settings.value = { ...settings.value, ...settingsStore.$state };
});
</script>

<style scoped>
.profile-page {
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

/* 用户信息卡片 */
.profile-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30px 20px;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  margin-bottom: 30px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
}

.avatar-container {
  margin-bottom: 16px;
}

.avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, #6B46C1, #8B5CF6);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(139, 92, 246, 0.4);
}

.avatar span.material-icons {
  font-size: 40px;
  color: white;
}

.user-name {
  font-size: 20px;
  font-weight: 600;
  margin: 0 0 8px 0;
  color: #8B5CF6;
}

.user-description {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
}

/* 设置区域 */
.settings-section {
  margin-bottom: 30px;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 16px;
  color: rgba(255, 255, 255, 0.8);
}

/* 设置卡片 */
.setting-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.setting-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(139, 92, 246, 0.2);
  border-color: rgba(139, 92, 246, 0.3);
}

.setting-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
}

.current-value {
  color: #8B5CF6;
  font-weight: 500;
}

/* 牌组风格选择 */
.deck-styles {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.deck-style-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 12px;
  border-radius: 8px;
  width: calc(25% - 9px);
  min-width: 80px;
}

.deck-style-option:hover {
  background: rgba(255, 255, 255, 0.1);
}

.deck-style-option.active {
  background: rgba(139, 92, 246, 0.2);
  border: 1px solid rgba(139, 92, 246, 0.3);
}

.style-preview {
  width: 50px;
  height: 50px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.style-preview span.material-icons {
  font-size: 24px;
}

/* 主题切换 */
.theme-toggle {
  display: flex;
  align-items: center;
}

.toggle-switch {
  position: relative;
  display: inline-block;
  width: 60px;
  height: 34px;
}

.toggle-switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.toggle-slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(255, 255, 255, 0.2);
  transition: .4s;
  border-radius: 34px;
}

.toggle-slider:before {
  position: absolute;
  content: "";
  height: 26px;
  width: 26px;
  left: 4px;
  bottom: 4px;
  background-color: white;
  transition: .4s;
  border-radius: 50%;
}

input:checked + .toggle-slider {
  background: linear-gradient(135deg, #6B46C1, #8B5CF6);
}

input:checked + .toggle-slider:before {
  transform: translateX(26px);
}

/* AI风格选项 */
.ai-style-options {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ai-style-option {
  padding: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.ai-style-option:hover {
  background: rgba(255, 255, 255, 0.1);
}

.ai-style-option.active {
  background: rgba(139, 92, 246, 0.2);
  border-color: rgba(139, 92, 246, 0.3);
}

.style-name {
  display: block;
  font-weight: 500;
  margin-bottom: 4px;
  color: #8B5CF6;
}

.style-description {
  display: block;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
}

/* 深度滑块 */
.depth-slider {
  margin-top: 8px;
}

.depth-slider input[type="range"] {
  width: 100%;
  height: 6px;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.2);
  outline: none;
  -webkit-appearance: none;
}

.depth-slider input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: linear-gradient(135deg, #6B46C1, #8B5CF6);
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(139, 92, 246, 0.4);
}

.depth-slider input[type="range"]::-moz-range-thumb {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: linear-gradient(135deg, #6B46C1, #8B5CF6);
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(139, 92, 246, 0.4);
  border: none;
}

.depth-labels {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  margin-top: 8px;
}

/* 合规声明卡片 */
.compliance-card h4 {
  font-size: 14px;
  font-weight: 600;
  margin: 16px 0 8px 0;
  color: #8B5CF6;
}

.compliance-card h4:first-child {
  margin-top: 0;
}

.compliance-card p {
  font-size: 13px;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.7);
  margin: 0 0 12px 0;
}

/* 应用信息 */
.app-info {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
}

.info-item span:last-child {
  color: rgba(255, 255, 255, 0.6);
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
  
  .profile-card {
    padding: 20px 16px;
  }
  
  .deck-style-option {
    width: calc(50% - 6px);
  }
  
  .setting-card {
    padding: 12px;
  }
  
  .action-buttons {
    flex-direction: column;
  }
}
</style>