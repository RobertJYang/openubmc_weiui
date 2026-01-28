//  Copyright (c) 2024 Huawei Technologies Co., Ltd.
//  openUBMC is licensed under Mulan PSL v2.
//  You can use this software according to the terms and conditions of the Mulan PSL v2.
//  You may obtain a copy of Mulan PSL v2 at:
//        #  http://license.coscl.org.cn/MulanPSL2
//  THIS SOFTWARE IS PROVIDED ON AN "AS IS" BASIS, WITHOUT WARRANTIES OF ANY KIND,
//  EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO NON-INFRINGEMENT,
//  MERCHANTABILITY OR FIT FOR A PARTICULAR PURPOSE.
//  See the Mulan PSL v2 for more details.
import { RouteRecordRaw } from 'vue-router';
import {
  powerPredictedGuard,
  multihostGuard,
  infoPredictedGuard,
  powerConverterGuard,
  energySavingGuard,
} from '@/apps/app-bmc/guard';
import { energyGuard } from '@/apps/app-bmc/guard/energy.guard';
import { powerControlGuard } from '@/apps/app-bmc/guard/powerControl.guard';
import { psuModeGuard } from '@/apps/app-bmc/guard/psumode.guard';
import { powerCapGuard } from '@/apps/app-bmc/guard/support.guard';

const powerRoutes: Array<RouteRecordRaw> = [
  {
    path: '/navigate/system/power/info',
    component: () => import('@/pages/System/Power/components/info/PowerInfo.vue'),
    beforeEnter: infoPredictedGuard,
  },
  {
    path: '/navigate/system/power/converter',
    component: () => import('@/pages/System/Power/components/converter/PowerConverter.vue'),
    beforeEnter: powerConverterGuard,
  },
  {
    path: '/navigate/system/power/capping',
    component: () => import('@/pages/System/Power/components/capping/PowerCapping.vue'),
    beforeEnter: [energyGuard, powerCapGuard],
  },
  {
    path: '/navigate/system/power/control',
    component: () => import('@/pages/System/Power/components/control/PowerControl.vue'),
    beforeEnter: powerControlGuard,
  },
  {
    path: '/navigate/system/power/psumode',
    component: () => import('@/pages/System/Power/components/psumode/PowerSupplyMode.vue'),
    beforeEnter: psuModeGuard,
  },
  {
    path: '/navigate/system/power/multi-control',
    component: () => import('@/pages/System/Power/components/control/MultiPowerControl.vue'),
    beforeEnter: multihostGuard,
  },
  {
    path: '/navigate/system/power/energy',
    component: () => import('@/pages/System/Power/components/energy/PowerEnergy.vue'),
    beforeEnter: [powerPredictedGuard, energyGuard],
  },
  {
    path: '/navigate/system/power',
    redirect: '/navigate/system/power/info',
  },
  {
    path: '/navigate/system/power/energy-saving',
    component: () => import('@/pages/System/Power/components/EnergySaving/EnergySaving.vue'),
    beforeEnter: [energySavingGuard, energyGuard],
  },
];
export default powerRoutes;