//  Copyright (c) 2024 Huawei Technologies Co., Ltd.
//  openUBMC is licensed under Mulan PSL v2.
//  You can use this software according to the terms and conditions of the Mulan PSL v2.
//  You may obtain a copy of Mulan PSL v2 at:
//        #  http://license.coscl.org.cn/MulanPSL2
//  THIS SOFTWARE IS PROVIDED ON AN "AS IS" BASIS, WITHOUT WARRANTIES OF ANY KIND,
//  EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO NON-INFRINGEMENT,
//  MERCHANTABILITY OR FIT FOR A PARTICULAR PURPOSE.
//  See the Mulan PSL v2 for more details.
export const systemDiagnosticData = {
  VideoPlaybackConnNum: 0,
  ScreenshotCreateTime: {
    Time0: '2022-02-09 14:55:26',
    Time3: '',
    Time1: '2022-01-20 20:50:31',
    Time2: '2021-09-28 07:11:49'
  },
  PCIeInterfaceEnabled: true,
  BlackBoxEnabled: false,
  BlackBoxSize: 4194304,
  SerialPortDataSize: 2097152,
  SerialPortDataEnabled: true,
  VideoRecordingEnabled: true,
  ScreenshotEnabled: true,
  VideoRecordInfo: [
    {
      VideoSizeByte: 382261,
      CreateTime: '2021-08-05 17:28:38'
    },
    null,
    {
      VideoSizeByte: 1007807,
      CreateTime: '2022-02-09 14:55:48'
    }
  ]
};

export const processorData = {
  CPU: [
    {
      L2CacheKiB: 20480,
      OtherParameters:
        '64-bit Capable| Multi-Core| Hardware Thread| Execute Protection| Enhanced Virtualization| Power/Performance Control',
      L3CacheKiB: 28160,
      SerialNumber: '29F564E82497D080',
      EnabledSetting: true,
      DeviceLocator: 'CPU1',
      Identification: '54-06-05-00-FF-FB-EB-BF',
      Manufacturer: 'Intel(R) Corporation',
      FrequencyMHz: 2000,
      PartNumber: '41020623',
      Model: 'Intel(R) Xeon(R) Gold 6138T CPU @ 2.00GHz',
      TotalCores: 20,
      TotalThreads: 40,
      State: 'Present',
      L1CacheKiB: 1280
    },
    {
      L2CacheKiB: 20480,
      OtherParameters:
        '64-bit Capable| Multi-Core| Hardware Thread| Execute Protection| Enhanced Virtualization| Power/Performance Control',
      L3CacheKiB: 28160,
      SerialNumber: '29F529AD5C5BA684',
      EnabledSetting: true,
      DeviceLocator: 'CPU2',
      Identification: '54-06-05-00-FF-FB-EB-BF',
      Manufacturer: 'Intel(R) Corporation',
      FrequencyMHz: 2000,
      PartNumber: '41020623',
      Model: 'Intel(R) Xeon(R) Gold 6138T CPU @ 2.00GHz',
      TotalCores: 20,
      TotalThreads: 40,
      State: 'Present',
      L1CacheKiB: 1280
    }
  ]
};
