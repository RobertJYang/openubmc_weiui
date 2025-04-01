//  Copyright (c) 2024 Huawei Technologies Co., Ltd.
//  openUBMC is licensed under Mulan PSL v2.
//  You can use this software according to the terms and conditions of the Mulan PSL v2.
//  You may obtain a copy of Mulan PSL v2 at:
//        #  http://license.coscl.org.cn/MulanPSL2
//  THIS SOFTWARE IS PROVIDED ON AN "AS IS" BASIS, WITHOUT WARRANTIES OF ANY KIND,
//  EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO NON-INFRINGEMENT,
//  MERCHANTABILITY OR FIT FOR A PARTICULAR PURPOSE.
//  See the Mulan PSL v2 for more details.
import useThemeStore from './theme';
import useLoctStore from './loct';
import useGlobalStore from './global';
import useEventsStore from './events';
import useMenuStore from '@/apps/app-bmc/store/menu';

export default function useStore(): any {
  return {
    state: {
      theme: useThemeStore(),
      loct: useLoctStore(),
      glob: useGlobalStore(),
      event: useEventsStore(),
      menu: useMenuStore(),
    },
  };
}
