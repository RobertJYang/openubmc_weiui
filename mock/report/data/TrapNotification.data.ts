//  Copyright (c) 2024 Huawei Technologies Co., Ltd.
//  openUBMC is licensed under Mulan PSL v2.
//  You can use this software according to the terms and conditions of the Mulan PSL v2.
//  You may obtain a copy of Mulan PSL v2 at:
//        #  http://license.coscl.org.cn/MulanPSL2
//  THIS SOFTWARE IS PROVIDED ON AN "AS IS" BASIS, WITHOUT WARRANTIES OF ANY KIND,
//  EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO NON-INFRINGEMENT,
//  MERCHANTABILITY OR FIT FOR A PARTICULAR PURPOSE.
//  See the Mulan PSL v2 for more details.
export default {
  AvailableUsers: ['Administrator', '10001', 'wuchanggui', '10002', '10006', 'chengxl'],
  SNMPv3User: '10002',
  Version: 'SNMPv3',
  AlarmSeverity: 'Normal',
  Enabled: true,
  TrapServerList: [
    {
      BobEnabled: false,
      IPAddress: '255.255.255.255',
      Port: 88,
      DisplayKeywords: true,
      Enabled: false,
      ID: 0,
      MessageDelimiter: ';',
      MessageContent: {
        TimeEnabled: true,
        SensorNameEnabled: false,
        SeverityEnabled: true,
        EventCodeEnabled: true,
        EventDescriptionEnabled: true
      }
    },
    {
      BobEnabled: false,
      IPAddress: '',
      Port: 162,
      DisplayKeywords: true,
      Enabled: false,
      ID: 1,
      MessageDelimiter: ';',
      MessageContent: {
        TimeEnabled: true,
        SensorNameEnabled: true,
        SeverityEnabled: true,
        EventCodeEnabled: true,
        EventDescriptionEnabled: true
      }
    },
    {
      BobEnabled: false,
      IPAddress: '',
      Port: 162,
      DisplayKeywords: true,
      Enabled: false,
      ID: 2,
      MessageDelimiter: ';',
      MessageContent: {
        TimeEnabled: true,
        SensorNameEnabled: true,
        SeverityEnabled: true,
        EventCodeEnabled: true,
        EventDescriptionEnabled: true
      }
    },
    {
      BobEnabled: false,
      IPAddress: '',
      Port: 162,
      DisplayKeywords: true,
      Enabled: false,
      ID: 3,
      MessageDelimiter: ';',
      MessageContent: {
        TimeEnabled: true,
        SensorNameEnabled: true,
        SeverityEnabled: true,
        EventCodeEnabled: true,
        EventDescriptionEnabled: true
      }
    }
  ],
  ServerIdentity: 'ProductAssetTag',
  Mode: 'EventCode'
};
