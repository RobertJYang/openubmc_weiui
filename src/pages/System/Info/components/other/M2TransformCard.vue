<script setup lang="ts">
import SystemInfoTable from '../SystemInfoTable/SystemInfoTable.vue';
import { ref, toRefs } from 'vue';
import type { PropType } from 'vue';
import { IOtherTab, IM2TransformCard } from '../../product.datatype';
import { getBoard } from '../../service/system.service';
import { isOtherEmptyProperty } from '../../utils/system.util';

const props = defineProps({
  data: {
    type: Object as PropType<IOtherTab>,
    required: true,
    default: () => {
      return {};
    },
  },
});
const tableId = 'm2TransformTable';
const { data } = toRefs(props);
const boardData: IOtherTab = data?.value;
const boardTableData = ref([] as any);
const boardShow = ref(false);

if (boardData.currentNumber && boardData.currentNumber > 0) {
  getBoard(boardData.detailLink).then((res: any) => {
    if (res.data && res.data.length > 0) {
      res.data.forEach((borad: any) => {
        const d = parseData(borad);
        if (d) {
          boardTableData.value.push(d);
        }
      });
    }
    boardShow.value = true; // 异步请求，等请求结束才能显示
  });
} else {
  boardShow.value = true; // 为了显示表头
}

function parseData(board: any): IM2TransformCard {
  return {
    boardName: isOtherEmptyProperty(board.BoardName) || ' ',
    description: isOtherEmptyProperty(board.Description) || ' ',
    id: isOtherEmptyProperty(board.CardNo) || 0,
    pCBVersion: isOtherEmptyProperty(board.PCBVersion) || ' ',
    boardId: isOtherEmptyProperty(board.BoardID) || ' ',
    partNumber: isOtherEmptyProperty(board.PartNumber) || ' ',
    serialNumber: isOtherEmptyProperty(board.SerialNumber) || ' ',
  };
}

const columns = [
  {
    label: 'COMMON_NAME',
    width: '10%',
    show: true,
    content: 'boardName',
  },
  {
    label: 'COMMON_DESCRIPTION',
    width: '30%',
    show: true,
    content: 'description',
  },
  {
    label: 'OTHER_SLOT_POSITION',
    width: '5%',
    show: true,
    content: 'id',
  },
  {
    label: 'COMMON_ALARM_PCB_VERSION',
    width: '10%',
    show: true,
    content: 'pCBVersion',
  },
  {
    label: 'OTHER_BOARD_ID',
    width: '10%',
    show: true,
    content: 'boardId',
  },
  {
    label: 'OTHER_PART_NUMBER',
    width: '15%',
    show: true,
    content: 'partNumber',
  },
  {
    label: 'COMMON_SERIALNUMBER',
    width: '20%',
    show: true,
    content: 'serialNumber',
  },
];
</script>

<template>
  <SystemInfoTable
    v-if="boardShow"
    :id="tableId"
    :data="boardTableData"
    :columns="columns"
    :num="boardData.maxNumber"
  />
</template>

<style lang="scss" scoped></style>
