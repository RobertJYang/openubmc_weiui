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
  "RootCertificate": {
    "SerialNumber": "0a ed ef e3",
    "Subject": "CN=syslogca, OU=IT, O=Huawei, L=ShenZhen, S=GuangDong, C=CN",
    "Issuer": "CN=syslogca, OU=IT, O=Huawei, L=ShenZhen, S=GuangDong, C=CN",
    "ValidNotBefore": "Nov 30 2019 UTC",
    "ValidNotAfter": "Nov 30 2029 UTC",
    "CrlValidTo": "Jan 01 2020 UTC",
    "CrlValidFrom": "Dec 02 2019 UTC",
    "CrlVerificationEnabled": true
  },
  "ClientCertificate": {
    "SerialNumber": "0a ed ef e3",
    "Subject": "CN=syslogca, OU=IT, O=Huawei, L=ShenZhen, S=GuangDong, C=CN",
    "Issuer": "CN=syslogca, OU=IT, O=Huawei, L=ShenZhen, S=GuangDong, C=CN",
    "ValidNotBefore": "Nov 30 2019 UTC",
    "ValidNotAfter": "Nov 30 2029 UTC",
    "CrlValidTo": "Jan 01 2020 UTC",
    "CrlValidFrom": "Dec 02 2019 UTC",
    "CrlVerificationEnabled": true
  },
  "ServerIdentity": "BoardSN",
  "SyslogServerList": [
    {
      "ID": 0,
      "IP": "",
      "LogType": [
        "OperationLog",
        "SecurityLog",
        "EventLog"
      ],
      "Enabled": false,
      "Port": 66
    },
    {
      "ID": 1,
      "IP": "",
      "LogType": [
        "OperationLog",
        "SecurityLog",
        "EventLog"
      ],
      "Enabled": true,
      "Port": 67
    },
    {
      "ID": 2,
      "IP": "",
      "LogType": [
        "OperationLog",
        "SecurityLog",
        "EventLog"
      ],
      "Enabled": false,
      "Port": 0
    },
    {
      "ID": 3,
      "IP": "",
      "LogType": [
        "OperationLog",
        "SecurityLog",
        "EventLog"
      ],
      "Enabled": false,
      "Port": 0
    }
  ],
  "TransmissionProtocol": "TLS",
  "AuthenticateMode": "OneWay",
  "MessageFormat": "Custom",
  "AlarmSeverity": "Normal",
  "EnableState": false
}