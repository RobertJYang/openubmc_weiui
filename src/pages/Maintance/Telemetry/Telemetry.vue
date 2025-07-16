<template>
  <div id="telemetry">
    <div class="syslog-info">
      <h3 class="top-title">{{ $t('TELEMETRY_OBSERVABILITY_SETTINGS') }}</h3>
      <el-form :model="formTelemetry" label-width="auto" label-position="left">
        <!-- 可观测使能 -->
        <el-form-item
          id="observabilityStateItem"
          :label="$t('TELEMETRY_OBSERVABILITY_ENABLED')"
          class="small-item"
        >
          <el-switch
            id="observabilityState"
            v-model="formTelemetry.state"
            :disabled="isSystemLock || !hasUserConfigPrivil"
            @change="stateChange"
          ></el-switch>
        </el-form-item>
        <!-- TLS -->
        <el-form-item
          id="authModeItem"
          :label="$t('TELEMETRY_TLS_MODE')"
          class="small-item"
        >
          <el-radio-group
            v-model="formTelemetry.authMode.value"
            :disabled="isSystemLock || !hasUserConfigPrivil"
            @change="authModeChange"
          >
            <el-radio
              v-for="item in formTelemetry.authMode.list"
              :id="'observability' + item.id"
              :key="item.id"
              :label="item.id"
            >
              {{ $t(item.key) }}
            </el-radio>
          </el-radio-group>
        </el-form-item>
        <!-- 服务器根证书 -->
        <el-form-item
          id="observabilityCerItem"
          class="cer-item"
          :label="$t('TELEMETRY_RECEIVER_ROOT_CERTIFICATE')"
        >
          <CertificateRedirect
            ref="redirectComp"
            :need-save="!syslogBtn && !isSystemLock"
            message="CERTIFICATE_TO_CA"
            @callback="saveBtn(1)"
            @redirect="redirect()"
          />
        </el-form-item>
        <!-- 本地证书 -->
        <el-form-item
          v-if="formTelemetry.authMode.value === 'mTLS'"
          id="localCer"
          class="cer-item"
          :label="$t('ALARM_REPORT_SYSLOG_SERVICE_LOCAL_AUTH')"
        >
          <CertificateRedirect
            ref="redirectSslComp"
            :need-save="!syslogBtn && !isSystemLock"
            message="CERTIFICATE_TO_SSL"
            @callback="saveBtn(2)"
            @redirect="redirectSsl()"
          />
        </el-form-item>
        <el-form-item
          id="identifier"
          class="id-item"
          :label="$t('TELEMETRY_SERVER_IDENTITY')"
        >
          <el-select
            v-model="formTelemetry.serverIdentity.value"
            v-addId.select="'serverIdentity'"
            :disabled="isSystemLock || !hasUserConfigPrivil"
            :teleported="false"
            :suffix-icon="PullDownTriangle"
            @change="changeBtnStatus"
          >
            <el-option
              v-for="item in formTelemetry.serverIdentity.options"
              :key="item.id"
              :label="item.key"
              :value="item.id"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item class="syslog-btns" :label="' '">
          <el-button
            id="observabilitySaveBtn"
            :disabled="syslogBtn || isSystemLock"
            type="primary"
            @click="saveBtn(0)"
          >
            {{ $t('COMMON_SAVE') }}
          </el-button>
          <el-button v-show="!syslogBtn" id="observabilityCancelBtn" @click="syslogCancelFun">
            {{ $t('COMMON_CANCEL') }}
          </el-button>
        </el-form-item>
      </el-form>
    </div>
    <div id="observabilityTableBox" class="syslog-syntax">
      <h3 id="observabilityTableTitle" class="table-title">{{ $t('TELEMETRY_RECEIVER_INFORMATION') }}</h3>
      <TelemetryTable
        :data="srcData.data"
        :is-system-lock="isSystemLock"
        :has-permission="hasUserConfigPrivil"
        :enabled="formTelemetry.state"
        @operate-change="tableChange"
      ></TelemetryTable>
    </div>
  </div>
  <Dialog ref="commonDialogRef" :config="commonDialogConfig" @close="commonDialogClose" />
</template>

<script lang="ts" setup>
import { getErrorTranslate, traduction } from '@/utils/language';
import { computed, onMounted, reactive, ref } from 'vue';
import { 
  telemetrySave, 
  getTelemetryInfo, 
  telemetrySendTest 
} from '@/pages/Maintance/Telemetry/telemetry.service'
import TelemetryTable from './component/TelemetryTable.vue';
import GlobalStoreService from '@/services/gloabal-store-service';
import useStore from '@/stores';
import { loading, showFailedMessage, showSuccessMessage } from '@/utils/composition';
import { checkPrivil } from '@/apps/app-bmc/router/routes';
import { UserPrivil } from '@/model/base-enum';
import PullDownTriangle from '@/components/PullDownTriangle/PullDownTriangle.vue';
import { useRouter } from 'vue-router';
import CertificateRedirect from '@/pages/User/Certificate/CertificateRedirect.vue';

const redirectComp = ref();
const redirectSslComp = ref();
const $router = useRouter();
const store = useStore();
let isSystemLock = computed(() => {
  return store.state.glob.systemLocked;
});

const cerUploadRef = ref();
const hasUserConfigPrivil = checkPrivil(UserPrivil.diagnosis);
const globalStoreService = new GlobalStoreService();
const dialogRef = ref();
const commonDialogRef = ref();
const dialogVisible = ref(false);
const dialogConfig = reactive({
  title: traduction('COMMON_CER_UPLOAD'),
  id: 'uploadDialog',
});
const commonDialogConfig = reactive({
  id: 'observabilityTestModel',
  content: traduction('TELEMETRY_TEST_TIPS'),
  title: traduction('COMMON_CONFIRM'),
  cancelButton: {
    hide: true,
  },
});
const formTelemetry = reactive({
  state: false,
  authMode: {
    value: 'TLS',
    list: [
      {
        id: 'TLS',
        key: 'ALARM_REPORT_SYSLOG_AUTHOR_SINGLE',
      },
      {
        id: 'mTLS',
        key: 'ALARM_REPORT_SYSLOG_AUTHOR_DOUBLE',
      },
    ],
  },
  serverIdentity: {
    value: 'BoardSN',
    options: [
      {
        id: 'BoardSN',
        key: traduction('ALARM_REPORT_EMAIL_SUBJECT_1'),
      },
      {
        id: 'ProductAssetTag',
        key: traduction('ALARM_REPORT_EMAIL_SUBJECT_2'),
      },
      {
        id: 'HostName',
        key: traduction('ALARM_REPORT_EMAIL_SUBJECT_3'),
      },
    ],
  },
});
let response: syslogType;
function stateChange(val: boolean) {
  changeBtnStatus();
}
// 认证方式change事件
function authModeChange(val: string) {
  changeBtnStatus();
}
function changeBtnStatus() {
  const isEqual =
    formTelemetry.state === defaultData.ServiceEnabled &&
    formTelemetry.authMode.value === defaultData.TLSMode &&
    formTelemetry.serverIdentity.value === defaultData.ServerIdentity;
  if (isEqual) {
    syslogBtn.value = true;
  } else {
    syslogBtn.value = false;
  }
}
// 保存上面的数据
function saveBtn(redirectType: number) {
  const saveParam = {};
  if (formTelemetry.state !== defaultData.ServiceEnabled) {
    saveParam['ServiceEnabled'] = formTelemetry.state;
  }
  if (formTelemetry.authMode.value !== defaultData.TLSMode) {
    saveParam['TLSMode'] = formTelemetry.authMode.value;
  }
  if (formTelemetry.serverIdentity.value !== defaultData.ServerIdentity) {
    saveParam['ServerIdentity'] = formTelemetry.serverIdentity.value;
  }
  // 不为空
  if (JSON.stringify(saveParam) === '{}') {
    getInfo();
    return;
  }
  telemetrySave(saveParam).then(
    res => {
      showSuccessMessage();
      getInfo();
      syslogBtn.value = true;
      callbackSuccess(redirectType);
    },
    error => {
      showFailedMessage();
      syslogBtn.value = false;
      callbackFail(redirectType);
    },
  );
}

let defaultData: any;
const showRoot = ref(false);
const showClient = ref(false);
const syslogCancel = ref(false);
const syslogBtn = ref(true);
const srcData = reactive({
  data: <any[]>[],
});
interface syslogServerList {
  Id: string;
  Address: string;
  Enabled: boolean;
  Port: number;
}

interface syslogType {
  TLSMode: string;
  ServiceEnabled: boolean;
  Receivers: any[];
  ServerIdentity: string;
}

function setTableData(response: syslogType) {
  const data: any[] = [];

  response.Receivers.forEach((item: syslogServerList, idx: any) => {
    const obj = {};
    obj['num'] = Number(item.Id) + 1;
    obj['serviceAddr'] = item.Address;
    obj['enabled'] = item.Enabled;
    obj['port'] = item.Port === 0 ? null : item.Port;
    obj['isEdit'] = false;
    obj['validationAddr'] = {
      tip: traduction('COMMON_IPV4_IPV6_DOMIN'),
      tipPosition: 'right',
      errorMessage: {
        pattern: traduction('COMMON_FORMAT_ERROR'),
      },
    };
    obj['validationPort'] = {
      tip: traduction('VALIDTOR_RANGE'),
      tipPosition: 'right',
      errorMessage: {
        number: traduction('ALARM_REPORT_RANGESIZE'),
        digits: traduction('ALARM_REPORT_RANGESIZE'),
        rangeValue: traduction('ALARM_REPORT_RANGESIZE'),
      },
    };
    if (obj['port'] && obj['serviceAddr']) {
      obj['canSave'] = true;
    } else {
      obj['canSave'] = false;
    }
    data.push(obj);
  });
  srcData.data = data;
}
function getInfo() {
  globalStoreService.setValue('isLoading', true);
  getTelemetryInfo()
    .then((res: any) => {
      defaultData = res['data'];
      response = res['data'] as syslogType;
      init(response);
      // 有表格数据
      if (
        response.Receivers &&
        response.Receivers.length > 0
      ) {
        setTableData(response);
      }
      syslogBtn.value = true;
      globalStoreService.setValue('isLoading', false);
    })
    .catch(() => {
      globalStoreService.setValue('isLoading', false);
    });
}
function init(response: syslogType) {
  formTelemetry.state = response.ServiceEnabled;
  formTelemetry.authMode.value = response.TLSMode;
  formTelemetry.serverIdentity.value = response.ServerIdentity;
}
function syslogCancelFun() {
  init(response);
  syslogBtn.value = true;
}

const tempTableData: any[] = [];
// 表格操作
function tableChange(event: any) {
  loading(true);
  switch (event.key) {
    case 'save':
      event.value.isEdit = false;
      save(event.value);
      break;
    case 'cancel':
      cancel(event.value);
      event.value.isEdit = false;
      break;
    case 'edit':
      tempTableData[event.value.num - 1] = {
        num: event.value.num,
        serviceAddr: event.value.serviceAddr,
        enabled: event.value.enabled,
        port: event.value.port,
      };
      event.value.isEdit = true;
      loading(false);
      break;
    case 'test':
      // 若参数未保存，弹框提示。
      if (!syslogBtn.value) {
        loading(false);
        commonDialogRef.value.show();
      } else {
        test(event.value);
      }
      break;
    default:
      return;
  }
}
interface saveType {
  num: number;
  statusValue: any;
  serviceAddr: any;
  enabled: boolean;
  port: string | number | null;
}

// 保存
function save(data: saveType) {
  const params = {
    Receivers: [
      {
        Id: data.num - 1,
        Address: data.serviceAddr,
        Enabled: data.enabled,
        Port: parseInt(data.port as string, 10),
      },
    ],
  };
  telemetrySave(params)
    .then((res: any) => {
      const response = res['data'] as any;
      let syslogServerList = response?.Receivers;
      if (response.error) {
        showFailedMessage();
        syslogServerList = response['data']?.Receivers;
      } else {
        showSuccessMessage();
      }
      const memberId = data.num - 1;
      if (syslogServerList && syslogServerList.length > 0) {
        syslogServerList.forEach(
          (item: { Id: any; Enabled: any; Address: any; Port: number; }) => {
            if (Number(item.Id) === Number(memberId)) {
              data.serviceAddr = item.Address;
              data.enabled = item.Enabled;
              data.port = item.Port === 0 ? null : item.Port;
            }
          },
        );
      }
      loading(false);
    })
    .catch(error => {
      loading(false);
      showFailedMessage();
    });
}
// 取消
function cancel(data: {
  port: any;
  num: number;
  serviceAddr: any;
  enabled: boolean;
}) {
  data.serviceAddr = tempTableData[data.num - 1].serviceAddr;
  data.port = tempTableData[data.num - 1].port;
  data.enabled = tempTableData[data.num - 1].enabled;
  tempTableData[data.num - 1] = null;
  loading(false);
}
// 测试
function test(data: { num: number }) {
  const params = {
    ReceiverId: Number(data.num - 1),
  };
  telemetrySendTest(params)
    .then(res => {
      loading(false);
      showSuccessMessage(traduction('ALARM_REPORT_TEST_MESSAGE'));
    })
    .catch(error => {
      loading(false);
      const code = error?.data?.error[0]?.code;
      if (code) {
        showFailedMessage(getErrorTranslate(code));
        return;
      }
      showFailedMessage();
    });
}

function commonDialogClose(reason: boolean) {
  commonDialogRef.value.hide();
}

function redirect(): void {
  $router.push('/navigate/user/certificate/ca-certificate-list');
}

function callbackSuccess(redirectType: number): void {
  if (redirectType === 1) {
    redirectComp.value.hide();
    $router.push('/navigate/user/certificate/ca-certificate-list');
  } else if (redirectType === 2) {
    redirectSslComp.value.hide();
    $router.push('/navigate/user/certificate/ssl-certificate');
  }
}

function redirectSsl(): void {
  $router.push('/navigate/user/certificate/ssl-certificate');
}

function callbackFail(redirectType: number): void {
  if (redirectType === 1) {
    redirectComp.value.hide();
  } else if (redirectType === 2) {
    redirectSslComp.value.hide();
  }
}

onMounted(() => {
  getInfo();
});
</script>

<style lang="scss" scoped>
#syslog {
  margin-right: 24px;
  height: calc(100% - 104px);
}
#syslogCerItem {
  height: 16px;
  :deep(.el-form-item__label-wrap) {
    .el-form-item__label {
      padding-top: 0px;
    }
  }
}
#localCer {
  height: 16px;
  :deep(.el-form-item__label-wrap) {
    .el-form-item__label {
      padding-top: 0px;
    }
  }
}
.top-title {
  font-size: 16px;
  color: var(--o-text-color-primary);
  line-height: 24px;
  margin-bottom: 16px;
}
.syslog-info {
  background-color: var(--o-bg-color-base);
  border-radius: 4px;
  padding: 24px;
  margin-bottom: 16px;
  .el-select {
    width: 320px;
  }
}
.syslog-syntax {
  background-color: var(--o-bg-color-base);
  border-radius: 4px;
  padding: 24px;
}
#syslogAlert {
  font-size: 12px;
  color: var(--o-color-major);
  letter-spacing: 0;
  line-height: 16px;
  margin-left: 8px;
}
.cer-item {
  :deep(.el-form-item__content) {
    display: flex;
    justify-content: space-between;
  }
  .cer-box {
    width: calc((100% - 16px) / 2);
    display: flex;
    flex-direction: column;
    &.full-width {
      width: 100%;
    }
  }
  .local-cer {
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    min-height: 100%;
  }
  .upload-dialog-label {
    font-size: 12px;
    color: var(--o-text-color-secondary);
    letter-spacing: 0;
    line-height: 32px;
    margin-right: 24px;
  }
}
.cer-file-upload {
  .el-form-item__content {
    position: relative;
    #uploadx {
      position: absolute;
      right: 24px;
      top: -4px;
    }
  }
}
.table-title {
  font-size: 16px;
  color: var(--o-text-color-primary);
  line-height: 24px;
  margin-bottom: 16px;
}
.syslog-btns {
  margin-bottom: 0;
}
:deep(.small-item) {
  height: 16px;
  .el-form-item__label {
    padding-top: 0;
    padding-bottom: 0;
  }
  .el-form-item__content {
    line-height: 16px;
  }
  .el-radio {
    height: 16px;
  }
  .el-radio__label {
    color: var(--o-text-color-secondary);
  }
}
</style>
