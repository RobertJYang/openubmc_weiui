<script lang="ts" setup>
import { getStoreData } from '@/utils/composition';
import { ref } from 'vue';
defineProps({
  time: {
    type: String,
    require: true,
    default: '',
  },
  copyRight: {
    type: String,
    require: true,
    default: '',
  },
});
</script>
<template>
  <div class="footer">
    <div id="ft-time" class="time right">
      {{ $t('FOOTER_IBMC_TIME', { softwareName: getStoreData('loct', 'sn') }) }}{{ time }}
    </div>
    <div id="ft-copyright">
      {{ copyRight ? 'Copyright © ' + copyRight : '' }}
    </div>
  </div>
</template>
