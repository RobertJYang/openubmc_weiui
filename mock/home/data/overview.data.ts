//  Copyright (c) 2024 Huawei Technologies Co., Ltd.
//  openUBMC is licensed under Mulan PSL v2.
//  You can use this software according to the terms and conditions of the Mulan PSL v2.
//  You may obtain a copy of Mulan PSL v2 at:
//        #  http://license.coscl.org.cn/MulanPSL2
//  THIS SOFTWARE IS PROVIDED ON AN "AS IS" BASIS, WITHOUT WARRANTIES OF ANY KIND,
//  EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO NON-INFRINGEMENT,
//  MERCHANTABILITY OR FIT FOR A PARTICULAR PURPOSE.
//  See the Mulan PSL v2 for more details.
export const overViewData = {
  Summary: {
    Memory: { MaxNum: 48, CurrentNum: 2, UseagePercent: 0, ThresholdPercent: 100, CapacityGiB: 32 },
    Netadapter: { MaxNum: 3, CurrentNum: 3 },
    Fan: { MaxNum: 4, CurrentNum: 4 },
    Storage: {
      DiskThresholdPercent: 100,
      RaidControllerNum: 2,
      LogicalDriveNum: 0,
      PhysicalDriveNum: 0,
      DiskUsagePercent: null
    },
    Processor: { MaxNum: 4, CurrentNum: 2, UseagePercent: 3, ThresholdPercent: 20 },
    Thermal: {
      InletTempMinorAlarmThreshold: 46,
      InletTemperature: 29,
      InletTempMajorAlarmThreshold: 48
    },
    Power: {
      MaxNum: 2,
      CurrentNum: 1,
      PowerConsumedWatts: 272,
      UpperPowerThresholdWatts: 1500,
      PowerCapacityWatts: 1500
    }
  },
  KVMClientUrl: 'http://support.huawei.com/onlinetoolsweb/itexpress/kvmclient/',
  ProductImage: 'img_01',
  DeviceInfo: {
    DomainName: '',
    ProductAlias: '',
    TEEOSVersion: 'NA',
    ProductName: '2488H V5',
    ProductSN: '170-47-103-118-SYSTEM_SN',
    BMCVersion: '8.90',
    BIOSVersion: '7.00',
    GUID: 'AC210376-0018-A932-B211-D21DE8349946',
    FQDN: 'iBMC',
    DefaultIPAddress: { Mode: 'Static', Address: '192.168.2.100' },
    DeviceIPv6: null,
    MAC: '00:18:ac:21:03:76',
    DeviceIPv4: '71.48.169.118'
  }
};
