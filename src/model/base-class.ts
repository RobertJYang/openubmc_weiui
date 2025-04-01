//  Copyright (c) 2024 Huawei Technologies Co., Ltd.
//  openUBMC is licensed under Mulan PSL v2.
//  You can use this software according to the terms and conditions of the Mulan PSL v2.
//  You may obtain a copy of Mulan PSL v2 at:
//        #  http://license.coscl.org.cn/MulanPSL2
//  THIS SOFTWARE IS PROVIDED ON AN "AS IS" BASIS, WITHOUT WARRANTIES OF ANY KIND,
//  EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO NON-INFRINGEMENT,
//  MERCHANTABILITY OR FIT FOR A PARTICULAR PURPOSE.
//  See the Mulan PSL v2 for more details.
import { IUserInfo } from './base-interface';
export class UserInfo implements IUserInfo {
  public loct: any = {};
  public glob: any = {};

  constructor(params: any) {
    const loct = params.loct;
    const glob = params.glob;

    Object.keys(loct).forEach(key => {
      this.loct[key] = loct[key];
    });

    Object.keys(glob).forEach(key => {
      this.glob[key] = glob[key];
    });
  }
}
