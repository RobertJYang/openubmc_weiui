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
  KVMClientUrl: '"http:\/\/support.huawei.com\/onlinetoolsweb\/itexpress\/kvmclient\/"',
  ProductImage: 'img_01',
  DeviceInfo: {
    TEEOSVersion: 'NA',
    DefaultIPAddress: { Mode: 'Static', Address: '255.255.255.255' },
    FQDN: 'iBMC',
    ProductSN: '909018510HDJFHA',
    BMCVersion: '0.0.0',
    BIOSVersion: '1.86',
    GUID: '08101530-2021-88C6-EC11-B0069650F35D',
    MAC: '20:21:03:22:17:50',
    DomainName: '',
    DeviceIPv4: '255.255.255.255',
    ProductName: 'TaiShan 200 (Model 2280)',
    DeviceIPv6: null,
    ProductAlias: 'VD',
  },
  Summary: {
    Memory: {
      MaxNum: 32,
      CurrentNum: 23,
      UseagePercent: 1,
      ThresholdPercent: 100,
      CapacityGiB: 368,
    },
    Fan: { CurrentNum: 4, MaxNum: 4 },
    Storage: {
      RaidControllerNum: 1,
      LogicalDriveNum: 1,
      PhysicalDriveNum: 7,
      DiskUsagePercent: 1,
      DiskThresholdPercent: 100,
    },
    Netadapter: { CurrentNum: 2, MaxNum: 2 },
    Power: {
      PowerCapacityWatts: 4000,
      MaxNum: 2,
      CurrentNum: 2,
      PowerConsumedWatts: 342,
      UpperPowerThresholdWatts: 4000,
    },
    Processor: { ThresholdPercent: 100, MaxNum: 2, CurrentNum: 2, UseagePercent: 1 },
    Thermal: {
      InletTempMajorAlarmThreshold: 48,
      InletTempMinorAlarmThreshold: 46,
      InletTemperature: 30,
    },
  },
};
