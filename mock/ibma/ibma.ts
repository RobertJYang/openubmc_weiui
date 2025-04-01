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
import ibma from './data/ibma.data';

export default [
  {
    url: '/UI/Rest/BMCSettings/BMA/Monitor',
    method: 'get',
    timeout: 500,
    response: ibma.Timer,
  },
  {
    url: '/UI/Rest/BMCSettings/BMA/Monitor',
    method: 'patch',
    timeout: 500,
    response: ibma.TimerChange,
  },
  {
    url: '/UI/Rest/Ibma/Log',
    method: 'get',
    timeout: 500,
    response: ibma.Log,
  },
  {
    url: '/UI/Rest/Ibma/Log/Temp',
    method: 'get',
    timeout: 500,
    response: ibma.Temp,
  },
  {
    url: '/UI/Rest/Ibma/Log',
    method: 'patch',
    timeout: 500,
    response: ibma.LogChange,
  },
  {
    url: '/UI/Rest/BMCSettings/BMA/Base',
    method: 'get',
    timeout: 500,
    response: ibma.Basic,
  },
  {
    url: '/UI/Rest/BMCSettings/BMA/Base',
    method: 'patch',
    timeout: 500,
    response: ibma.BasicChange,
  }
] as MockMethod[];