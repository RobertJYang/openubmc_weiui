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
import upgradeData from './upgrade.data';
import fileList from './fileList.data';
import { reqPath } from '@/api/reqPath';

export default [
  {
    url: reqPath.ibmc.getUpgrade,
    method: 'get',
    timeout: 500,
    response: upgradeData
  },
  {
    url: reqPath.ibmc.SPUpdateFileList,
    method: 'get',
    timeout: 500,
    response: fileList
  }
] as MockMethod[];
