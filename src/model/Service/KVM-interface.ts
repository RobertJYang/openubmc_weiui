//  Copyright (c) 2024 Huawei Technologies Co., Ltd.
//  openUBMC is licensed under Mulan PSL v2.
//  You can use this software according to the terms and conditions of the Mulan PSL v2.
//  You may obtain a copy of Mulan PSL v2 at:
//        #  http://license.coscl.org.cn/MulanPSL2
//  THIS SOFTWARE IS PROVIDED ON AN "AS IS" BASIS, WITHOUT WARRANTIES OF ANY KIND,
//  EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO NON-INFRINGEMENT,
//  MERCHANTABILITY OR FIT FOR A PARTICULAR PURPOSE.
//  See the Mulan PSL v2 for more details.
export interface IKVMData {
  activatedSessionsType: number | null;
  systemId1:number;
  systemId2:number;
  enabled1: boolean;
  enabled2: boolean;
  hotEnabled: boolean;
  encryptionConfigurable: boolean;
  encryptionEnabled: boolean;
  localKvmEnabled: boolean;
  autoCloseLocalDisplay: boolean;
  maximumNumberOfSessions: number | null;
  numberOfActiveSessions: number | null;
  persistentUSBConnectionEnabled: boolean;
  port1: string | null;
  port2: string | null;
  sessionTimeoutMinutes: string | null;
  visibleJavaKvm: boolean;
  autoOSLockEnabled: boolean;
  autoOSLockKey: string[];
  autoOSLockType: string | null;
}
