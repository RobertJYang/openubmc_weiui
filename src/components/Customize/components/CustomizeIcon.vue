<script setup lang="ts"></script>
<template>
  <div id="dzTool" class="customize-tool-icon">
    <el-icon :size="24" class="customize-icon"></el-icon>
    <span class="title">定制工具</span>
  </div>
</template>
<style lang="scss">
.customize-tool-icon {
  position: absolute;
  background: var(--o-color-primary);
  box-shadow: 0 4px 10px 0 var(--o-color-customize-shadow, rgba(0, 62, 133, 0.4));
  border-radius: 6px 0 0 6px;
  display: flex;
  padding: 10px 16px;
  top: 278px;
  right: 0;
  z-index: 100;
  cursor: pointer;

  .customize-icon {
    background: url('/src/assets/assets-bmc/default/customize-icon.svg') no-repeat center;
  }

  .title {
    font-size: 16px;
    color: var(--o-text-color-fourth);
    text-align: center;
    line-height: 24px;
    margin-left: 8px;
  }
}
</style>
