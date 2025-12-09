<template>
  <div class="viewer-wrapper" ref="rootRef">
    <Topbar
      :active-tab="activeTab"
      :mode="mode"
      :on-to-origin="toOrigin"
      :on-to-explode="toExplode"
      :on-reset-parts="onResetParts"
      :on-reset-camera="resetCameraView"
      :on-toggle-background="toggleBackground"
      :on-set-camera="setCameraControl"
      :on-set-model="setModelControl"
    />

    <!-- ===== 首屏加载蒙层 ===== -->
    <transition name="boot-fade">
      <div v-show="bootLoading.visible" class="boot-mask">
        <div class="boot-card">
          <div class="boot-spinner" aria-hidden="true"></div>
          <div class="boot-title">{{ tUI('BOOT_LOADING_TITLE') }}</div>
          <div class="boot-sub">{{ tUI('BOOT_LOADING_SUB') }}</div>
          <div class="boot-progress" :aria-label="tUI('BOOT_LOADING_PROGRESS')">
            <div class="boot-progress-bar"></div>
          </div>
        </div>
      </div>
    </transition>

    <!-- 悬浮详情卡片 -->
    <div
      id="threed-hover-label"
      ref="labelRef"
      v-show="hoverLabel || hoverPairs.length"
      :class="{ 'label--detail': hoverPairs.length > 0 }"
      :style="{ left: hoverStyle.left, top: hoverStyle.top }"
    >
      <template v-if="hoverPairs.length">
        <div
          class="kv"
          v-for="(p, idx) in hoverPairs"
          :key="idx"
        >
          <span class="k">{{ p.k }}</span><span class="v">{{ p.v }}</span>
        </div>
      </template>
      <template v-else>{{ hoverLabel }}</template>
    </div>

    <!-- 左键菜单：选择单（通过点击某类时弹出可选的具体部件） -->
    <PartPicker
      ref="pickerRef"
      :display-name="displayPartName"
      @pick="onPickPart"
    />

    <!-- 爆炸类标签 -->
    <div
      v-show="activeTab === 'explode' && catLabels.length"
      class="cat-label-layer"
    >
      <div
        v-for="it in catLabels"
        :key="it.cat"
        class="cat-label"
        :style="{ left: it.left + 'px', top: it.top + 'px' }"
      >
        {{ tUI(it.cat) }}
      </div>
    </div>

    <!-- 右键菜单（通用渲染器） -->
    <RightClickMenu
      ref="ctxRef"
      :root-ref="rootRef"
    />

    <!-- 纯数据 + 部件业务子组件 -->
    <PartBusinessLayer
      ref="partBizRef"
      :category-map="categoryMap"
      :part-map="partMap"
      :info-map="infoMap"
      :sidebar-allow="sidebarAllow"
      :get-server-parts="getServerParts"
      :rebuild-list="rebuildList"
    />

    <!-- 告警：UI + 轮询 + subjectMap 聚合；threeDui 仅做一次自动爆炸 -->
    <AlarmWatcher
      ref="alarmWatcherRef"
      :absent-count="summary.absent"
      :part-map="partMap"
      :map-subject-to-parts="findListNamesBySubject"
      @alarm-update="onAlarmUpdate"
    />

    <!-- 右侧树 -->
    <PartsSidebar
      :sidebar-collapsed="sidebarCollapsed"
      :on-toggle-sidebar="() => (sidebarCollapsed = !sidebarCollapsed)"
      :search-key="searchKey"
      :current-filter="currentFilter"
      :sorted-cats="sortedCats"
      :on-update-search-key="(v: string) => (searchKey = v)"
      :on-update-current-filter="(v: string) => {
        currentFilter = v as any;
        rebuildList();
      }"
      :category-map="categoryMap"
      :part-map="partMap"
      :info-map="infoMap"
      :collapsed="collapsed"
      :display-part-name="displayPartName"
      :on-toggle-collapse="toggleCollapse"
      :get-category="getCategory"
    />

    <SnapshotManager
      ref="snapshotRef"
      :get-server-parts="getServerParts"
      :get-category="getCategory"
      :fetch-info-for="fetchInfoFor"
      :auto-compare-on-mount="false"
      @diff="onSnapshotDiff"
    />

    <canvas
      ref="canvasRef"
      class="viewer-canvas"
    ></canvas>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, nextTick, onMounted, onBeforeUnmount } from 'vue';
import { useI18n } from 'vue-i18n';

import Topbar from './Topbar.vue';
import PartsSidebar from './PartsSidebar.vue';
import AlarmWatcher from './AlarmWatcher.vue';
import SnapshotManager from './SnapshotManager.vue';

import PartPicker from './PartPicker.vue';
import RightClickMenu, { type MenuItem } from './RightClickMenu.vue';
import PartBusinessLayer from './PartBusinessLayer.vue';

import { useThreeViewer } from './composables/useThreeViewer';
import { usePartsCatalog } from './composables/usePartsCatalog';
import { useHoverLabel } from './composables/useHoverLabel';
import { loading } from '@/utils/composition';
import { tUI } from './i18nExt';

/* ==================== 基础与目录/列表 ==================== */
const { locale } = useI18n();

const rootRef = ref<HTMLDivElement | null>(null);
/** 选项卡 */
const activeTab = ref<'origin' | 'explode'>('origin');

const {
  partMap,
  categoryMap,
  infoMap,
  collapsed,
  currentFilter,
  searchKey,
  sidebarCollapsed,
  sortedCats,
  rebuildList,
  toggleCollapse,
} = usePartsCatalog();

/** 侧栏展示白名单（DIMM/Disk 有数据才显示） */
const sidebarAllow = reactive<Record<string, boolean>>({});

/* 悬浮标签定位/数据 */
const {
  labelRef,
  hoverLabel,
  hoverPairs,
  hoverStyle,
  positionLabel,
  clampLabel,
} = useHoverLabel(rootRef);

/* 子组件引用 */
const partBizRef = ref<any>(null);
const alarmWatcherRef = ref<any>(null);

const pickerRef = ref<any>(null);
const ctxRef = ref<any>(null);

/* ============ 统一业务逻辑：通过 PartBusinessLayer 暴露出来 ============ */

/** 名称展示，目前简单返回原名；后续有需要可以在这里美化 */
const displayPartName = (n: string) => n;

// 包一层，防止 partBizRef 为空时崩掉
const getCategory = (name: string) =>
  partBizRef.value?.getCategory?.(name) ?? 'Chassis';

const fetchInfoFor = (name: string) =>
  partBizRef.value?.fetchInfoFor?.(name);

const findListNamesBySubject = (subject: string) =>
  partBizRef.value?.findListNamesBySubject?.(subject) ?? [];

const getContextMenuFor = (name: string) =>
  partBizRef.value?.getContextMenuFor?.(name);

const getPickerItemsFor = (cat: string) =>
  partBizRef.value?.getPickerItemsFor?.(cat) ?? [];

/* ==================== 悬浮信息（部件 -> KV 或文本） ==================== */
let hoverSeq = 0;

/* 画布悬浮：优先显示“分类名”（i18n） */
async function onHoverPart(name: string, e: PointerEvent) {
  const seq = ++hoverSeq;
  positionLabel(e);
  const cat = getCategory(name) || 'Chassis';
  hoverPairs.value = [];
  hoverLabel.value = tUI(cat, locale.value);
  await nextTick();
  clampLabel();
}
function onHoverClear() {
  hoverPairs.value = [];
  hoverLabel.value = '';
}

/* ==================== 点击弹出选择单（左键 Picker） ==================== */
async function onClickPart(name: string, e: MouseEvent | PointerEvent) {
  const cat = getCategory(name) || 'Chassis';

  // 机箱：直接展示基本信息
  if (cat === 'Chassis') {
    const info = await fetchInfoFor(name);
    if (info?.pairs?.length || info?.text) {
      positionLabel(e as PointerEvent);
      hoverPairs.value = info.pairs;
      hoverLabel.value = info.pairs.length ? '' : info.text;
      await nextTick();
      clampLabel();
    }
    return;
  }

  // 其它分类：从业务层获取可选部件列表
  const items = await getPickerItemsFor(cat);

  const rootBox = rootRef.value?.getBoundingClientRect();
  if (!rootBox) {
    return;
  }
  const x = (e as MouseEvent).clientX - rootBox.left;
  const y = (e as MouseEvent).clientY - rootBox.top;

  pickerRef.value?.openAt(x, y, {
    title: tUI(cat, locale.value),
    items,
  });
}

async function onPickPart(n: string) {
  // 选择具体部件后，展示详细信息
  const info = await fetchInfoFor(n);
  if (!info) {
    return;
  }
  hoverPairs.value = info.pairs;
  hoverLabel.value = info.pairs.length ? '' : info.text;
  await nextTick();
  clampLabel();
}

/* ==================== 爆炸标签 ==================== */
type CatLabel = { cat: string; left: number; top: number };
const catLabels = reactive<CatLabel[]>([]);
let labelRAF = 0;

function clearCatLabels() {
  catLabels.splice(0, catLabels.length);
}

function updateCatLabels() {
  const centers = getCatTargetCenters?.();
  const cvs = canvasRef.value;
  const root = rootRef.value;
  if (!centers || !cvs || !root) {
    clearCatLabels();
    return;
  }

  const rootRect = root.getBoundingClientRect();
  const cvsRect = cvs.getBoundingClientRect();
  const next: CatLabel[] = [];

  centers.forEach((world, cat) => {
    const { x, y } = projectToCanvas(world);
    next.push({
      cat,
      left: cvsRect.left - rootRect.left + x,
      top: cvsRect.top - rootRect.top + y,
    });
  });

  catLabels.splice(0, catLabels.length, ...next);
}

function startCatLabelLoop() {
  stopCatLabelLoop();
  const step = () => {
    if (activeTab.value === 'explode') {
      updateCatLabels();
      labelRAF = requestAnimationFrame(step);
    }
  };
  step();
}
function stopCatLabelLoop() {
  if (labelRAF) {
    cancelAnimationFrame(labelRAF);
  }
  labelRAF = 0;
}

/* ==================== 右键菜单（通用协议） ==================== */
async function requestContextMenu(
  name: string,
): Promise<{
  title: string;
  items: MenuItem[];
  exec: (a: { op: string; params?: any }) => Promise<void>;
} | null> {
  const menu = await getContextMenuFor(name);
  return menu as any;
}

/** three 的右键命中回调 */
async function onContextMenuPart(name: string, e: MouseEvent) {
  const rootBox = rootRef.value?.getBoundingClientRect();
  if (!rootBox) {
    return;
  }
  const menu = await requestContextMenu(name);
  if (!menu) {
    return;
  }
  const x = e.clientX - rootBox.left;
  const y = e.clientY - rootBox.top;
  ctxRef.value?.openAt(x, y, {
    title: menu.title,
    items: menu.items,
    exec: menu.exec,
  });
}

/* ==================== three 组合 ==================== */
const snapshotRef = ref<any>(null);
/** 模型就绪状态与“首次爆炸”补偿 */
const modelReady = ref(false);
let pendingExplodeOnce = false;

const {
  canvasRef,
  mode,
  explodeParts,
  resetParts,
  toggleBackground,
  setCameraControl,
  setModelControl,
  resetCameraView,
  getServerParts,
  getCatTargetCenters,
  projectToCanvas,
} = useThreeViewer({
  partMap,
  categoryMap,
  getCategory,
  onHoverPart,
  onHoverClear,
  onClickPart,
  onContextMenuPart,
  onModelLoaded: async () => {
    // 模型加载完成后的初始化钩子（整个过程结束后再收起转圈）
    try {
      // 统一入口，具体部件逻辑在 PartBusinessLayer 内部
      const biz = partBizRef.value;
      if (biz?.applyAllOnModelLoaded) {
        await biz.applyAllOnModelLoaded();
      }

      await nextTick();
      // 保证两帧后再比较（布局与投影稳定）
      await new Promise<void>(r =>
        requestAnimationFrame(() => requestAnimationFrame(() => r())),
      );
      snapshotRef.value?.compareNow?.();
    } finally {
      modelReady.value = true;
      if (pendingExplodeOnce) {
        doExplodeOnce();
        pendingExplodeOnce = false;
      }
      loading?.(false);
      setTimeout(() => {
        bootLoading.visible = false;
      }, 200);
    }
  },
});

/* ==================== 告警 & 自动爆炸“一次”逻辑 ==================== */
const normLocal = (s: string) => String(s || '').trim().toLowerCase();
const prevAlarmSubjects = new Set<string>();
let hasExplodedOnceForAlarm = false;

function doExplodeOnce() {
  if (!modelReady.value) {
    pendingExplodeOnce = true;
    return;
  }
  if (activeTab.value !== 'explode') {
    explodeParts();
    activeTab.value = 'explode';
    startCatLabelLoop();
    pickerRef.value?.close();
    ctxRef.value?.close();
  }
}

type AlarmLevel = 'Critical' | 'Major' | 'Minor' | string;
type RawAlarm = {
  HandlingSuggestion: string;
  Subject: string;
  CreatedTime: string;
  Content: string;
  Level: AlarmLevel;
  EventCode: string;
  ID: number;
};
function onAlarmUpdate(payload: {
  byLevel: Record<'Critical' | 'Major' | 'Minor', RawAlarm[]>;
  list: RawAlarm[];
  subjectMap: Record<string, { level: 'Critical' | 'Major' | 'Minor' }>;
}) {
  const curSubjects = new Set<string>(
    Object.keys(payload.subjectMap || {}).map(normLocal),
  );
  const shouldExplodeNow =
    !hasExplodedOnceForAlarm && prevAlarmSubjects.size === 0 && curSubjects.size > 0;
  if (shouldExplodeNow) {
    hasExplodedOnceForAlarm = true;
    doExplodeOnce();
  }

  prevAlarmSubjects.clear();
  curSubjects.forEach(s => prevAlarmSubjects.add(s));
}

/* ==================== 还原 / 视图切换 ==================== */
function onResetParts() {
  // 1) 彻底恢复所有材质/闪烁（交给 AlarmWatcher 处理）
  alarmWatcherRef.value?.restoreAllTint?.();

  // 2) 复位 three 模型
  resetParts();

  // 3) 切回 origin 标签，关掉标签循环等残留
  activeTab.value = 'origin';
  stopCatLabelLoop();
  clearCatLabels();
  pickerRef.value?.close();
  ctxRef.value?.close();
}

function toOrigin() {
  resetCameraView();
  // 同步恢复材质
  alarmWatcherRef.value?.restoreAllTint?.();
  resetParts();
  activeTab.value = 'origin';
  stopCatLabelLoop();
  clearCatLabels();
  pickerRef.value?.close();
  ctxRef.value?.close();
}

function toExplode() {
  explodeParts();
  activeTab.value = 'explode';
  startCatLabelLoop();
  pickerRef.value?.close();
  ctxRef.value?.close();
}

/* ==================== 快照差异统计 ==================== */
const summary = reactive({ absent: 0 });
function onSnapshotDiff(d: any) {
  summary.absent = d?.absent?.length ?? 0;
}

/* ===== 首屏加载动画可见状态 ===== */
const bootLoading = reactive({ visible: true });

/* ===== 生命周期：仅保留加载动画逻辑，菜单关闭由子组件自己处理 ===== */
onMounted(() => {
  // 进入即显示首屏加载动画；120s 兜底关闭
  bootLoading.visible = true;
  setTimeout(() => {
    if (bootLoading.visible) {
      bootLoading.visible = false;
    }
  }, 120000);

  loading?.(true);
});

onBeforeUnmount(() => {
  stopCatLabelLoop();
});
</script>

<style scoped>
/* ========== 页面布局 ========== */
.viewer-wrapper {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background: #f8f9fa;
  z-index: 0;
}

/* Three 画布 */
.viewer-canvas {
  width: 100%;
  height: 100%;
  display: block;
}

/* ========== 悬浮详情卡片（Hover Label） ========== */
#threed-hover-label {
  position: absolute;
  background: rgba(0, 0, 0, 0.7);
  color: #fff;
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 16px;
  font-weight: bold;
  pointer-events: none;
  z-index: 100;
  max-width: 360px;
  max-height: 50vh;
  overflow: auto;
  white-space: normal;
  word-break: break-word;
}

#threed-hover-label .kv {
  display: flex;
  gap: 8px;
  line-height: 1.4;
  margin: 2px 0;
}

#threed-hover-label .k {
  opacity: 0.85;
}

#threed-hover-label .v {
  font-weight: 700;
}

#threed-hover-label.label--detail {
  pointer-events: auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
  cursor: default;
  user-select: text;
}

/* ========== 类标签层（爆炸视图） ========== */
.cat-label-layer {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 50;
}

.cat-label {
  position: absolute;
  background: rgba(255, 255, 255, 0.9);
  color: #333;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: bold;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transform: translate(-50%, -50%);
  white-space: nowrap;
}

/* ===== 首屏蒙层样式 ===== */
.boot-fade-enter-active,
.boot-fade-leave-active {
  transition: opacity 0.25s ease;
}

.boot-fade-enter-from,
.boot-fade-leave-to {
  opacity: 0;
}

.boot-mask {
  position: absolute;
  inset: 0;
  z-index: 10;
  display: grid;
  place-items: center;
  background:
    radial-gradient(1200px 800px at 50% 30%, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.35)),
    rgba(248, 249, 250, 0.85);
  backdrop-filter: blur(2px);
}

.boot-card {
  width: min(520px, 90%);
  border-radius: 16px;
  padding: 24px 22px 20px;
  background: #fff;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  text-align: center;
}

.boot-spinner {
  width: 48px;
  height: 48px;
  margin: 6px auto 14px;
  border-radius: 50%;
  border: 4px solid #e9ecef;
  border-top-color: #409eff;
  animation: boot-spin 0.9s linear infinite;
}

@keyframes boot-spin {
  to {
    transform: rotate(360deg);
  }
}

.boot-title {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 6px;
}

.boot-sub {
  font-size: 13px;
  color: #6b7280;
  margin-bottom: 14px;
}
</style>
