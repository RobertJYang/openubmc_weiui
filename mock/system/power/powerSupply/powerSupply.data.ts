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
  DeepSleep: 'Off',
  ExpectedSupplyList: [
    {
      Mode: 'Active',
      Name: 'PSU1'
    },
    {
      Mode: 'Standby',
      Name: 'PSU2'
    }
  ],
  NormalAndRedundancy: 'Disabled',
  PowerConsumedWatts: null,
  PowerMode: 'Active/Standby',
  SupplyList: [
    {
      FirmwareVersion: 'DC:109 PFC:106',
      InputWatts: 102,
      LineInputVoltage: 224,
      Manufacturer: 'LITEON',
      Mode: 'Shared',
      Model: 'PS-2551-4H',
      Name: 'PSU1',
      OutputVoltage: 12,
      PartNumber: '199011VL',
      PowerCapacityWatts: 550,
      PowerSupplyChannel: 'MainCircuit',
      PowerSupplyType: 'AC',
      SerialNumber: '\u00142199011VLFCSJ703833',
      State: 'Enabled'
    },
    {
      FirmwareVersion: 'DC:109 PFC:106',
      InputWatts: 126,
      LineInputVoltage: 223,
      Manufacturer: 'LITEON',
      Mode: 'Shared',
      Model: 'PS-2551-4H',
      Name: 'PSU2',
      OutputVoltage: 12,
      PartNumber: '99011VLF',
      PowerCapacityWatts: 550,
      PowerSupplyChannel: 'MainCircuit',
      PowerSupplyType: 'AC',
      SerialNumber: '2199011VLFCSJ8012512',
      State: 'Enabled'
    }
  ]
};
