<script>
import ImageSlider from '@/components/ImageSlider.vue'
import NavBar from '@/components/NavBar.vue'

export default {
  name: 'HomeView',
  components: {
    NavBar,
  },
}
</script>
<template>
  <div class="home-view">
    <UserList />
  </div>
</template>
<style scoped>
.home-view {
  direction: rtl;
  text-align: right;
}
</style>
