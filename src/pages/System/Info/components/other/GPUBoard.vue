<script setup lang="ts">
import SystemInfoTable from '../SystemInfoTable/SystemInfoTable.vue';
import { ref, toRefs } from 'vue';
import type { PropType } from 'vue';
import { IOtherTab, IGPUBoard } from '../../product.datatype';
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
const tableId = 'gPUTable';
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

function parseData(board: any): IGPUBoard {
  return {
    boardName: isOtherEmptyProperty(board.BoardName) || ' ',
    slot: isOtherEmptyProperty(board.CardNo) || ' ',
    boardId: isOtherEmptyProperty(board.BoardID) || ' ',
    pCBVersion: isOtherEmptyProperty(board.PCBVersion) || ' ',
    cPLDVersion:
      board.CPLDVersion === undefined || board.CPLDVersion === null
        ? '--'
        : '(' + board.PositionId + ')' + board.CPLDVersion,
  };
}

const columns = [
  {
    title: 'OTHER_BOARDNAME',
    width: '20%',
    show: true,
    content: 'boardName',
  },
  {
    title: 'OTHER_SLOT_POSITION',
    width: '15%',
    show: true,
    content: 'slot',
  },
  {
    title: 'OTHER_BOARD_ID',
    width: '15%',
    show: true,
    content: 'boardId',
  },
  {
    title: 'COMMON_ALARM_PCB_VERSION',
    width: '15%',
    show: true,
    content: 'pCBVersion',
  },
  {
    title: 'COMMIN_CPLD_VERSION',
    width: '35%',
    show: true,
    content: 'cPLDVersion',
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
