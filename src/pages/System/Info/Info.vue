<script lang="ts" setup>
import RightTabs from '@/pages/System/Info/components/RightTabs.vue';
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { getStoreData } from '@/utils/composition';

const $router = useRouter();
// 使用 computed 响应式读取 store 数据，确保异步初始化后能触发重新渲染
const unitsSupport = computed(() => getStoreData('loct', 'unitspt'));
const fruListSupported = computed(() => getStoreData('loct', 'fruListSupported'));
const processorSupported = computed(() => getStoreData('loct', 'processorSupported'));
const memorySupported = computed(() => getStoreData('loct', 'memorySupported'));
const networkAdapterSupported = computed(() => getStoreData('loct', 'networkAdapterSupported'));

let checkTabIndex = '1';

const getBaseTabList = () => {
  return [
    {
      index: '1',
      label: 'SYSINFO_ASSET_SUMMARY',
      router: '/navigate/system/info/product',
      id: 'systemInfoProduct',
    },
    {
      index: '2',
      label: 'HOME_PROCESSOR',
      router: '/navigate/system/info/processor',
      id: 'systemInfoProcessor',
      hide: !(processorSupported.value?.CPU || processorSupported.value?.NPU),
    },
    {
      index: '3',
      label: 'SYSINFO_MEMORY',
      router: '/navigate/system/info/memory',
      id: 'systemInfoMemory',
      hide: !memorySupported.value,
    },
    {
      index: '4',
      label: 'COMMON_NETWORK',
      router: '/navigate/system/info/net',
      id: 'systemInfoNic',
      hide: !networkAdapterSupported.value,
    },
    {
      index: '5',
      label: 'THRESHOLD_SENSOR',
      router: '/navigate/system/info/sensor',
      id: 'systemInfoSensor',
    },
    {
      index: '6',
      label: 'SYSINFO_DISCRETE_SENSOR',
      router: '/navigate/system/info/discrete-sensors',
      id: 'discreteInfoSensor',
    },
  ].filter(item => !item.hide);
};

const getExtraTabList = () => {
  const extraList = [];
  // 动态添加额外的 tab
  if (fruListSupported.value) {
    extraList.push({
      index: '9',
      label: 'FRU_INFO',
      router: '/navigate/system/info/fru-info',
      id: 'fruInfo',
    });
  }
  if (unitsSupport.value) {
    extraList.push(
      {
        index: '7',
        label: 'SYSINFO_ASSEMBLY',
        router: '/navigate/system/info/units',
        id: 'systemInfoUnits',
      },
      {
        index: '8',
        label: 'SYSINFO_OTHERS',
        router: '/navigate/system/info/others',
        id: 'systemInfoOthers',
      },
    );
  } else {
    extraList.push({
      index: '7',
      label: 'SYSINFO_OTHERS',
      router: '/navigate/system/info/others',
      id: 'systemInfoOthers',
    });
  }
  return extraList;
};

// 使用 computed 使 tabList 能响应 store 数据更新
const tabList = computed(() => {
  return [...getBaseTabList(), ...getExtraTabList()];
});

let currentRoute = $router.currentRoute.value.fullPath;
const currentTabItem = tabList.value.find(item => {
  return item.router === currentRoute;
});
if (currentTabItem) {
  checkTabIndex = currentTabItem.index;
}

const handleSelect = (key: any) => {
  let res = tabList.value.find(item => {
    return item.index === key;
  });
  if (res) {
    $router.push(res.router);
  }
};
</script>

<template>
  <div class="info-box">
    <!-- tab切换区域 -->
    <RightTabs :check-tab-index="checkTabIndex" :tab-list="tabList" @handle-select="handleSelect" />
    <router-view />
  </div>
</template>

<style lang="scss" scoped>
.info-box {
  height: calc(100% - 115px);
}
</style>
