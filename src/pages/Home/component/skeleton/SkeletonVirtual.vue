<script setup lang="ts"></script>
<template>
  <el-skeleton direction="vertical" class="virtual" animated>
    <template #template>
      <el-skeleton-item class="item title" variant="text" />
      <el-skeleton-item class="item virtual-item" variant="rect" />
    </template>
  </el-skeleton>
</template>
<style lang="scss" scoped>
.title {
  width: 136px;
  margin-bottom: 32px;
}

.virtual-item {
  height: 224px;
  margin-top: 16px;
}
.item {
  display: block;
  background: var(--o-bg-color-dark);
}

.title {
  height: 30px;
}
</style>
