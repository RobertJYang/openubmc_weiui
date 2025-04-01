//  Copyright (c) 2024 Huawei Technologies Co., Ltd.
//  openUBMC is licensed under Mulan PSL v2.
//  You can use this software according to the terms and conditions of the Mulan PSL v2.
//  You may obtain a copy of Mulan PSL v2 at:
//        #  http://license.coscl.org.cn/MulanPSL2
//  THIS SOFTWARE IS PROVIDED ON AN "AS IS" BASIS, WITHOUT WARRANTIES OF ANY KIND,
//  EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO NON-INFRINGEMENT,
//  MERCHANTABILITY OR FIT FOR A PARTICULAR PURPOSE.
//  See the Mulan PSL v2 for more details.
import { ITableColumn } from '@/model/base-table';
import { traduction } from '@/utils/language';

export const localuserTableColumns: ITableColumn[] = [
  {
    title: 'ID',
    width: '10%',
    content: 'id',
  },
  {
    title: traduction('COMMON_USERNAME'),
    width: '15%',
    content: 'userName',
  },
  {
    title: traduction('COMMON_ROLE'),
    width: '15%',
    content: 'roleId',
  },
  {
    title: traduction('COMMON_LOGIN_INTERFACE'),
    width: '40%',
    content: 'loginInterface',
  },
];
