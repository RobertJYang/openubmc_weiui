<script setup lang="ts">
import { IFanInfo } from '../model/fan.datatype';
import { computed, PropType } from 'vue';
import { traduction } from '@/utils/language';
const prop = defineProps({
  data: {
    type: Object as PropType<IFanInfo>,
    required: true,
    default: () => {
      return {};
    },
  },
});

const title = {
  id: '',
  fanName: '',
  fanModel: traduction('FAN_HEAT_TYPE'),
  fanSpeed: traduction('FAN_HEAT_ROTATIONAL_SPEED'),
  expectedSpeedRatio: traduction('FAN_HEAT_RATE_TAUX'),
  fanRate: traduction('FAN_HEAT_RATE'),
  fanPartNumber: traduction('OTHER_PART_NUMBER'),
};

const cardData = computed(() => [
  {
    key: 'fanModel',
    label: traduction('FAN_HEAT_TYPE'),
    value: prop.data.fanModel
  },
  {
    key: 'fanSpeed',
    label: traduction('FAN_HEAT_ROTATIONAL_SPEED'),
    value: prop.data.fanSpeed
  },
  {
    key: 'expectedSpeedRatio',
    label: traduction('FAN_HEAT_RATE_TAUX'),
    value: prop.data.expectedSpeedRatio
  },
  {
    key: 'fanRate',
    label: traduction('FAN_HEAT_RATE'),
    value: prop.data.fanRate
  },
  {
    key: 'fanPartNumber',
    label: traduction('OTHER_PART_NUMBER'),
    value: prop.data.fanPartNumber
  },
  {
    key: 'fanDutyCycle',
    label: traduction('FAN_RATE'),
    value: prop.data.fanDutyCycle
  }
]);

</script>
<template>
  <div class="fan-info-card">
    <span class="fan-name">{{ data.fanName }}</span>
    <el-tag v-if="data.presence !== ''" type="info" class="fan-state">
      {{ data.presence }}
    </el-tag>
    <el-divider />
    <div class="key-value-box">
      <div class="part">
        <div class="keys">
          <div v-for="(item, index) in cardData" :id="'fanItem' + index" class="card-item" :key="item.key">
            <div class="key">
              {{ item.label }}
            </div>
            <div class="value">
              <span>
                {{ item.value }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.fan-info-card {
  width: calc(25% - 12px);
  display: inline-block;
  background: var(--o-bg-color-light);
  margin-top: 16px;
  padding-top: 16px;

  .fan-name {
    font-size: 16px;
    line-height: 24px;
    margin-left: 24px;
    font-weight: 900;
  }

  .fan-state {
    margin-left: 8px;
    margin-bottom: 6px;
  }

  .el-divider--horizontal {
    margin-top: 16px !important;
  }
  .key-value-box {
    display: flex;
    font-size: 12px;
    line-height: 16px;

    .part {
      margin: 0 24px 8px;
      width: 100%;
      .card-item {
        display: flex;
        margin-bottom: 16px;
        .key {
          color: var(--o-text-color-secondary);
          width: calc(50% - 24px);
        }
        .value {
          margin-left: 24px;
          width: calc(50%);
        }
      }
    }
  }
}
</style>
