//  Copyright (c) 2024 Huawei Technologies Co., Ltd.
//  openUBMC is licensed under Mulan PSL v2.
//  You can use this software according to the terms and conditions of the Mulan PSL v2.
//  You may obtain a copy of Mulan PSL v2 at:
//        #  http://license.coscl.org.cn/MulanPSL2
//  THIS SOFTWARE IS PROVIDED ON AN "AS IS" BASIS, WITHOUT WARRANTIES OF ANY KIND,
//  EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO NON-INFRINGEMENT,
//  MERCHANTABILITY OR FIT FOR A PARTICULAR PURPOSE.
//  See the Mulan PSL v2 for more details.
export const vncData = {
  PasswordComplexityCheckEnabled: true,
  Enabled: true,
  SSLEncryptionEnabled: true,
  PasswordValidityDays: 65535,
  MaximumNumberOfSessions: 5,
  NumberOfActiveSessions: 0,
  ActivatedSessionsType: null,
  KeyboardLayout: 'en',
  LoginRule: ['Rule1'],
  Port: 5900,
  LoginRuleInfo: [
    {
      ID: 'Rule1',
      Enabled: true,
      IP: '',
      EndTime: '2021-09-09 15:56',
      Mac: '',
      StartTime: '2021-09-06 15:46'
    },
    {
      ID: 'Rule2',
      Enabled: true,
      IP: '',
      Mac: ''
    },
    {
      ID: 'Rule3',
      Enabled: false,
      IP: '',
      Mac: ''
    }
  ],
  SessionTimeoutMinutes: 60
};
