<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
useHead({
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} - HN Explorer` : 'Hacker News Explorer';
  },
})
</script>

<style lang="scss">
@use "@/assets/scss/main.scss";
</style>

