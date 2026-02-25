<template>
  <div class="app">
    <!-- 流体星云背景 -->
    <div class="nebula-bg"></div>
    
    <!-- 路由视图 -->
    <router-view v-slot="{ Component }">
      <transition name="page" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
  </div>
</template>

<script setup lang="ts">
// App.vue 主组件，作为路由容器
</script>

<style scoped>
.app {
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
}
</style>