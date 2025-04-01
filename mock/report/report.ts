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
import SyslogNotification from './data/SyslogNotification.data';
import EmailNotification from './data/EmailNotification.data';
import TrapNotification from './data/TrapNotification.data';

export default [
  {
    url: '/UI/Rest/Maintenance/SyslogNotification',
    method: 'get',
    timeout: 500,
    response: SyslogNotification,
  },
  {
    url: '/UI/Rest/Maintenance/EmailNotification',
    method: 'get',
    timeout: 500,
    response: EmailNotification,
  },
  {
    url: '/UI/Rest/Maintenance/TrapNotification',
    method: 'get',
    timeout: 500,
    response: TrapNotification,
  }
] as MockMethod[];