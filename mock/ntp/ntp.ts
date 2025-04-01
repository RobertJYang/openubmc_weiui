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
import ntp from './data/ntp.data';
import patchNtp from './data/patch-ntp.data';

export default [
  {
    url: '/UI/Rest/BMCSettings/NTP',
    method: 'get',
    timeout: 500,
    response: ntp
  },
  {
    url: '/UI/Rest/BMCSettings/NTP',
    method: 'patch',
    timeout: 500,
    response: patchNtp
  },
  {
    url: '/UI/Rest/BMCSettings/NTP/ImportKey',
    method: 'post',
    timeout: 300,
    response: ''
  }
] as MockMethod[];
