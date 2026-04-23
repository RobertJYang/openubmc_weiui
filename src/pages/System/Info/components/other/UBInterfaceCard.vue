<script setup lang="ts">
import TableNoData from '@/components/TableNoData/TableNoData.vue';
import DataList from '@/components/DataList/DataList.vue';
import CanOpenRowTable from '@/pages/System/Info/InfoPages/Net/NetPages/components/CanOpenRowTable.vue';
import OpticalTopo from '@/pages/System/Info/InfoPages/Net/NetPages/components/OpticalTopo.vue';
import { loading } from '@/utils/composition';
import { haveDataJudgments, initUBInterfaceType, initMediaType } from '@/pages/System/Info/InfoPages/Net/netFunctions';
import { initExpendTableData, initOpticalData } from '@/pages/System/Info/InfoPages/Net/NetPages/components/initExpendData';
import type { PropType } from 'vue';
import { ref, toRefs, onMounted } from 'vue';
import { IOtherTab, IUBCard, IPortData } from '../../product.datatype';
import { getBoard } from '../../service/system.service';
import { getUBCardPort, getUBCardTransceiver, getUBCardPortMappings } from '../../service/system.service';
import { isOtherEmptyProperty } from '../../utils/system.util';
import { traduction } from '@/utils/language';
import { ILabelValue } from '@/model/System/net-interface';

const props = defineProps({
  data: {
    type: Object as PropType<IOtherTab>,
    required: true,
    default: () => ({}),
  },
});

const { data } = toRefs(props);
const boardData: IOtherTab = data?.value;

const boardTableData = ref([] as any[]);
const currentPage = ref(1);
const pageSize = ref(10);
const total = ref(0);
const tableData = ref<any[]>([]);
const loadingDetailIds = ref(new Set<string>());

const portColumns = [
  { title: traduction('SERVICE_PORT'),           key: 'PhysicalPortNumber' },
  { title: traduction('OTHER_LINK_STATUS'),      key: 'LinkStatus' },
  { title: traduction('OTHER_CABLE_STATUS'),     key: 'CableStatus' },
  { title: traduction('NET_PORT_TYPE'),          key: 'InterfaceType' },
  { title: traduction('NET_MEDIUM_TYPE'),        key: 'MediaType' },
  { title: traduction('NET_RELATED_PROCESSOR'),  key: 'RelatedProcessor' },
];

const opticalColumns = [
  { title: traduction('NET_OPTICAL_ID'), key: 'OpticalID' },
];

function buildNicDeviceData(board: IUBCard): { label: string; value: any }[] {
  const fields: { label: string; raw: any }[] = [
    { label: traduction('COMMON_NAME'), raw: board.Name },
    { label: traduction('OTHER_BOARD_DESCRIPTION'), raw: board.Description },
    { label: traduction('COMMON_COMPONENT_UID'), raw: board.UID },
    { label: traduction('COMMON_MANUFACTURER'), raw: board.Manufacturer },
    { label: traduction('OTHER_PART_NUMBER'), raw: board.PartNumber },
    { label: traduction('COMMON_ALARM_PCB_VERSION'), raw: board.PCBVersion },
    { label: traduction('OTHER_HAESWARD_DESCRIPTION_VERSION'), raw: board.SRVersion },
    { label: traduction('COMMON_SERIALNUMBER'), raw: board.SerialNumber },
    { label: traduction('OTHER_POSITION'), raw: board.Position },
  ];
  return fields
    .map(f => ({ label: f.label, value: isOtherEmptyProperty(f.raw) }))
    .filter(f => f.value !== '--');
}

function buildPortRows(board: IUBCard): any[] {
  return (board?.UBPorts ?? []).map((p: IPortData) => {
    const relatedPorts = p.RelatedProcessorPorts?.[0];
    const relatedProcessor = relatedPorts
      ? `${relatedPorts.ProcessorSilkText} IODie ${relatedPorts.IODieId} ${relatedPorts.PortId}`
      : '--';

    return {
      PhysicalPortNumber: haveDataJudgments(p.PortId, 'Port'),
      LinkStatus: p.LinkStatus,
      CableStatus: p.CableConnection ?? null,
      InterfaceType: initUBInterfaceType(p.InterfaceType),
      MediaType: initMediaType(p.MediaType),
      RelatedProcessor: relatedProcessor,
      statFetched: false,
      extendData: { showExpendData: {} },
    };
  });
}

function buildTxTableData(board: IUBCard): any[] {
  return (board?.TransceiverUrls ?? [])
    .filter(url => !!url)
    .map((url: string) => ({
      OpticalID: url.slice(url.lastIndexOf('/') + 1),
      url,
      txFetched: false,
      extendData: { showExpendData: {} },
    }));
}

function computeVisiblePortColumns(portRows: any[]): any[] {
  if (!portRows.length) {
    return portColumns;
  }
  const showCable = portRows.some(r => r.CableStatus !== null && r.CableStatus !== undefined);
  const showProcessor = portRows.some(r => r.RelatedProcessor !== '--');
  return portColumns.filter(col => {
    if (col.key === 'CableStatus') {
      return showCable;
    }
    if (col.key === 'RelatedProcessor') {
      return showProcessor;
    }
    return true;
  });
}

function parseBasicRow(board: IUBCard) {
  return {
    adapterId: board.Id,
    detailUrl: `${boardData.detailLink}/${board.Id}`,
    name: isOtherEmptyProperty(board.Name),
    uid: isOtherEmptyProperty(board.UID),
    manufacturer: isOtherEmptyProperty(board.Manufacturer),
    position: isOtherEmptyProperty(board.Position),
    pcbVersion: isOtherEmptyProperty(board.PCBVersion),
    srVersion: isOtherEmptyProperty(board.SRVersion),
    nicDeviceData: buildNicDeviceData(board),
    portRows: [] as any[],
    visiblePortColumns: portColumns,
    txTableData: [] as any[],
    topologyData: [] as any[],
    detailFetched: false,
    topoFetched: false,
  };
}

function initUBPortStat(raw: any): ILabelValue[] {
  return [
    { label: traduction('NET_UBLINK_TX_FRAMES'), value: raw.TXFrames },
    { label: traduction('NET_UBLINK_RX_FRAMES'), value: raw.RXFrames },
    { label: traduction('NET_UBLINK_TX_DISCARDS'), value: raw.TXDiscards },
    { label: traduction('NET_UBLINK_RX_DISCARDS'), value: raw.RXDiscards },
    { label: traduction('NET_UBLINK_RX_FCS_ERRORS'), value: raw.RXFCSErrors },
    { label: traduction('NET_UBLINK_TX_RETRY_COUNT'), value: raw.TXRetryCount },
  ];
}

function handleCardExpand(row: any, expandedRows: any[]) {
  const isExpanded = expandedRows.some(r => r.adapterId === row.adapterId);
  if (!isExpanded || !row.adapterId) {
    return;
  }

  if (!row.detailFetched) {
    loadingDetailIds.value = new Set(loadingDetailIds.value).add(row.adapterId);
    getBoard(row.detailUrl)
      .then((boardDetail: any) => {
        const board = boardDetail.data;
        row.portRows = buildPortRows(board);
        row.visiblePortColumns = computeVisiblePortColumns(row.portRows);
        row.txTableData = buildTxTableData(board);
        row.detailFetched = true;
      })
      .catch(() => { row.detailFetched = true })
      .finally(() => {
        const next = new Set(loadingDetailIds.value);
        next.delete(row.adapterId);
        loadingDetailIds.value = next;
      });
  }

  if (!row.topoFetched) {
    getUBCardPortMappings(row.adapterId)
      .then((res: any) => {
        row.topoFetched = true;
        row.topologyData = res?.PortMappings ?? [];
      })
      .catch(() => { row.topoFetched = true });
  }
}

function handlePortExpand(cardRow: any, obj: any) {
  const isExpanded = obj.expandedRows.some(
    (r: any) => r.PhysicalPortNumber === obj.row.PhysicalPortNumber,
  );
  if (!isExpanded || !cardRow.adapterId) {
    return;
  }

  const portRow = cardRow.portRows.find(
    (r: any) => r.PhysicalPortNumber === obj.row.PhysicalPortNumber,
  );
  if (!portRow || portRow.statFetched) {
    return;
  }

  const portNum = parseInt(String(obj.row.PhysicalPortNumber).replace('Port', ''), 10);
  getUBCardPort(cardRow.adapterId, portNum)
    .then((stats: any) => {
      if (!stats) {
        return;
      }
      portRow.extendData.UBLinkStatData = initUBPortStat(JSON.parse(JSON.stringify(stats))).filter(s => s.value !== null);
      portRow.statFetched = true;
    });
}

function handleTxExpand(_cardRow: any, obj: any) {
  const isExpanded = obj.expandedRows.some(
    (r: any) => r.OpticalID === obj.row.OpticalID,
  );
  if (!isExpanded || obj.row.txFetched) {
    return;
  }

  getUBCardTransceiver(obj.row.url)
    .then((res: any) => {
      obj.row.extendData.OpticalModule = res;
      obj.row.txFetched = true;
      initOpticalData(obj.row.extendData);
    });
}

async function getUBData() {
  boardTableData.value = [];
  try {
    const res = await getBoard(boardData.detailLink);
    if (res.data?.length > 0) {
      boardTableData.value = res.data.map((board: IUBCard) => parseBasicRow(board));
    }
    total.value = boardTableData.value.length;
    paginate();
  } finally {
    loading(false);
  }
}

function paginate() {
  tableData.value = boardTableData.value.slice(
    (currentPage.value - 1) * pageSize.value,
    currentPage.value * pageSize.value,
  );
}

function handleSizeChange(val: number) {
  pageSize.value = val;
  currentPage.value = 1;
  paginate();
}

function handleCurrentChange() {
  paginate();
}

function getRowKey(row: any) {
  return row.adapterId || row.uid || `${row.name}-${row.position}`;
}

onMounted(() => {
  if (boardData.currentNumber && boardData.currentNumber > 0) {
    loading(true);
    getUBData();
  }
});
</script>

<template>
  <div id="UBCardPage" class="system-info-table">
    <div v-if="boardData.maxNumber && boardData.maxNumber > 0" class="summary">
      <span id="totalLabel" v-t="'HOME_HEALTH_TOTALNUM'" class="label" />
      <span id="totalNum" class="label-content">{{ boardData.maxNumber }}</span>
      <span id="currentLabel" v-t="'HOME_HEALTH_CURRENTNUM'" class="label" />
      <span id="currentNum" class="label-content">{{ total }}</span>
    </div>

    <el-table
      v-addId.table="'UBCardTable'"
      :data="tableData"
      :row-key="getRowKey"
      border
      @expand-change="handleCardExpand"
    >
      <el-table-column type="expand">
        <template #default="scope">
          <div class="ub-card-expand ub-card-box">
            <div class="ub-card-nic-device">
              <div class="ub-card-section-title">{{ $t('OTHER_BOARD_UB_INFO') }}</div>
              <div class="ub-card-kv-box">
                <DataList :id="`ubNicDataList-${scope.row.adapterId}`" :data-list="scope.row.nicDeviceData" />
              </div>
            </div>

            <div class="ub-card-port-attrs">
              <div class="ub-card-title">{{ $t('OTHER_BOARD_UB_DETAIL') }}</div>
              <el-skeleton v-if="loadingDetailIds.has(scope.row.adapterId)" :rows="3" animated class="ub-card-skeleton" />
              <el-tabs v-else class="ub-card-info-tabs">
                <el-tab-pane :label="$t('OTHER_PORT_ATTR')">
                  <div class="ub-card-table-box">
                    <CanOpenRowTable
                      :id="`ubPortTable-${scope.row.adapterId}`"
                      :columns="scope.row.visiblePortColumns"
                      :table-data="scope.row.portRows"
                      :selected-attrs="['OpticalModule']"
                      @expand-change="(obj) => handlePortExpand(scope.row, obj)"
                    />
                  </div>
                </el-tab-pane>

                <el-tab-pane
                  v-if="scope.row.txTableData.length"
                  :label="$t('NET_OPTICAL_RESOURCE')"
                >
                  <div class="ub-card-table-box">
                    <CanOpenRowTable
                      :id="`ubOpticalResource-${scope.row.adapterId}`"
                      row-key="OpticalID"
                      :columns="opticalColumns"
                      :table-data="scope.row.txTableData"
                      @expand-change="(obj) => handleTxExpand(scope.row, obj)"
                    />
                  </div>
                </el-tab-pane>

                <el-tab-pane
                  v-if="scope.row.topologyData.length > 0"
                  :label="$t('NET_OPTICAL_TOPOLOGY')"
                >
                  <div class="ub-card-topology-box">
                    <OpticalTopo
                      :adapter-id="scope.row.adapterId"
                      :topo-data="scope.row.topologyData"
                      :tx-data="scope.row.txTableData"
                      :fetch-port-data="getUBCardPort"
                      :format-port-data="(raw) => initUBPortStat(raw).filter(s => s.value !== null)"
                    />
                  </div>
                </el-tab-pane>
              </el-tabs>
            </div>
          </div>
        </template>
      </el-table-column>

      <el-table-column :label="$t('COMMON_NAME')" prop="name" min-width="15%" show-overflow-tooltip />
      <el-table-column :label="$t('COMMON_COMPONENT_UID')" prop="uid" min-width="15%" show-overflow-tooltip />
      <el-table-column :label="$t('COMMON_MANUFACTURER')" prop="manufacturer" min-width="10%" show-overflow-tooltip />
      <el-table-column :label="$t('OTHER_POSITION')" prop="position" min-width="10%" show-overflow-tooltip />
      <el-table-column :label="$t('COMMON_ALARM_PCB_VERSION')" prop="pcbVersion" min-width="10%" show-overflow-tooltip />
      <el-table-column :label="$t('OTHER_HAESWARD_DESCRIPTION_VERSION')" prop="srVersion" min-width="10%" show-overflow-tooltip />

      <template #empty>
        <TableNoData />
      </template>
    </el-table>

    <el-pagination
      v-if="tableData.length !== 0"
      v-model:currentPage="currentPage"
      v-addId.pagination="'UBCardPagination'"
      :page-sizes="[10, 15, 30, 50]"
      :page-size="pageSize"
      layout="total, sizes, prev, pager, next, jumper"
      :total="total"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
  </div>
</template>

<style lang="scss" scoped>
.system-info-table {
  background: var(--o-bg-color-base);
  border-radius: 4px;
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 0 16px 16px;
  height: 100%;

  .summary {
    padding: 16px 0;
  }

  .label-content {
    background: var(--o-border-color-light);
    border-radius: 8px;
    width: 28px;
    height: 16px;
    display: inline-block;
    text-align: center;
    margin: 0 16px 0 8px;
    font-size: 12px;
    font-weight: 900;
  }

  .label {
    font-size: 12px;
    color: $APP-COLOR-TEXT;
    letter-spacing: 0;
    line-height: 16px;
  }

  :deep(.el-table--border) {
    .el-table__cell:first-child .cell {
      margin-left: 8px;
      width: 16px;
      padding-left: 0;
      display: inline-block;
    }

    tr,
    colgroup {

      th:nth-child(1),
      col:nth-child(1),
      td:nth-child(1) {
        width: 40px;
        max-width: 40px;
      }
    }
  }
}
</style>

<style lang="scss">
.ub-card-expand {
  &.ub-card-box {
    height: auto;
  }

  .open-row-content {
    padding: 16px 0 0 16px !important;
  }

  .ub-card-nic-device {
    padding: 16px 0 0 8px;

    .ub-card-section-title {
      font-size: 14px;
      color: var(--o-text-color-primary);
      line-height: 22px;
      font-weight: 600;
      margin-bottom: 16px;
    }

    .ub-card-kv-box {
      padding-top: 0;
      padding-left: 0;
    }
  }

  .ub-card-port-attrs {
    margin-top: 8px;
    padding: 16px 0 0 8px;

    .ub-card-title {
      font-size: 14px;
      color: var(--o-text-color-primary);
      line-height: 22px;
      font-weight: 600;
    }

    .ub-card-info-tabs {
      margin-top: 16px;
    }

    .ub-card-skeleton {
      padding: 16px 0;
    }

    .ub-card-table-box {
      padding-top: 16px;
      min-height: 120px;
    }

    .ub-card-topology-box {
      padding-top: 16px;
      height: 800px;
    }
  }

  .ub-card-port-attrs .ub-card-info-tabs {
    .el-tab-pane {
      height: auto;
    }
  }

  .el-table,
  .el-table__inner-wrapper,
  .el-table__expanded-cell,
  .el-tabs__content,
  .x6-container {
    background-color: transparent !important;
  }

  .ub-card-open-row {
    padding: 0 0 0 56px !important;
  }

  .ub-card-col-table .el-table__expanded-cell {
    padding-top: 16px !important;
    padding-left: 0 !important;
  }

  .ub-card-col-table {
    height: auto;
  }
}
</style>
