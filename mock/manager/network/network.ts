//  Copyright (c) 2024 Huawei Technologies Co., Ltd.
//  openUBMC is licensed under Mulan PSL v2.
//  You can use this software according to the terms and conditions of the Mulan PSL v2.
//  You may obtain a copy of Mulan PSL v2 at:
//        #  http://license.coscl.org.cn/MulanPSL2
//  THIS SOFTWARE IS PROVIDED ON AN "AS IS" BASIS, WITHOUT WARRANTIES OF ANY KIND,
//  EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO NON-INFRINGEMENT,
//  MERCHANTABILITY OR FIT FOR A PARTICULAR PURPOSE.
//  See the Mulan PSL v2 for more details.
import { MockMethod } from 'vite-plugin-mock';
import { netWorkData, netWorkData2 } from './data/index';
import { reqPath } from '@/api/reqPath';

export default [
  // 获取网络配置数据
  {
    url: reqPath.manager.networkSettings,
    method: 'get',
    timeout: 500,
    response: netWorkData
  },
  {
    url: reqPath.manager.networkSettings,
    method: 'patch',
    timeout: 500,
    response: ()=>{
      return netWorkData2;
    }
  }
] as MockMethod[];
