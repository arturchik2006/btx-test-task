<script setup lang="ts">
import Navigation from "./navigation/navigation.vue";
</script>

<template>
  <div class="wrapper">
    <div class="sidebar">
      <Navigation />
    </div>
    <div class="main">
      <router-view></router-view>
    </div>
  </div>
</template>

<style scoped lang="scss">
.wrapper {
  display: flex;
  height: 100vh;
  background-color: #e6f1fe;
  overflow: hidden;
}

.sidebar {
  max-width: 288px;
}
.main {
  flex: 1;
  padding: 40px 80px 80px 80px;
}
</style>
