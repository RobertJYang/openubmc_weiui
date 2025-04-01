//  Copyright (c) 2024 Huawei Technologies Co., Ltd.
//  openUBMC is licensed under Mulan PSL v2.
//  You can use this software according to the terms and conditions of the Mulan PSL v2.
//  You may obtain a copy of Mulan PSL v2 at:
//        #  http://license.coscl.org.cn/MulanPSL2
//  THIS SOFTWARE IS PROVIDED ON AN "AS IS" BASIS, WITHOUT WARRANTIES OF ANY KIND,
//  EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO NON-INFRINGEMENT,
//  MERCHANTABILITY OR FIT FOR A PARTICULAR PURPOSE.
//  See the Mulan PSL v2 for more details.
export const summaryData = {
  'Processor': {
    'MaxNum': 2,
    'CurrentNum': 2,
    'UseagePercent': 0,
    'ThresholdPercent': 100
  },
  'Memory': {
    'MaxNum': 32,
    'CurrentNum': 0,
    'CapacityGiB': 0,
    'UseagePercent': 0,
    'ThresholdPercent': 100
  },
  'Storage': {
    'RaidControllerNum': 0,
    'LogicalDriveNum': 0,
    'PhysicalDriveNum': 0
  },
  'Power': {
    'MaxNum': 0,
    'CurrentNum': 1,
    'PowerCapacityWatts': 900,
    'PowerConsumedWatts': 176,
    'UpperPowerThresholdWatts': 900
  },
  'Fan': {
    'MaxNum': 0,
    'CurrentNum': 0
  },
  'Thermal': {
    'InletTempMajorAlarmThreshold': 48,
    'InletTempMinorAlarmThreshold': 46,
    'InletTemperature': 25
  },
  'Netadapter': {
    'CurrentNum': 1,
    'MaxNum': 1
  }
};
