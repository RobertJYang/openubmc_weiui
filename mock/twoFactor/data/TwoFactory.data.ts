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
  "RootCertificateMembers": [
    {
      "CrlState": false,
      "IssueBy": "CN=LdapChainCa2, OU=IT, O=Huawei, L=ShenZhen, S=GuangDong, C=CN",
      "CrlValidFrom": "",
      "ValidFrom": "Dec 05 2019 UTC",
      "ValidTo": "May 05 2026 UTC",
      "CrlValidTo": "", "ID": 1,
      "IssueTo": "CN=LdapChainCa3, OU=IT, O=Huawei, L=ShenZhen, S=GuangDong, C=CN", "SerialNumber": "20 20 01 03"
    }
  ],
  "RootCertificateCount": 1,
  "ClientCertificateMembers": [
    {
      "RevokedState": false,
      "UserID": 2,
      "RevokedDate": null,
      "RootCertUploadedState": false,
      "RoleID": "Administrator",
      "FingerPrint": "",
      "UserName": "Administrator",
      "SerialNumber": ""
    },
    {
      "RevokedState": false,
      "UserID": 3,
      "RevokedDate": null,
      "RootCertUploadedState": false,
      "RoleID": "Administrator",
      "FingerPrint": "",
      "UserName": "10001",
      "SerialNumber": ""
    },
    {
      "RevokedState": false,
      "UserID": 4,
      "RevokedDate": null,
      "RootCertUploadedState": false,
      "RoleID": "Common User",
      "FingerPrint": "",
      "UserName": "zys001",
      "SerialNumber": ""
    },
    {
      "RevokedState": false,
      "UserID": 5,
      "RevokedDate": null,
      "RootCertUploadedState": false,
      "RoleID": "Common User",
      "FingerPrint": "",
      "UserName": "zys002",
      "SerialNumber": ""
    },
    {
      "RevokedState": false,
      "UserID": 6,
      "RevokedDate": null,
      "RootCertUploadedState": false,
      "RoleID": "Custom Role 1",
      "FingerPrint": "",
      "UserName": "wuchanggui",
      "SerialNumber": ""
    },
    {
      "RevokedState": false,
      "UserID": 7,
      "RevokedDate": null,
      "RootCertUploadedState": false,
      "RoleID": "Administrator",
      "FingerPrint": "",
      "UserName": "10002",
      "SerialNumber": ""
    },
    {
      "RevokedState": false,
      "UserID": 8,
      "RevokedDate": null,
      "RootCertUploadedState": false,
      "RoleID": "Custom Role 1",
      "FingerPrint": "",
      "UserName": "12",
      "SerialNumber": ""
    },
    {
      "RevokedState": false,
      "UserID": 9,
      "RevokedDate": null,
      "RootCertUploadedState": false,
      "RoleID": "Custom Role 1",
      "FingerPrint": "",
      "UserName": "wxy12",
      "SerialNumber": ""
    }
  ],
  "TwoFactorAuthenticationEnabled": false,
  "OCSPEnabled": false,
  "CRLEnabled": false,
  "ClientCertificateCount": 8
}