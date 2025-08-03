<template>
  <div class="slider">
    <img :src="images[currentIndex]" class="slide-image" alt="اسلایدر" />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const images = [
  new URL('../assets/images/image8.jpg', import.meta.url).href,
  new URL('../assets/images/image9.jpg', import.meta.url).href,
  new URL('../assets/images/image10.jpg', import.meta.url).href,
]

const currentIndex = ref(0)
let interval = null

onMounted(() => {
  interval = setInterval(() => {
    currentIndex.value = (currentIndex.value + 1) % images.length
  }, 3000)
})

onUnmounted(() => {
  clearInterval(interval)
})
</script>

<style scoped>
.slider {
  width: 100%;
  height: 100%;
  overflow: hidden;
  position: relative;
  padding: 20px;
  margin-top: 20px;
}

.slide-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 10px;
}
</style>
