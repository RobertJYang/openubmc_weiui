//  Copyright (c) 2024 Huawei Technologies Co., Ltd.
//  openUBMC is licensed under Mulan PSL v2.
//  You can use this software according to the terms and conditions of the Mulan PSL v2.
//  You may obtain a copy of Mulan PSL v2 at:
//        #  http://license.coscl.org.cn/MulanPSL2
//  THIS SOFTWARE IS PROVIDED ON AN "AS IS" BASIS, WITHOUT WARRANTIES OF ANY KIND,
//  EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO NON-INFRINGEMENT,
//  MERCHANTABILITY OR FIT FOR A PARTICULAR PURPOSE.
//  See the Mulan PSL v2 for more details.

import $http from '@/utils/http-service';
import { traduction } from '@/utils/language';

export function getTPCMBasicInfo(): any {
  return $http.get(`/UI/Rest/AccessMgnt/TPCMBasicInfo`);
}

export function getTPCMDetailedInfo(): any {
  return $http.get(`/UI/Rest/AccessMgnt/TPCMDetailedInfo`);
}

export function getTpcmService(): any {
  return $http.get(`/UI/Rest/AccessMgnt/TpcmService`);
}

export function setTpcmService(param: any): any {
  return $http.patch(`/UI/Rest/AccessMgnt/TpcmService`, param);
}
export function updateService(param: any): any {
  return $http.patch(`/UI/Rest/AccessMgnt/TpcmService/SetStandardDigest`, param);
}
