<script setup lang="ts"></script>

<template>
  <div class="no-data-box">
    <img class="no-data-img" src="@/assets/common/image/no-data.svg" />
    <div class="no-data-text">{{ $t('COMMON_NO_DATA') }}</div>
  </div>
</template>

<style scoped lang="scss">
.no-data-box {
  .no-data-text {
    color: var(--o-text-color-tertiary) !important;
  }
}
</style>
