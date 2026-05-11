<script setup lang="ts">
import { reactive, ref, onMounted, computed } from 'vue';
import { IconRemind, IconSUpload, IconLoad, IconSuccess } from '@computing/opendesign-icons';
import { traduction, getErrorTranslate } from '@/utils/language';
import { showElMessage, getMessageId } from '@/utils/utils';
import { setStoreData, getStoreData } from '@/utils/composition';
import { IResponse } from '@/model/base-interface';
import { queryProgress } from '@/services/config-update.service';
import ImportDialog from './ImportDialog.vue';
import SecondPassword from '@/components/SecondPassword/SecondPassword.vue';
import {
  getAlgorithmsEngine,
  importAlgorithmsEngineFile,
  resetToDefault,
} from '../../Info/service/system.service';
import NoDataAvailable from '@/components/NoDataAvailable/NoDataAvailable.vue';

const isNoPwd = getStoreData('loct', 'nopwd');
const currentLang: string = getStoreData('loct', 'locale');
const labelWidthConfig: any = {
  zh: { width: '100px' },
  en: { width: '200px' },
  ja: { width: '200px' },
  fr: { width: '200px' },
  ru: { width: '200px' },
};
let btnIdx = ref(0);
let algorithmsList: any = ref(null);

// MPC算法状态
const MPCCalcStatusMap: any = {
  Disabled: traduction('MCP_DISABLED_STATUS'),
  Initialized: traduction('MCP_INITILIZED_STATUS'),
  Training: traduction('MCP_TRAINING_STATUS'),
  Available: traduction('MCP_AVAILABLE_STATUS'),
  Unavailable: traduction('MCP_UNAVAILABLE_STATUS'),
};
// MPC算法配置状态
const MPCStatusMap: any = {
  Default: traduction('NOT_IMPORTED'), // 未导入
  Pending: traduction('IMPORTED_INACTIVE'), // 导入未生效
  Effective: traduction('IMPORTED_ACTIVE'), // 导入且生效
  Importing: traduction('COMMON_IMPORTING'), // 导入中
  Restoring: traduction('RESTORING'), // 恢复中
};

const modeStatus = ['Training', 'Available', 'Unavailable'];
const backStatus = ['Default', 'Pending', 'Effective'];
let operator = ref(''); // 区分导入和恢复中
let uploadFileData: any = ref({});
let fileItem: any = null;
let fileName = '';
const importCtrlRef: any = ref(null);
const secondRef = ref();
const resetsecondRef = ref();

// Dialog弹出框配置
const dialogConfig = reactive({
  title: traduction('COMMON_INFORMATION'),
  content: traduction('CONFIG_UPGRADE_CONFIRM_TIP'),
  id: 'importConfigModal',
  okButton: { label: traduction('COMMON_OK') },
  cancelButton: { label: traduction('COMMON_CANCEL') },
});

// 二次确认Dialog弹出框配置
const comfirmDialogConfig = reactive({
  title: traduction('COMMON_CONFIRM'),
  content: traduction('IMPORT_FILE_CONFIRM_TIP'),
  id: 'confirmConfigModal',
  okButton: { label: traduction('COMMON_OK') },
  cancelButton: { label: traduction('COMMON_CANCEL') },
});

const secondPwd = ref('');
const buttonList: any = ref([]);

// 导入进度条
const importDataProgress = reactive({
  show: false,
  value: 0,
  errorMsg: '',
});

const importDisabled = ref(false);
const defaultDisabled = ref(false);

// 计算属性，根据状态返回对应的type
const modeTagType = computed(() => {
  switch (buttonList.value[btnIdx.value]?.algorithmStatus) {
    case 'Training':
      return 'primary';
    case 'Available':
      return 'success';
    case 'Unavailable':
      return 'warning';
    default:
      return '';
  }
});

const tagType = computed(() => {
  switch (buttonList.value[btnIdx.value]?.status) {
    case 'Default':
      return 'info';
    case 'Pending':
      return 'warning';
    case 'Effective':
      return 'success';
    default:
      return '';
  }
});

function setActiveButton(clickedId: any) {
  // 将所有按钮的 active 设置为 false
  buttonList.value.forEach((item: any) => {
    item.active = false;
  });
  // 将点击的按钮设置为 active
  clickedId.active = true;
  btnIdx.value = clickedId.idx;
}

// 关闭导入Dialog
function closeDialog(data: any) {
  // 保存导入时的模型配置文件上传组件配置
  uploadFileData.value = data;
  fileName = data.fileName;
  fileItem = data.fileItem;
  // 点击确定
  if (data.reason) {
    importCtrlRef.value.hide();
    if (!isNoPwd) {
      secondRef.value.show();
    } else {
      importFile({ reason: true, password: '' });
    }
  } else {
    importCtrlRef.value.hide();
    getAlgorithmsEngineFun(); // 点击取消
  }
}

// 点击导入，显示导入弹框
function importConfigFile() {
  operator.value = 'import';
  importCtrlRef.value.show();
}

// 点击导入按钮的二次认证结果为true时执行导入操作
async function importFile(param: any) {
  secondPwd.value = param.password;
  if (param.reason) {
    if (!isNoPwd) {
      uploadFileData.value.uploadFileConfig.data.ReauthKey = window.btoa(param.password);
    }
    await fileItem.submit();
  } else {
    secondRef.value.hide();
    getAlgorithmsEngineFun();
  }
}

function startImportLogic() {
  importDisabled.value = true;
  defaultDisabled.value = true;
  secondRef.value.hide();
  const params = {
    ReauthKey: window.btoa(secondPwd.value),
    AlgorithmType: 'MPC',
    ConfigType: 'TrainSet',
    ConfigURI: `/tmp/web/${fileName}`,
  };
  buttonList.value[btnIdx.value].status = 'Importing';
  importAlgorithmsEngineFile(params)
    .then(res => {
      getImportTask(res.data.url);
    })
    .catch(error => {
      importDisabled.value = false;
      defaultDisabled.value = false;
      getAlgorithmsEngineFun();
      const errorId = getMessageId(error.data);
      if (errorId instanceof Array && errorId.length > 0) {
        const errorMsg = getErrorTranslate(errorId[0].code as string);
        if (errorId[0].code === 'ReauthFailed' || errorId[0].code === 'AuthorizationFailed') {
          secondRef.value.setErrorId(errorId[0].code);
        } else {
          showElMessage('error', errorMsg);
          secondRef.value.hide();
        }
      } else {
        showElMessage('error', traduction('COMMON_FAILED'));
      }
    });
}

// 查询导入进度
function getImportTask(url: string) {
  queryProgress(url)
    .then((rsp: IResponse) => {
      const d = rsp.data;
      const curPercent = d.prepare_progress;
      importDataProgress.show = true;
      if (curPercent === 100 && d.state === 'Completed') {
        importDataProgress.value = 100;
        importDisabled.value = false;
        defaultDisabled.value = false;
        getAlgorithmsEngineFun(); // 查询MPC算法/配置状态
        // 成功提示
        if (operator.value === 'import') {
          showElMessage('success', traduction('CONFIG_IMPORT_SUCCESS'));
        } else {
          showElMessage('success', traduction('COMMON_SUCCESS'));
        }
      } else if (d.state === 'Running' || d.state === 'Starting') {
        if (curPercent !== null) {
          importDataProgress.value = parseInt(curPercent);
        }
        setTimeout(() => getImportTask(url), 3000);
      } else {
        importDisabled.value = false;
        defaultDisabled.value = false;
        getAlgorithmsEngineFun(); // 查询MPC算法/配置状态
        const msg = d.message_args && d.message_args[0] ? ` ${d.message_args[0]}` : '';
        importDataProgress.show = false;
        if (operator.value === 'import') {
          importDataProgress.errorMsg = traduction('CONFIG_UPGRADE_IMPORT_FAIL') + msg;
          setStoreData('event', 'alertMessage', {
            type: 'error',
            message: traduction('SERVICE_WBS_IMPORT_FAILED'),
          });
        } else {
          setStoreData('event', 'alertMessage', {
            type: 'error',
            message: traduction('RESTORING_FAILED'),
          });
        }
      }
    })
    .catch((error: any) => {
      importDisabled.value = false;
      defaultDisabled.value = false;
      getAlgorithmsEngineFun(); // 查询MPC算法/配置状态
      const errorMessage =
        traduction(error?.data?.error?.[0]?.code + '.errorMessage') || traduction('COMMON_FAILED');
      showElMessage('error', errorMessage);
    });
}

// 恢复默认值
function resetDefalutValue() {
  operator.value = 'reset';
  if (!isNoPwd) {
    resetsecondRef.value.show();
  } else {
    resetDefalutFun({ reason: true, password: '' });
  }
}
function resetDefalutFun(param: any) {
  buttonList.value[btnIdx.value].status = 'Restoring';
  importDisabled.value = true;
  defaultDisabled.value = true;
  resetsecondRef.value.hide();
  if (param.reason) {
    const ReauthKey = window.btoa(param.password);
    const params = { ReauthKey: ReauthKey, AlgorithmType: 'MPC', ResetType: 'ResetAll' };
    resetToDefault(params)
      .then((res: any) => {
        importDisabled.value = false;
        defaultDisabled.value = false;
        getImportTask(res.data.url);
      })
      .catch((error: any) => {
        importDisabled.value = false;
        defaultDisabled.value = false;
        getAlgorithmsEngineFun();
        const errorMessage =
          traduction(error?.data?.error?.[0]?.code + '.errorMessage') ||
          traduction('COMMON_FAILED');
        showElMessage('error', errorMessage);
      });
  } else {
    importDisabled.value = false;
    defaultDisabled.value = false;
    getAlgorithmsEngineFun();
  }
}

// 适配不同语言的label-width
const currentLabelConfig = computed(() => {
  return labelWidthConfig[currentLang] || labelWidthConfig['zh'];
});
function getAlgorithmsEngineFun() {
  getAlgorithmsEngine().then((res: any) => {
    algorithmsList.value = res.AlgorithmsList;
    buttonList.value = res?.AlgorithmsList?.map((item: any, index: number) => ({
        idx: index,
        id: item.AlgorithmType,
        label: item.AlgorithmType,
        algorithmStatus: item.AlgorithmStatus,
        status: item.CustomConfigurations.TrainSet,
      })) || [];
    if (buttonList.value.length) {
      buttonList.value[0].active = true;
    }
  });
}
onMounted(() => {
  getAlgorithmsEngineFun();
});
</script>

<template>
  <div class="calc-model-mamage" :class="{ 'no-data': algorithmsList === null || !algorithmsList.length }">
    <div v-if="algorithmsList !== null && algorithmsList.length">
    <div>
      <div class="btn-group">
        <el-button-group>
          <el-button
            v-for="(btn, index) in buttonList"
            :key="index"
            class="btn"
            :type="btn.active ? 'primary' : 'default'"
            @click="setActiveButton(btn)"
          >
            {{ btn.label }}
          </el-button>
        </el-button-group>
      </div>
      <div class="bc-alert">
        <div class="bc-icon">
          <el-icon :size="16">
            <IconRemind />
          </el-icon>
        </div>
        <div class="bc-container">
          <div class="bc-title">
            {{ $t('CALC_MODEL_MANAGEMENT_TIP') }}
          </div>
        </div>
      </div>
    </div>
    <div class="configure">
      <el-form>
        <el-form-item :label="$t('MPC_CALC_STATUS')" :label-width="currentLabelConfig.width">
          <div class="mode-tag">
            <div v-if="!modeStatus.includes(buttonList[btnIdx]?.algorithmStatus)">
              <span
                v-if="buttonList[btnIdx]?.algorithmStatus === 'Disabled'"
                class="circle middle"
              ></span>
              <el-icon
                v-if="buttonList[btnIdx]?.algorithmStatus === 'Initialized'"
                class="mode-icon middle"
                :size="16"
              >
                <IconSuccess />
              </el-icon>
              <span class="middle">
                {{ MPCCalcStatusMap[buttonList[btnIdx]?.algorithmStatus] }}
              </span>
            </div>
            <el-tag v-else :type="modeTagType">
              {{ MPCCalcStatusMap[buttonList[btnIdx]?.algorithmStatus] }}
            </el-tag>
          </div>
        </el-form-item>
        <el-form-item :label="$t('MCP_CALC_CONFIGURE')" :label-width="currentLabelConfig.width">
          <div class="section up">
            <div class="left">
              <img class="file-img" src="@/assets/common/image/folder.svg" alt="" />
              <div class="name-size">
                <p class="name">{{ $t('MODEL_TRAINING_DATA') }}</p>
                <div class="content">
                  <div class="tags mr-8">
                    <p v-if="backStatus.includes(buttonList[btnIdx]?.status)" class="effect-time">
                      <el-tag :type="tagType">
                        {{ MPCStatusMap[buttonList[btnIdx]?.status] }}
                      </el-tag>
                      <span v-if="buttonList[btnIdx]?.status === 'Default'" class="default-value">
                        {{ $t('DEFAULT_VALUE') }}
                      </span>
                    </p>
                  </div>
                  <div
                    v-if="
                      buttonList[btnIdx]?.status === 'Importing' ||
                        buttonList[btnIdx]?.status === 'Restoring'
                    "
                    class="progress"
                  >
                    <el-tag class="import-tag" type="primary">
                      {{
                        buttonList[btnIdx]?.status === 'Importing'
                          ? $t('COMMON_IMPORTING')
                          : $t('RESTORING')
                      }}
                    </el-tag>
                    <el-progress :percentage="importDataProgress.value" />
                  </div>
                </div>
              </div>
            </div>
            <div class="right">
              <el-button
                :id="'Download'"
                class="ml-8"
                :disabled="importDisabled"
                @click="importConfigFile()"
              >
                <el-icon><IconSUpload /></el-icon>
                {{ $t('CONFIG_UPGRADE_IMPORT_SHORT') }}
              </el-button>
              <el-button
                :id="'Download'"
                class="ml-8"
                :disabled="defaultDisabled"
                @click="resetDefalutValue"
              >
                <el-icon><IconLoad /></el-icon>
                {{ $t('SERVICE_DEFAULT_VALUE') }}
              </el-button>
            </div>
          </div>
        </el-form-item>
      </el-form>
    </div>
    </div>
    <!-- 无数据 -->
    <NoDataAvailable v-else />
  </div>

  <ImportDialog
    ref="importCtrlRef"
    :config="dialogConfig"
    @close="closeDialog"
    @start-import="startImportLogic"
  ></ImportDialog>
  <SecondPassword ref="secondRef" :config="comfirmDialogConfig" @close="importFile" />
  <SecondPassword ref="resetsecondRef" @close="resetDefalutFun" />
</template>
<style>
.el-tag.custom-color-tag {
  background-color: #2a739d !important;
}
</style>
<style lang="scss" scoped>
.calc-model-mamage {
  &.no-data {
    display: flex;
    position: relative;
    justify-content: center;
    align-items: center;
    height: 200px;
  }
  .bc-alert {
    display: flex;
    background: var(--o-color-state-primary-secondary);
    padding: 8px 16px;
    border-radius: 2px;
    .bc-icon {
      height: 16px;
      margin-right: 8px;
    }
    .bc-title {
      font-weight: 600;
      font-size: 12px;
      color: var(--o-text-color-primary);
    }
  }
  .btn-group {
    margin-bottom: 8px;
    .btn {
      &:not(:last-child) {
        margin-right: 4px;
      }
    }
  }
  .configure {
    margin-top: 16px;
    :deep(.el-form) {
      .el-form-item {
        margin-bottom: 0;
      }
    }
    .mode-tag {
      display: flex;
      align-items: center;
      justify-content: center;
      .circle {
        display: inline-block;
        width: 14px;
        height: 14px;
        background: #8d98aa;
        border-radius: 50%;
        margin-right: 8px;
      }
      .mode-icon {
        height: 16px;
        margin-right: 8px;
      }
      .middle {
        vertical-align: middle;
      }
    }
    .section {
      width: 100%;
      padding: 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-radius: 4px;
      background-color: var(--o-bg-color-light);
      &.up {
        margin-top: 8px;
      }
      .left {
        display: flex;
        align-items: center;
        .file-img {
          margin-right: 16px;
        }
        .name-size {
          .name {
            font-size: 14px;
            line-height: 22px;
            margin-bottom: 8px;
            color: var(--o-text-color-primary);
          }
          .size {
            color: rgba(141, 152, 170, 1);
          }
          .content {
            display: flex;
            align-items: center;
            .tags {
              p {
                line-height: normal;
              }
              .default-value {
                font-size: 12px;
                color: #4e5865;
                line-height: 16px;
                margin-left: 8px;
              }
              .effect-time {
                display: flex;
                align-items: center;
              }
              .failed-tag {
                display: flex;
                font-size: 12px;
                color: #e32020;
                line-height: 16px;
              }
            }
            .progress {
              display: flex;
              align-items: center;
              .import-tag {
                margin-right: 8px;
              }
              :deep(.el-progress) {
                width: 262px;
                margin-right: 8px;
                border-radius: 3px;
              }
            }
          }
        }
      }
      .right {
        &.data {
          margin-right: 89px;
        }
        .ml-8 {
          margin-left: 8px;
        }
      }
      .el-icon {
        margin-right: 4px;
        font-size: 16px;
        cursor: pointer;
      }
    }
  }
}
</style>