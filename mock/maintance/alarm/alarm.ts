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
import { currentAlarm, systemEvent, eventObjectType } from './data/index';
import { reqPath } from '../../../src/api/reqPath';

export default [
  {
    url: reqPath.maintance.alarm.alarm,
    method: 'get',
    timeout: 500,
    response: currentAlarm
  },
  {
    url: reqPath.maintance.alarm.queryEvent,
    method: 'post',
    timeout: 500,
    response: systemEvent
  },
  {
    url: reqPath.maintance.alarm.eventObjectType,
    method: 'get',
    timeout: 500,
    response: eventObjectType
  }
] as MockMethod[];
