<script setup lang="ts">
import { Resolution, useHome } from '../../hooks/useHome';
import SkeletonMonitor from './SkeletonMonitor.vue';
import SkeletonProductInfo from './SkeletonProductInfo.vue';
import SkeletonProductResource from './SkeletonProductResource.vue';
import SkeletonProductPicture from './SkeletonProductPicture.vue';
import SkeletonVirtual from './SkeletonVirtual.vue';
import SkeletonQuickAccess from './SkeletonQuickAccess.vue';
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
    <div id="homeDetail" class="top-container wrapper">
      <div class="mid-product inline-wrapper card">
        <div class="inline-wrapper">
          <div class="wrapper">
            <SkeletonProductPicture />
          </div>
          <div class="wrapper">
            <SkeletonProductInfo />
          </div>
        </div>
      </div>

      <div class="inline-wrapper">
        <div class="wrapper card">
          <SkeletonMonitor />
        </div>
        <div class="wrapper card">
          <SkeletonProductResource />
        </div>
      </div>
    </div>

    <div class="bottom-container wrapper">
      <div class="mid-virtual inline-wrapper card" v-if="kvmSupported">
        <SkeletonVirtual />
      </div>
      <div class="inline-wrapper card">
        <SkeletonQuickAccess />
      </div>
    </div>
  </template>

  <!-- 小分辨率  -->
  <template v-if="resolution === Resolution.SMALL">
    <div id="homeDetail" class="top-container wrapper">
      <div class="sm-product inline-wrapper card">
        <div class="inline-wrapper">
          <div class="wrapper">
            <SkeletonProductPicture />
          </div>
          <div class="wrapper">
            <SkeletonProductInfo />
          </div>
        </div>
      </div>

      <div class="inline-wrapper">
        <div class="wrapper card">
          <SkeletonMonitor />
        </div>
        <div class="wrapper card">
          <SkeletonProductResource />
        </div>
      </div>
    </div>

    <div class="bottom-container wrapper">
      <div class="sm-virtual inline-wrapper card" v-if="kvmSupported">
        <SkeletonVirtual />
      </div>
      <div class="inline-wrapper card">
        <SkeletonQuickAccess />
      </div>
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
}

.card {
  background: #fefefe;
  border-radius: 4px;
  padding: 24px;
  margin: 8px;
}

.spacing {
  margin: 16px;
}

.top-container {
  margin-top: 16px;
  margin-left: 16px;
  margin-right: 16px;
}

.mid-container {
  margin-left: 16px;
  margin-right: 16px;
}

.bottom-container {
  margin-bottom: 16px;
  margin-left: 16px;
  margin-right: 16px;
}

.mid-product {
  width: 612px;
  min-width: 612px;
}

.mid-virtual {
  width: 612px;
  min-width: 612px;
}

.sm-product {
  width: 30%;
  min-width: 30%
}

.sm-virtual {
  width: 30%;
  min-width: 30%;
}
</style>
