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
  UpgradeResource: [
    { Version: '8.90', Id: 0, Name: 'BMC', Type: 'firmware' },
    { Version: '7.66', Id: 1, Name: 'BIOS', Type: 'firmware' },
    { Version: '2.09', Id: 2, Name: 'Mainboard CPLD', Type: 'firmware' },
    { Version: '1.11', Id: 3, Name: 'chassis Disk BP1(BC11THBF) CPLD', Type: 'firmware' }
  ],
  ActiveMode: 'Immediately',
  UpdatingFlag: false,
  FirmwareVersion: { AvailableBMCVersion: '', ActiveBMCVersion: '8.90', BackupBMCVersion: '6.40' },
  ActiveModeSupported: false
};
