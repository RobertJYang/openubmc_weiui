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
import { fansListMenu } from '@/apps/app-bmc/store/menu-list';
import { sensorGuard } from '@/apps/app-bmc/guard/sensor.guard';
const fansRoutes: Array<RouteRecordRaw> = [
  {
    path: fansListMenu[0].router,
    component: () => import('@/pages/System/Fans/FansInfo.vue'),
  },
  {
    path: fansListMenu[1].router,
    component: () => import('@/pages/System/Fans/Sensor.vue'),
    beforeEnter: [sensorGuard],
  },
  {
    path: '/navigate/system/fans',
    redirect: '/navigate/system/fans/fans-info',
  },
];
export default fansRoutes;