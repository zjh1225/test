<script setup lang="ts">
import MessageSender from './components/MessageSender.vue'
</script>

<template>
  <div class="app-container">
    <h1>企业微信消息发送器</h1>
    <MessageSender />
  </div>
</template>

<style scoped>
.app-container {
  max-width: 800px;
  margin: 0 auto;
}

h1 {
  margin-bottom: 2rem;
  color: #00d4aa;
  font-size: 2rem;
}
</style>
