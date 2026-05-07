<script lang="ts" setup>
import { computed, reactive, ref } from 'vue';
import useStore from '@/stores';
import { IconRemind } from '@computing/opendesign-icons';
import { UploadFile } from 'element-plus/es/components/upload/src/upload';
import { traduction } from '@/utils/language';
import { getBytes, escapeHeader } from '@/utils/utils';
import { getStoreData } from '@/utils/composition';
import { IUploadConfig } from '@/model/base-interface';
import { UI_REST_FIRMWAREINVENTORY } from '@/api/api';
import { SecondAuthorityFail } from '@/model/base-enum';
import FileUpload from '@/components/FileUpload/FileUpload.vue';

defineExpose({
  show() {
    initModal();
    show.value = true;
  },
  hide() {
    show.value = false;
  },
});
const importFileCtrlRef = ref();
const store = useStore();
const isSystemLocked = computed(() => {
  return getStoreData('glob', 'systemLocked');
});

const emit = defineEmits(['close', 'start-import']);
const show = ref(false);
const currentPassword = ref('');
const errorMsg = ref('');
let fileItem: any = null;
let fileName = '';
let fileMsg: any = ref({}); // 需要改成对象形式, 才能在父组件修改
const disabled = ref(true);

// 模型配置文件上传组件配置
const uploadFileConfig: any = reactive({
  width: 320,
  action: UI_REST_FIRMWAREINVENTORY,
  headers: {
    'X-CSRF-Token': escapeHeader(store.state.loct.to),
  },
  method: 'POST',
  name: 'imgfile',
  data: { Type: 'URI' } as any,
  isAutoUpload: false,
  accept: '.zip',
  disabled: isSystemLocked.value,
  onAddItem: (file: UploadFile, list: UploadFile[], msg?: any, upload?: any): boolean => {
    const subfix = file.name.split('.').reverse()[0];
    const size = file.size as any;
    fileItem = upload;
    fileName = file.name;
    fileMsg.value = { msg: msg };
    // 文件格式错误
    if (uploadFileConfig.accept.indexOf(subfix) < 0) {
      msg.value = traduction('CONFIG_UPGRADE_FILETYPE_ERROR', { type: '.zip' });
      return false;
    }
    // 文件大小超出限制
    if (90 * 1024 * 1024 < size) {
      msg.value = traduction('CONFIG_UPGRADE_FILESIZE_90M');
      return false;
    }
    // 文件名超出限制长度（linux限制长度为255-/temp/web/的固定长度，前端限制为246）
    if (getBytes(file.name) > 246) {
      msg.value = traduction('CONFIG_UPGRADE_FILE_NAME');
      return false;
    }
    disabled.value = false;
    return true;
  },
  onError: (error: any, file: UploadFile, list: UploadFile[]): void => {
    const errorCode = JSON.parse(error.message).error[0].code;
    if (
      errorCode === SecondAuthorityFail.REAUTHFAILED ||
      errorCode === SecondAuthorityFail.AUTHORIZATIONFAILED
    ) {
      file.status = 'ready';
      list.push(file);
    } else {
      // 文件上传失败报错
      store.state.event.setEventState({
        type: 'alertMessage',
        value: { type: 'error', message: traduction('SERVICE_WBS_IMPORT_FAILED') },
      });
    }
  },
  onSuccess: (response: any, file: UploadFile, list: UploadFile[]): void => {
    fileItem.clearFiles();
    fileItem.handleStart(list[0].raw);
    disabled.value = true;
    emit('start-import');
  },
} as IUploadConfig);

// 每次打开时，重置数据
function initModal() {
  currentPassword.value = '';
  disabled.value = true;
  if (importFileCtrlRef.value) {
    importFileCtrlRef.value.clear();
    importFileCtrlRef.value.clearError();
  }
}

// 点击确定或取消按钮时，对外发送close事件
function sendCloseReason(reason: boolean) {
  // 清空错误信息和文件名
  if (reason) {
    uploadFileConfig.value = true;
  }
  const params = {
    reason: reason,
    fileName: fileName,
    fileItem: fileItem,
    fileMsg: fileMsg.value,
    uploadFileConfig: uploadFileConfig,
  };
  emit('close', params);
}
</script>

<template>
  <div v-reqKeepAlive.dialog class="second-container">
    <el-dialog
      v-model="show"
      :close-on-click-modal="false"
      :title="$t('CONFIG_UPGRADE_IMPORT_SHORT')"
      class="second-pwd"
      @open="initModal"
      @close="sendCloseReason(false)"
    >
      <div class="import-tip">
        <div class="bc-icon">
          <el-icon :size="16">
            <IconRemind />
          </el-icon>
        </div>
        <div class="bc-container">
          <div class="bc-title">
            {{ $t('IMPORT_FILE_TIP') }}
          </div>
        </div>
      </div>
      <div class="dialog-contain">
        <el-form class="second-form">
          <el-form-item :error="errorMsg">
            <template #label>
              {{ $t('CUSTOM_TRAIN_DATA') }}
            </template>
            <FileUpload ref="importFileCtrlRef" :data="uploadFileConfig" />
          </el-form-item>
        </el-form>
      </div>
      <div class="center footer">
        <el-button
          id="secondOk"
          type="primary"
          :disabled="disabled"
          size="small"
          @click="sendCloseReason(true)"
        >
          {{ $t('COMMON_OK') }}
        </el-button>
        <el-button id="secondCancel" size="small" @click="sendCloseReason(false)">
          {{ $t('COMMON_CANCEL') }}
        </el-button>
      </div>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.second-container {
  :deep(.el-dialog) {
    width: 432px;
  }
  :deep(.el-dialog__close) {
    font-size: 20px;
  }
}
.second-form {
  width: 100%;
}
.import-tip {
  margin-bottom: 16px;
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
.dialog-contain {
  display: flex;
  .second-password-input {
    flex: 1;
    .el-input {
      width: 100%;
    }
  }
}

.center {
  text-align: center;
}

.footer {
  padding-top: 8px;
  :deep(.el-button) {
    min-width: 64px;
  }
}
</style>
