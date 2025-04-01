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
  HTTP: { Port: 80, Enabled: true },
  HTTPS: { Port: 443, Enabled: true },
  NAT: { Port: 235, Enabled: true },
  IPMILANRMCP: { Port: 623, SparePort: 664, Enabled: false },
  Video: { Port: 21991, Enabled: false },
  SSH: { Port: 22, Enabled: true },
  IPMILANRMCPPlus: { Enabled: false },
  KVM: { Port: 2198, Enabled: true },
  VMM: { Port: 8208, Enabled: true },
  VNC: { Port: 5900, Enabled: true },
  SNMPAgent: { Port: 161, Enabled: true }
};
