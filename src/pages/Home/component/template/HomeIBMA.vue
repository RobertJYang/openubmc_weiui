<script setup lang="ts">
import { Resolution, useHome } from '../../hooks/useHome';
import { getStoreData } from '@/utils/composition';
import { computed } from 'vue';

const kvmSupported = computed(() => {
  return getStoreData('loct', 'kvmspt');
});

const { getResolution } = useHome();
const resolution = getResolution;
</script>

<template>
  <!-- 正常分辨率  -->
  <template v-if="resolution === Resolution.DEFAULT || resolution === Resolution.MID">
    <div id="homeDetail" class="top-open-container wrapper card">
      <div class="top-container-background"></div>
      <div class="mid-picture inline-wrapper">
        <slot name="PictureComponent"></slot>
      </div>
      <div class="mid-product inline-wrapper">
        <slot name="ProductComponent"></slot>
      </div>
    </div>

    <div id="ibma-monitor" class="mid-container wrapper card">
      <slot name="MonitorComponent"></slot>
    </div>

    <div class="mid-container wrapper">
      <div class="mid-virtual inline-wrapper card" v-if="kvmSupported">
        <slot name="VirtualComponent"></slot>
      </div>
      <div class="inline-wrapper card">
        <slot name="ResourceComponent"></slot>
      </div>
    </div>

    <div id="ibma-access" class="bottom-container wrapper card">
      <slot name="QuickAccessComponent"></slot>
    </div>
  </template>

  <!-- 小分辨率  -->
  <template v-if="resolution === Resolution.SMALL">
    <div id="homeDetail" class="top-open-container wrapper card">
      <div class="top-container-background"></div>
      <div class="mid-picture inline-wrapper">
        <slot name="PictureComponent"></slot>
      </div>
      <div class="mid-product inline-wrapper">
        <slot name="ProductComponent"></slot>
      </div>
    </div>

    <div id="sm-ibma-monitor" class="mid-container wrapper card">
      <slot name="MonitorComponent"></slot>
    </div>

    <div class="mid-container wrapper">
      <div class="sm-virtual inline-wrapper card" v-if="kvmSupported">
        <slot name="VirtualComponent"></slot>
      </div>
      <div class="inline-wrapper card">
        <slot name="ResourceComponent"></slot>
      </div>
    </div>

    <div id="sm-ibma-access" class="bottom-container wrapper card">
      <slot name="QuickAccessComponent"></slot>
    </div>
  </template>
</template>

<style lang="scss" scoped>
.wrapper {
  display: flex;
  justify-content: space-around;
  flex-direction: row;
  align-items: stretch;
}

.inline-wrapper {
  display: inline-flex;
  width: 100%;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
}

.card {
  background: var(--o-bg-color-base);
  border-radius: 4px;
  padding: 24px;
  margin: 8px;
}

.spacing {
  margin: 16px;
}

.top-open-container {
  margin: 0 !important;
  background: #dfe5ef;
  backdrop-filter: blur(3px) brightness(20%);
  border-radius: 4px 4px 0 0;
  z-index: 0;
}

.top-container {
  margin-top: 16px;
  margin-left: 16px;
  margin-right: 16px;
}

.top-container-background {
  width: 100%;
  height: 300px;
  position: absolute;
  z-index: -1;
  background: #dfe5ef;
  backdrop-filter: blur(3px) brightness(20%);
}

.mid-container {
  margin-left: 16px;
  margin-right: 16px;
  z-index: 1;
}

.mid-picture {
  flex: 1;
}

.mid-product {
  flex: 2;
}

.bottom-container {
  margin-bottom: 16px;
  margin-left: 16px;
  margin-right: 16px;
}

.mid-product {
  width: 500px;
  min-width: 500px;
}

.mid-virtual {
  width: 376px;
  min-width: 376px;
}

.sm-virtual {
  width: 250px;
  min-width: 250px;
}

#ibma-monitor{
  margin: 8px 24px;
}

#ibma-access{
  margin: 8px 24px;
}

#sm-ibma-monitor{
  margin: 8px 24px;
}

#sm-ibma-access{
  margin: 8px 24px;
}
</style>
