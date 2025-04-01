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
import { worknoteData } from './data/index';
import { reqPath } from '@/api/reqPath';

export default [
  // 获取数据记录
  {
    url: reqPath.maintance.worknote.workRecord,
    method: 'get',
    timeout: 500,
    response: worknoteData
  },
  // 新增数据记录
  {
    url: reqPath.maintance.worknote.workRecord,
    method: 'post',
    timeout: 500,
    response: ''
  },
  // 删除记录
  {
    url: reqPath.maintance.worknote.workRecord,
    method: 'delete',
    timeout: 500,
    response: ''
  }
] as MockMethod[];
