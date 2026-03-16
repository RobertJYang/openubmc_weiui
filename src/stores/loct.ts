//  Copyright (c) 2024 Huawei Technologies Co., Ltd.
//  openUBMC is licensed under Mulan PSL v2.
//  You can use this software according to the terms and conditions of the Mulan PSL v2.
//  You may obtain a copy of Mulan PSL v2 at:
//        #  http://license.coscl.org.cn/MulanPSL2
//  THIS SOFTWARE IS PROVIDED ON AN "AS IS" BASIS, WITHOUT WARRANTIES OF ANY KIND,
//  EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO NON-INFRINGEMENT,
//  MERCHANTABILITY OR FIT FOR A PARTICULAR PURPOSE.
//  See the Mulan PSL v2 for more details.
import { MaxLength } from '@/model/base-enum';
import { defineStore } from 'pinia';

const DEFAULT_USER_INFO = {
  uid: 0,
  un: '',
  uip: '',
  utime: '',
  ur: [],
  to: '',
  rn: '',
  lip: '',
  ltime: '',
  isValidVideoUser: null,
  sn: '',
  locale: '',
  pName: '',
  vid: '',
  smsName: '',
  pSN: '',
  armspt: null,
  fanspt: null,
  fdmspt: null,
  ibmaspt: null,
  ibmarun: null,
  tcespt: null,
  kvmspt: null,
  cpuspt: null,
  licensespt: null,
  powprespt: null,
  usbspt: null,
  spspt: null,
  partityspt: null,
  nopwd: null,
  platform: null,
  tpcmspt: null,
  sbootspt: null,
  obsspt: null,
  privil: [],
  twofac: null,
  isLogin: null,
  isExited: null,
  customizedId: null,
  multihost: null,
  computeDomain: null,
  sensorLocation: null,
  loginType: 0,
  navStyle: '',
  customeCertFlag: true,
  pml: MaxLength.min,
  unitspt: null,
  powerState: 'Off',
  multiPowerState: [],
  assetChange: null,
  powerSupplySupported: null,
  powerConverterSupported: null,
  powerSourceSwitchSupported: null,
  dynamicEnergySavingSupported: null,
  syslog: {
    ProtocolSupported: {
      TLS: true,
      TCP: true,
      UDP: true,
      RELP: false,
    },
    LogTypeSupported: {
      IntrusionDetectionLog: false,
      OperationLog: true,
      SecurityLog: true,
      EventLog: true,
      DiagnosticLog: false,
      BmcComLog: true,
      SysComLog: true,
      ChipLog: true,
    },
  },
  customerType: '',
  systemIds: null, // 空值表示数据未请求，请求返回的数据格式为单主机: [1], 双主机: [1,2]
  biosSupported: null,
  processorSupported: { CPU: null, NPU: null },
  memorySupported: null,
  storageSupported: null,
  networkAdapterSupported: null,
  snmpTrapSupported: null,
  fruListSupported: null,
  pcieInterfaceSupported: null,
  powerWaveRecordSupported: { System: null, CPU: null, Memory: null, Fan: null },
  smartCoolingSupported: null,
  serialPortDataSupported: null,
  nmiSupported: null,
  snmpTrapBobSupported: null,
  globalDomainPowerState: 'Off',
  powerCtrlCapabilities: {
    ForceRestart: true,
    ForceOff: true,
    PowerCycle: true,
    ForcePowerCycle: true,
    GlobalPowerOff: true,
    GlobalRestart: true,
    GlobalPowerCycle: true,
  },
  superPodSupported: null,
  allowHttpDelete: true,
};

function createStore() {
  const loct = localStorage.getItem('loct');
  const loctJson = loct ? JSON.parse(loct) : null;
  return Object.assign({}, DEFAULT_USER_INFO, loctJson);
}

const useLoctStore = defineStore('loct', {
  state: () => {
    return {
      ...createStore(),
    };
  },
  getters: {},
  actions: {
    setLoctState(payload: { type: string; value: any }) {
      this[payload.type] = payload.value;
    },
    resetLoctState(): void {
      const excludeKeys = ['locale', 'navStyle'];
      (Object.keys(DEFAULT_USER_INFO) as Array<keyof typeof DEFAULT_USER_INFO>).forEach(key => {
        if (!excludeKeys.includes(key as string)) {
          this[key] = DEFAULT_USER_INFO[key];
        }
      });
    },
  },
});

export default useLoctStore;

