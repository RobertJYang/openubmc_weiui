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
  "RaidControllers": [
    {
      "VolumeSupported": true,
      "Name": "RAID Card1",
      "Volumes": [
        {
          "Name": "Logical Drive 0",
          "HotSpares": null,
          "Drives": [
            {
              "Name": "Disk1",
              "CryptoEraseSupported": false,
              "Drives_ID": "HDDPlaneDisk1"
            }
          ],
          "VolumeRaidLevel": "RAID0",
          "Spans": null,
          "Volumes_ID": "LogicalDrive0"
        },
        {
          "Name": "Logical Drive 1",
          "HotSpares": null,
          "Drives": [
            {
              "Name": "Disk2",
              "CryptoEraseSupported": false,
              "Drives_ID": "HDDPlaneDisk2"
            }
          ],
          "VolumeRaidLevel": "RAID0",
          "Spans": null,
          "Volumes_ID": "LogicalDrive1"
        }
      ],
      "Mode": "RAID",
      "RaidController_ID": "RAIDStorage0",
      "Drives": []
    }
  ]
}