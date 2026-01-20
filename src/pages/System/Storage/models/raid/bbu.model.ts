//  Copyright (c) 2024 Huawei Technologies Co., Ltd.
//  openUBMC is licensed under Mulan PSL v2.
//  You can use this software according to the terms and conditions of the Mulan PSL v2.
//  You may obtain a copy of Mulan PSL v2 at:
//        #  http://license.coscl.org.cn/MulanPSL2
//  THIS SOFTWARE IS PROVIDED ON AN "AS IS" BASIS, WITHOUT WARRANTIES OF ANY KIND,
//  EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO NON-INFRINGEMENT,
//  MERCHANTABILITY OR FIT FOR A PARTICULAR PURPOSE.
//  See the Mulan PSL v2 for more details.
export class BBUModel {
  private name: [string, string];
  private state: [string, string];
  private healthState: [string, string];

  constructor(
    name: string,
    state: string,
    healthState: string,
  ) {
    this.name = ['COMMON_NAME', name];
    this.state = ['STORE_PRESENT', state];
    this.healthState = ['NET_HEALTH_STATUS', healthState];
  }
}
