<template>
	<!-- 快照：保存当前硬件配置（名称+序列号），并对比差异 -->
	<div class="snapshot-entry">
		<!-- 顶部工具条：保存 / 查看差异 / 查看快照 -->
		<div class="sp-toolbar">
			<button class="sp-btn sp-btn--primary" @click="saveSnapshot" :title="tUI('SNAP_TOOLTIP_SAVE')">
				{{ tUI('SNAP_SAVE') }}
			</button>

			<button class="sp-btn sp-btn--secondary" :disabled="!hasSaved" @click="togglePanel"
				:title="tUI('SNAP_TOOLTIP_VIEW_DIFF')">
				{{ tUI('SNAP_VIEW_DIFF') }}
				<span v-if="badgeTotal > 0" class="sp-badge">{{ badgeTotal }}</span>
			</button>

			<button class="sp-btn sp-btn--secondary" :disabled="!hasSaved" @click="toggleSnapPanel"
				:title="tUI('SNAP_TOOLTIP_VIEW_LIST')">
				{{ tUI('SNAP_VIEW_SNAPSHOTS') }}
			</button>
		</div>

		<!-- 差异面板 -->
		<div v-show="panelOpen" class="sp-panel">
			<div class="sp-header">
				<div class="sp-title">{{ tUI('SNAP_DIFF_PANEL_TITLE') }}</div>
				<div class="sp-subtitle" v-if="saved?.time">
					{{ tUI('SNAP_DIFF_PANEL_TIME_LABEL') }}：{{ formatTime(saved.time) }}
				</div>
				<button class="sp-close" @click="panelOpen = false">×</button>
			</div>

			<div class="sp-section" v-if="diff.absent.length">
				<div class="sp-section-title">{{ tUI('SNAP_SECTION_ABSENT') }}</div>
				<ul class="sp-list">
					<li v-for="(it, i) in diff.absent" :key="'absent-' + i">
						<span class="sp-cat">{{ tUI(it.category) }}</span>
						<span class="sp-name">{{ it.name }}</span>
						<span class="sp-sn" v-if="it.serial">{{ tUI('SNAP_LABEL_SN') }}: {{ it.serial }}</span>
					</li>
				</ul>
			</div>

			<div class="sp-section" v-if="diff.added.length">
				<div class="sp-section-title">{{ tUI('SNAP_SECTION_ADDED') }}</div>
				<ul class="sp-list">
					<li v-for="(it, i) in diff.added" :key="'added-' + i">
						<span class="sp-cat">{{ tUI(it.category) }}</span>
						<span class="sp-name">{{ it.name }}</span>
						<span class="sp-sn" v-if="it.serial">{{ tUI('SNAP_LABEL_SN') }}: {{ it.serial }}</span>
					</li>
				</ul>
			</div>

			<div class="sp-section" v-if="diff.changed.length">
				<div class="sp-section-title">{{ tUI('SNAP_SECTION_CHANGED') }}</div>
				<ul class="sp-list">
					<li v-for="(chg, i) in diff.changed" :key="'changed-' + i">
						<span class="sp-cat">{{ tUI(chg.now.category) }}</span>
						<span class="sp-name">{{ chg.now.name }}</span>
						<span class="sp-sn">
							{{ tUI('SNAP_LABEL_SN') }}: {{ chg.prev.serial || '—' }} → {{ chg.now.serial || '—' }}
						</span>
					</li>
				</ul>
			</div>

			<div class="sp-empty" v-if="badgeTotal === 0">
				{{ tUI('SNAP_EMPTY_DIFF') }}
			</div>
		</div>

		<!-- 快照清单面板：仅展示“API实际返回的、且属于白名单分类”的条目 -->
		<div v-show="snapPanelOpen" class="sp-panel">
			<div class="sp-header">
				<div class="sp-title">{{ tUI('SNAP_LIST_PANEL_TITLE') }}</div>
				<div class="sp-subtitle" v-if="saved?.time">
					{{ tUI('SNAP_LIST_PANEL_TIME_LABEL') }}：{{ formatTime(saved.time) }}（{{ saved?.items?.length
						|| 0 }} {{ tUI('SNAP_COUNT_UNIT') }}）
				</div>
				<button class="sp-close" @click="snapPanelOpen = false">×</button>
			</div>

			<div class="sp-empty" v-if="!saved || !saved.items || !saved.items.length">
				{{ tUI('SNAP_EMPTY_LIST') }}
			</div>

			<div v-else class="sp-section" v-for="(group, cat) in groupedSnapshot" :key="String(cat)">
				<div class="sp-section-title">{{ tUI(String(cat)) }}（{{ group.length }}）</div>
				<ul class="sp-list">
					<li v-for="(it, i) in group" :key="String(cat) + '-' + i">
						<span class="sp-cat">{{ tUI(it.category) }}</span>
						<span class="sp-name">{{ it.name }}</span>
						<span class="sp-sn" v-if="it.serial">{{ tUI('SNAP_LABEL_SN') }}: {{ it.serial }}</span>
					</li>
				</ul>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
/**
 * 快照管理器
 * - 仅纳入白名单：CPU / Dimm / Psu；名称展示优先采用接口返回的真实名称
 * - 分类显示统一走 i18nExt.tUI
 */
import { ref, onMounted, computed } from 'vue';
import { tUI, UI_KEYS } from './i18nExt';

type Category = 'CPU' | 'Dimm' | 'Disk' | 'Psu' | 'Fan' | 'NIC';
type SnapItem = { category: Category; name: string; serial?: string };
type Snapshot = { time: number; items: SnapItem[] };
type Changed = { prev: SnapItem; now: SnapItem };
type Diff = { absent: SnapItem[]; added: SnapItem[]; changed: Changed[] };

/** 白名单：只把这些分类纳入快照 */
const INCLUDE_CATS: readonly Category[] = ['CPU', 'Dimm', 'Psu', 'Disk'] as const;

const props = defineProps<{
	getServerParts: () => any[];
	getCategory: (name: string) => string | undefined;
	fetchInfoFor: (name: string) => Promise<{ pairs: { k: string; v: string }[]; text: string; has: boolean }>;
	storageKey?: string;
	autoCompareOnMount?: boolean;
}>();

const emit = defineEmits<{
	(e: 'diff', diff: Diff): void;
	(e: 'saved', snapshot: Snapshot): void;
}>();

const STORAGE_KEY = props.storageKey || 'HW_SNAPSHOT';
const saved = ref<Snapshot | null>(null);
const panelOpen = ref(false);
const snapPanelOpen = ref(false);
const hasSaved = computed(() => !!saved.value);
const diff = ref<Diff>({ absent: [], added: [], changed: [] });

const badgeTotal = computed(
	() => diff.value.absent.length + diff.value.added.length + diff.value.changed.length,
);

/* ============ 工具函数 ============ */
const formatTime = (t: number) => {
	const d = new Date(t);
	const pad = (n: number) => String(n).padStart(2, '0');

	return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(
		d.getMinutes(),
	)}:${pad(d.getSeconds())}`;
};

/** 从右侧列表分类派生到快照分类（只关心白名单，其余 null） */
function catFromSidebar(name: string): Category | null {
	const raw = (props.getCategory?.(name) || '').trim().toLowerCase();

	switch (raw) {
		case 'cpu':
			return 'CPU';
		case 'disk':
			return 'Disk';
		case 'dimm':
		case 'dimms':
		case 'memory':
			return 'Dimm';
		case 'psu':
		case 'power':
		case 'psus':
			return 'Psu';
		default:
			return null;
	}
}

function pickSerialFromPairs(pairs: { k: string; v: string }[]): string | undefined {
	const keyHits = ['serial', 'serial number', 's/n', 'sn', '序列号', '编号', '条码'];

	for (const p of pairs || []) {
		const k = (p.k || '').toLowerCase();

		if (keyHits.some((h) => k.includes(h))) {
			return String(p.v || '').trim();
		}
	}

	return undefined;
}

function pickDisplayNameFromPairs(pairs: { k: string; v: string }[]): string | undefined {
	if (!Array.isArray(pairs) || !pairs.length) {
		return undefined;
	}

	const nameKey = pairs.find((p) => {
		const key = String(p.k || '');

		return /(?<prefix>^|[\s_-])(?<field>name|common\s*name|device\s*locator|locator|位置|名称)$/i.test(key);
	});

	if (nameKey && nameKey.v != null && String(nameKey.v).trim() !== '') {
		return String(nameKey.v).trim();
	}

	const first = pairs[0];

	if (first?.v != null && String(first.v).trim() !== '') {
		return String(first.v).trim();
	}

	return undefined;
}

/* ============ 仅收集“API返回有效详情”的当前部件 ============ */
async function gatherCurrentItems(): Promise<SnapItem[]> {
	const sps = props.getServerParts() || [];
	const names = Array.from(new Set(sps.map((o) => o?.name).filter(Boolean))) as string[];

	const targets = names
		.map((n) => {
			const cat = catFromSidebar(n);

			return cat ? { name: n, category: cat } : null;
		})
		.filter(Boolean) as { name: string; category: Category }[];

	const items = await Promise.all(
		targets.map(async (t) => {
			try {
				const info = await props.fetchInfoFor(t.name);

				if (!info?.has) {
					return null;
				}

				const disp = pickDisplayNameFromPairs(info.pairs) || t.name;
				const sn = pickSerialFromPairs(info.pairs || []);

				return { category: t.category, name: disp, serial: sn } as SnapItem;
			} catch {
				return null;
			}
		}),
	);

	return (items.filter(Boolean) as SnapItem[]).sort((a, b) => {
		if (a.category === b.category) {
			return a.name.localeCompare(b.name, 'zh-CN');
		}

		return a.category.localeCompare(b.category, 'zh-CN');
	});
}

function loadSnapshot(): Snapshot | null {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);

		if (!raw) {
			return null;
		}

		const s = JSON.parse(raw) as Snapshot;

		if (!Array.isArray(s.items)) {
			return null;
		}

		return s;
	} catch {
		return null;
	}
}

function storeSnapshot(s: Snapshot) {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
}

/* ============ 动作 ============ */
async function saveSnapshot() {
	const items = await gatherCurrentItems();
	const s: Snapshot = { time: Date.now(), items };

	storeSnapshot(s);
	saved.value = s;
	await compareNow();
	emit('saved', s);
}

async function compareNow() {
	const cur = await gatherCurrentItems();
	const s = saved.value;
	const d: Diff = { absent: [], added: [], changed: [] };

	if (!s) {
		diff.value = d;
		emit('diff', d);

		return d;
	}

	const key = (x: SnapItem) => `${x.category}::${x.name}`.toLowerCase();

	const savedMap = new Map<string, SnapItem>(s.items.map((it) => [key(it), it]));
	const curMap = new Map<string, SnapItem>(cur.map((it) => [key(it), it]));

	for (const [k, prev] of savedMap.entries()) {
		if (!curMap.has(k)) {
			d.absent.push(prev);
		}
	}

	for (const [k, now] of curMap.entries()) {
		if (!savedMap.has(k)) {
			d.added.push(now);
		}
	}

	for (const [k, now] of curMap.entries()) {
		const prev = savedMap.get(k);

		if (prev && (prev.serial || '') !== (now.serial || '')) {
			d.changed.push({ prev, now });
		}
	}

	diff.value = d;
	emit('diff', d);

	return d;
}

function togglePanel() {
	panelOpen.value = !panelOpen.value;
}

function toggleSnapPanel() {
	snapPanelOpen.value = !snapPanelOpen.value;
}

/* ============ 计算：按分类分组的快照清单 ============ */
const groupedSnapshot = computed<Record<string, SnapItem[]>>(() => {
	const s = saved.value;

	if (!s?.items?.length) {
		return {};
	}

	const groups: Record<string, SnapItem[]> = {};

	for (const it of s.items) {
		(groups[it.category] = groups[it.category] || []).push(it);
	}

	return groups;
});

/* ============ 生命周期 ============ */
onMounted(async () => {
	saved.value = loadSnapshot();

	if (props.autoCompareOnMount !== false) {
		await compareNow();
	}

	window.addEventListener('keydown', onKey);
});

function onKey(e: KeyboardEvent) {
	const isSaveKey = e.key.toLowerCase() === 's';
	const hasModifier = e.ctrlKey || e.metaKey || !e.altKey;

	if (isSaveKey && hasModifier) {
		e.preventDefault();
		saveSnapshot();
	}
}

defineExpose({ saveSnapshot, compareNow });
</script>

<style scoped>
.snapshot-entry {
	position: absolute;
	left: 12px;
	bottom: 16px;
	z-index: 102;
	pointer-events: auto;
	user-select: none;
}

.sp-toolbar {
	display: flex;
	gap: 8px;
}

.sp-btn {
	appearance: none;
	border: 1px solid transparent;
	padding: 8px 12px;
	border-radius: 10px;
	font-size: 12px;
	font-weight: 600;
	letter-spacing: .2px;
	cursor: pointer;
	transition: all .18s ease;
	box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

/* 保存快照 */
.sp-btn--primary {
	background: #1677ff;
	color: #fff;
	border-color: #1677ff;
}

.sp-btn--primary:hover {
	background: #0958d9;
	border-color: #0958d9;
	box-shadow: 0 4px 12px rgba(22, 119, 255, .35);
}

.sp-btn--primary:active {
	transform: translateY(1px);
}

/* 查看差异/快照 */
.sp-btn--secondary {
	background: #f5f5f5;
	color: #262626;
	border-color: #d9d9d9;
}

.sp-btn--secondary:hover {
	background: #e6f4ff;
	border-color: #91caff;
	box-shadow: 0 4px 10px rgba(145, 202, 255, .35);
}

.sp-btn--secondary:active {
	transform: translateY(1px);
}

.sp-btn:disabled {
	background: #f0f0f0;
	color: #bfbfbf;
	border-color: #e5e5e5;
	cursor: not-allowed;
	box-shadow: none;
}

.sp-badge {
	display: inline-block;
	margin-left: 6px;
	padding: 0 6px;
	font-size: 11px;
	border-radius: 999px;
	background: #ff4d4f;
	color: #fff;
}

/* 面板通用样式 */
.sp-panel {
	margin-top: 10px;
	width: 360px;
	max-height: 46vh;
	overflow: auto;
	border-radius: 12px;
	background: rgba(0, 0, 0, 0.7);
	color: #fff;
	box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
}

.sp-header {
	position: sticky;
	top: 0;
	background: rgba(0, 0, 0, 0.8);
	display: flex;
	align-items: center;
	gap: 8px;
	padding: 10px 12px;
	border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.sp-title {
	font-weight: 700;
}

.sp-subtitle {
	opacity: 0.75;
	font-size: 12px;
}

.sp-close {
	margin-left: auto;
	background: transparent;
	border: none;
	color: #fff;
	font-size: 18px;
	cursor: pointer;
}

.sp-section {
	padding: 10px 12px;
}

.sp-section+.sp-section {
	border-top: 1px dashed rgba(255, 255, 255, 0.12);
}

.sp-section-title {
	font-weight: 700;
	margin-bottom: 6px;
}

.sp-list {
	list-style: none;
	margin: 0;
	padding: 0;
}

.sp-list li {
	display: grid;
	grid-template-columns: 70px 1fr auto;
	gap: 8px;
	padding: 6px 0;
	align-items: center;
}

.sp-cat {
	opacity: 0.85;
	font-size: 12px;
}

.sp-name {
	font-weight: 600;
}

.sp-sn {
	opacity: 0.8;
	font-size: 12px;
	white-space: nowrap;
}

.sp-empty {
	padding: 16px 12px;
	opacity: 0.9;
	font-size: 13px;
}
</style>
