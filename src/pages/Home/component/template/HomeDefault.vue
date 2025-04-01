<script setup lang="ts"></script>

<template>
  <!-- 首页概览  -->
  <div id="homeDetail" class="dashboard-overview background">
    <slot name="PictureComponent"></slot>

    <div class="dashboard-overview-com float-right">
      <slot name="ProductComponent"></slot>
      <slot name="ResourceComponent"></slot>
    </div>
  </div>

  <div class="monitor-virtual">
    <!-- 系统监控 -->
    <slot name="MonitorComponent"></slot>
    <!-- 虚拟控制台 -->
    <slot name="VirtualComponent"></slot>
  </div>

  <!-- 快捷访问 -->
  <slot name="QuickAccessComponent"></slot>
</template>

<style lang="scss" scoped>
.dashboard-overview {
  padding: 24px 24px 0;
  margin: 16px 24px;
  display: flex;
  flex: 0 0 auto;
}

.dashboard-overview-com {
  width: 67%;
}

.dash-common-color {
  color: #6c92fa;
}

.header-common-pointer {
  cursor: pointer;
}

.float-left {
  float: left;
}

.float-right {
  float: right;
}

.common-font-size-big4 {
  font-size: 20px;
}

.common-font-size-big1 {
  font-size: 14px;
}

.monitor-virtual {
  margin-left: 24px;
  margin-right: 24px;
  height: 334px;
}
</style>
