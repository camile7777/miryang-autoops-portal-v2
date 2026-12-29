import React, { useEffect, useMemo, useState } from "react";
import {
  Search,
  Home,
  Package,
  Database,
  Truck,
  ArrowLeftRight,
  Settings,
  AlertTriangle,
  GraduationCap,
  Bookmark,
  ChevronRight,
  ChevronDown,
  FileText,
  ClipboardList,
  ArrowRight,
  ArrowLeft,
  Star,
  X,
  Pencil,
  Play,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Monitor,
  User,
  Globe2,
  Languages,
  ShieldCheck,
  Clock,
  Printer,
  Save,
  Plus,
  Trash2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/* ---------------- i18n helper ---------------- */
function t(lang, zh, ko, en) {
  if (lang === "zh" || lang === "both") return zh;
  if (lang === "ko") return ko;
  return en || ko;
}
/* Bilingual label: zh on first line, ko second (used by flow nodes). */
function biTitle(lang, zh, ko, en) {
  if (lang === "both" && zh && ko && zh !== ko) return [zh, ko];
  return [t(lang, zh || ko, ko, en || ko)];
}
/* Pick a trilingual field from an item/step: pick(lang, item, "title")
   reads titleZh/titleKo/titleEn; English falls back to Korean, then Chinese. */
function pick(lang, obj, base) {
  if (!obj) return "";
  if (lang === "zh" || lang === "both") return obj[base + "Zh"] || obj[base + "Ko"] || "";
  if (lang === "ko") return obj[base + "Ko"] || obj[base + "Zh"] || "";
  return obj[base + "En"] || obj[base + "Ko"] || obj[base + "Zh"] || "";
}
function stepTitle(lang, st) {
  if (!st) return "";
  if (lang === "zh" || lang === "both") return st.zh || st.ko || "";
  if (lang === "ko") return st.ko || st.zh || "";
  return st.en || st.ko || st.zh || "";
}
function stepDesc(lang, st) {
  if (!st) return "";
  if (lang === "zh" || lang === "both") return st.dzh || st.dko || "";
  if (lang === "ko") return st.dko || st.dzh || "";
  return st.den || st.dko || st.dzh || "";
}
function stepNote(lang, st) {
  if (!st) return "";
  if (lang === "zh" || lang === "both") return st.noteZh || "";
  if (lang === "ko") return st.noteKo || "";
  return st.noteEn || st.noteKo || "";
}

const languages = [
  { key: "ko", label: "한국어", short: "한" },
  { key: "zh", label: "中文", short: "中" },
  { key: "en", label: "English", short: "EN" },
  { key: "both", label: "中文+한국어", short: "双语" },
];

/* ---------------- categories ---------------- */
const categories = [
  { key: "all", ko: "전체", zh: "全部", en: "All", icon: Home },
  { key: "overall", ko: "전체 업무 프로세스", zh: "整体业务流程", en: "Overall Process", icon: ClipboardList },
  { key: "inbound", ko: "입고관리", zh: "入库管理", en: "Inbound", icon: Package },
  { key: "inventory", ko: "재고관리", zh: "库存管理", en: "Inventory", icon: Database },
  { key: "outbound", ko: "출고관리", zh: "出库管理", en: "Outbound", icon: Truck },
  { key: "transfer", ko: "이송", zh: "移送", en: "Transfer", icon: ArrowLeftRight },
  { key: "operation", ko: "운영 프로세스", zh: "运营流程", en: "Operations", icon: Settings },
  { key: "error", ko: "오류 대응", zh: "异常处理", en: "Error Handling", icon: AlertTriangle },
  { key: "system", ko: "시스템관리", zh: "系统管理", en: "System", icon: Monitor },
  { key: "training", ko: "교육 자료", zh: "培训资料", en: "Training", icon: GraduationCap },
];

/* ---------------- SOP step builder ---------------- */
// Standard WMS menu-path steps: WMS 시스템 → 메뉴 → 화면 → actions
function wmsSteps(menu, screen, actions) {
  return [
    {
      ko: "WMS 시스템",
      zh: "WMS 系统",
      dko: "WMS 시스템 기준으로 다음 메뉴 경로를 확인합니다.",
      dzh: "以 WMS 系统为准，确认下一步的菜单路径。",
    },
    {
      ko: menu[0],
      zh: menu[1],
      dko: `${menu[0]} 메뉴로 이동합니다.`,
      dzh: `进入${menu[1]}菜单。`,
    },
    {
      ko: screen[0],
      zh: screen[1],
      dko: `${screen[0]} 화면을 엽니다.`,
      dzh: `打开${screen[1]}画面。`,
    },
    ...actions.map((a) => ({ ko: a[0], zh: a[1], dko: a[2], dzh: a[3] })),
  ];
}

/* ---------------- SOP data ---------------- */
const sopItems = [
  /* ===== 전체 업무 프로세스: 자싱공장 ===== */
  {
    code: "JX01",
    titleKo: "자싱공장 완제품 생산 및 CDC 출고 프로세스",
    titleZh: "嘉兴工厂成品生产及CDC出库全流程",
    titleEn: "Jiaxing Plant Finished-Goods Production & CDC Outbound Process",
    category: "overall",
    centerKo: "자싱공장 (삼양식품)",
    centerZh: "嘉兴工厂（三养食品）",
    centerEn: "Jiaxing Plant (Samyang Foods)",
    revised: "2026.12.29",
    scopeKo: "자싱공장 완제품 생산부터 자싱 CDC 출고까지 전체 업무 흐름. SAP / MES / WMS / WCS 연계.",
    scopeZh: "嘉兴工厂成品生产至嘉兴CDC出库的整体业务流程，涉及 SAP / MES / WMS / WCS。",
    scopeEn: "End-to-end flow from finished-goods production at the Jiaxing plant to CDC outbound, across SAP / MES / WMS / WCS.",
    descKo: "상해법인 PO부터 CDC 운송까지 단계별 시스템과 담당 업무 확인용 전체 프로세스. 현장 학습 내용(오픈 준비, 통합 테스트, 품질재고 통제, 교육) 포함. 세부 규칙은 현장 확인 후 편집 가능.",
    descZh: "从上海法人PO到CDC运输的整体流程，用于确认各阶段系统与负责业务；含现场学习内容（开仓准备、集成测试、质量库存控制、培训）。具体规则经现场确认后可编辑。",
    descEn: "Overall process from the Shanghai entity PO to CDC transport, for checking each stage's system and owner; includes on-site learning (opening prep, integration testing, quality-stock control, training). Detailed rules stay editable after field confirmation.",
    cautionKo: "품질검수 기간은 예시이며 실제 출고 가능 시점은 품질검수 결과에 따름. 동결재고는 정상 출고 할당 불가. WCS 강제출고 금지 기준 준수.",
    cautionZh: "质量检验周期为示例，实际放行以质量检验结果为准；冻结库存不可进行正常出库分配；遵守 WCS 禁止强制出库基准。",
    cautionEn: "QC duration is an example; release follows QC results. Frozen stock cannot be allocated for normal outbound. Follow the WCS no-forced-outbound rule.",
    tags: ["자싱공장", "CDC", "전체 프로세스", "嘉兴工厂", "Jiaxing"],
    qcTimeline: [
      { date: "12/21", day: "D+0", zh: "生产完成、冻结库存（首次生产入库）", ko: "생산 완료 및 동결재고 (첫 생산입고)", en: "Production complete, frozen stock (first production inbound)" },
      { date: "12/22", day: "D+1", zh: "质量检验中", ko: "품질검수 진행", en: "QC in progress" },
      { date: "12/23", day: "D+2", zh: "质量检验中（竣工阶段）", ko: "품질검수 진행 (준공 단계)", en: "QC in progress (completion-ceremony stage)" },
      { date: "12/24", day: "D+3", zh: "预计质检放行", ko: "품질검수 완료 예정", en: "QC release expected" },
    ],
    stateChainZh: "生产完成 → 冻结库存 → 质量检验 → 可用库存 → 已分配库存 → 出库作业 → 出库完成",
    stateChainKo: "생산 완료 → 동결재고 → 품질검수 → 가용재고 → 할당재고 → 출고작업 → 출고완료",
    stateChainEn: "Production complete → Frozen → QC → Available → Allocated → Outbound work → Shipment complete",
    /* On-site learning notes (editable; unconfirmed rules are not verified rules) */
    fieldNotes: [
      {
        titleZh: "开仓准备与现场运营设计", titleKo: "오픈 준비 및 현장 운영 설계", titleEn: "Opening Prep & Site Operations Design",
        lines: [
          { zh: "开仓前现场检查与运营计划制定支持", ko: "오픈 전 현장 점검 및 운영계획 수립 지원", en: "Pre-opening site checks and operations-plan support" },
          { zh: "月台防撞设施布置、叉车机型与作业动线、车辆进出/靠台动线确认", ko: "도크 충돌 방지시설 배치, 지게차 기종·작업 동선, 차량 진입·접안 동선 확인", en: "Dock collision-prevention layout, forklift types/work routes, vehicle entry and docking routes" },
          { zh: "共享密阳开仓检查表，整理 WBS、日程与各部门 R&R", ko: "밀양 오픈 체크리스트 공유, WBS·일정·부서별 R&R 정리", en: "Share the Miryang opening checklist; organise WBS, schedule and department R&R" },
        ],
      },
      {
        titleZh: "WMS/WCS 集成测试与问题管理", titleKo: "WMS/WCS 통합 테스트 및 이슈 관리", titleEn: "WMS/WCS Integration Testing & Issue Management",
        lines: [
          { zh: "参与 WMS/WCS 出库集成测试，确认系统错误、拣货单、输送线与传感器设定问题", ko: "WMS/WCS 출고 통합 테스트 참여, 시스템 오류·피킹리스트·컨베이어·센서 설정 이슈 확인", en: "Join WMS/WCS outbound integration tests; check system errors, picking lists, conveyor/sensor settings" },
          { zh: "WCS 功能检查、问题清单整理、系统/设备改善事项确认", ko: "WCS 기능 점검, 이슈 목록 정리, 시스템·설비 개선 사항 확인", en: "Check WCS functions, maintain the issue list, confirm system/equipment improvements" },
          { zh: "以密阳运营基准进行 WMS 货位/作业流程培训，LOAD、DAMAGE 等现场管理与待检货位登记基准建立支持", ko: "밀양 운영 기준 WMS 로케이션·작업 절차 교육, LOAD·DAMAGE 현장 관리 및 검수대기 로케이션 등록 기준 정립 지원", en: "Train WMS location/procedures on Miryang standards; support LOAD/DAMAGE control and inspection-waiting location registration" },
        ],
      },
      {
        titleZh: "质量库存控制与运营改善", titleKo: "품질재고 통제 및 운영 개선", titleEn: "Quality-Stock Control & Operations Improvement",
        lines: [
          { zh: "质量库存对提前调度/分配与出库提前期的影响确认，预作业与质量放行方案研讨支持", ko: "품질재고가 사전 배차·할당 및 출고 리드타임에 미치는 영향 확인, 사전작업·품질 해제 방안 검토 지원", en: "Assess quality-stock impact on pre-dispatch/allocation and outbound lead time; review pre-work and quality-release options" },
          { zh: "通过 WMS 库存移动/状态转换控制质量库存；建立 WCS 禁止强制出库基准", ko: "WMS 재고이동·상태 전환으로 품질재고 통제, WCS 강제출고 금지 기준 정립", en: "Control quality stock via WMS stock movement/status change; set the WCS no-forced-outbound rule" },
          { zh: "一键直装车（원터치 직상차）改善方案制定参与（待现场验证）", ko: "원터치 직상차 개선안 수립 참여 (현장 검증 필요)", en: "One-touch direct-loading improvement proposal (to be field-verified)" },
        ],
      },
      {
        titleZh: "生产开始与现场运营支持", titleKo: "생산 개시 및 현장 운영 지원", titleEn: "Production Start & Site Operations Support",
        lines: [
          { zh: "12/21 首次生产入库、12/23 竣工阶段运营支持；生产入库全过程分阶段检查与改善参与", ko: "12/21 첫 생산입고, 12/23 준공 단계 운영 지원; 생산입고 전 과정 단계별 검토·개선 참여", en: "Support first production inbound on 12/21 and the completion stage on 12/23; stage-by-stage production-inbound review" },
          { zh: "SAP/WMS 数据核对、reject 分类、货位/库存调整、半成品·辅料入库与上架、盘点准备支持", ko: "SAP/WMS 데이터 대조, 리젝트 분류, 로케이션·재고 조정, 반제품·부자재 입고·적치, 실사 준비 지원", en: "SAP/WMS data reconciliation, reject classification, location/stock adjustment, semi-finished/raw-material inbound, stocktake prep" },
        ],
      },
      {
        titleZh: "标准化与现场培训", titleKo: "표준화 및 현장 교육", titleEn: "Standardisation & Site Training",
        lines: [
          { zh: "整理中韩双语 SOP 与日报格式；参与 ASN、采购入库、出库、WMS 盘点/PDA、系统接口、库存差异处理培训", ko: "한·중 SOP 및 일일보고 양식 정리; ASN·구매입고·출고·WMS 실사/PDA·시스템 인터페이스·재고 차이 처리 교육 참여", en: "Prepare bilingual SOPs and daily-report formats; train ASN, purchase inbound, outbound, WMS stocktake/PDA, interfaces, stock discrepancies" },
          { zh: "法人间 PO/SO/DO、生产入库、交货拆分、Wave、分配、拣选/检验、装车/出库确认、CDC 入库全流程整理，系统与部门间衔接及 R&R 确认", ko: "법인 간 PO/SO/DO, 생산입고, 납품 분할, Wave, 할당, 피킹·검수, 상차·출고 확정, CDC 입고 전 과정 정리 및 R&R 확인", en: "Define the full flow: inter-entity PO/SO/DO, production inbound, delivery split, Wave, allocation, picking/inspection, loading/outbound confirmation, CDC inbound; confirm system/department links and R&R" },
        ],
      },
    ],
    steps: [
      { ko: "PO 생성", zh: "PO生成", en: "PO Creation", sys: "SAP", dko: "상해법인에서 구매 수요를 기준으로 PO를 생성하여 자싱공장에 구매 요청.", dzh: "上海三养食品法人根据采购需求生成PO，向嘉兴工厂下达采购订单。", den: "Shanghai entity creates a PO from purchasing demand and requests supply from the Jiaxing plant.", noteZh: "法人间业务：PO 为后续 SO/生产/交货的依据（触发条件待确认，可编辑）", noteKo: "법인 간 업무: PO는 SO·생산·납품의 기준 (트리거 조건 확인 필요, 편집 가능)", noteEn: "Inter-entity: the PO drives SO/production/delivery (trigger to confirm, editable)" },
      { ko: "SO 생성", zh: "SO生成", en: "SO Creation", sys: "SAP", dko: "상해법인 PO를 기준으로 자싱공장 SO 생성 및 생산·납품 업무 진행.", dzh: "嘉兴工厂根据上海法人PO生成对应SO，作为后续生产及交货业务的依据。", den: "Jiaxing plant creates the matching SO from the Shanghai PO as the basis for production and delivery." },
      { ko: "완제품 생산", zh: "成品生产", en: "Finished-Goods Production", sys: "MES", dko: "생산계획에 따라 완제품 생산 및 품목, LOT, 제조일자 등 생산실적 정보 생성.", dzh: "嘉兴工厂根据生产计划进行成品生产，生成生产实绩及相关商品、批次、生产日期信息。", den: "Produce finished goods per plan; MES generates item, LOT and production-date results.", noteZh: "12/21 首次生产；生产入库全过程分阶段检查", noteKo: "12/21 첫 생산; 생산입고 전 과정 단계별 검토", noteEn: "First production 12/21; stage-by-stage production-inbound review" },
      { ko: "자동창고 입고", zh: "自动化仓库入库", en: "Automated Warehouse Inbound", sys: "WMS/WCS", dko: "생산 완료된 완제품 PLT를 자동창고로 이송하여 입고 및 로케이션 적치 진행.", dzh: "生产完成的成品托盘进入自动化仓库，通过自动化设备完成搬运及货位存储。", den: "Finished pallets move into the automated warehouse for putaway by automation equipment.", noteZh: "半成品·辅料入库与上架、货位调整、reject 分类在此阶段并行确认", noteKo: "반제품·부자재 입고·적치, 로케이션 조정, 리젝트 분류 병행 확인", noteEn: "Semi-finished/raw-material inbound, location adjustment and reject classification checked in parallel" },
      { ko: "동결재고", zh: "冻结库存", en: "Frozen Stock", sys: "품질검수", dko: "생산 완료 후 품질검수 단계로 전환하며, 품질검수 중인 재고는 동결재고로 관리. 정상 출고 할당 불가.", dzh: "生产完成后进入质量检验阶段，库存处于冻结状态，不能作为正常销售出库的可用库存进行分配。", den: "After production, stock enters QC as frozen stock and cannot be allocated for normal outbound.", noteZh: "质量库存影响提前调度/分配与出库提前期，需提前确认", noteKo: "품질재고는 사전 배차·할당과 출고 리드타임에 영향, 사전 확인 필요", noteEn: "Quality stock affects pre-dispatch/allocation and lead time — check early" },
      { ko: "품질검수", zh: "质量检验", en: "Quality Inspection", sys: "품질검수", dko: "약 3일간 품질검수 진행. 실제 출고 가능 시점은 품질검수 결과에 따름.", dzh: "质量检验周期约3天，实际放行时间以质量部门检验结果为准。", den: "QC takes about 3 days; actual release follows QC results." },
      { ko: "품질검수 완료", zh: "质检合格", en: "QC Passed", sys: "품질검수", dko: "품질검수 적합 판정 후 재고 출고 가능 처리.", dzh: "质量检验合格后进行库存放行处理。", den: "On QC pass, release the stock for outbound.", noteZh: "放行方案（预作业/质量解除）研讨中，以质量部门判定为准", noteKo: "해제 방안(사전작업·품질 해제) 검토 중, 품질 부서 판정 기준", noteEn: "Release options under review; QC department decision governs" },
      { ko: "가용재고 전환", zh: "可用库存转换", en: "Convert to Available Stock", sys: "WMS", dko: "동결재고를 가용재고로 전환하여 정상 출고 할당 가능.", dzh: "冻结库存转换为可用库存，可进行后续正常出库分配。", den: "Convert frozen stock to available stock for normal allocation.", noteZh: "通过 WMS 库存移动/状态转换控制质量库存；SAP/WMS 数据核对", noteKo: "WMS 재고이동·상태 전환으로 품질재고 통제; SAP/WMS 데이터 대조", noteEn: "Control via WMS movement/status change; reconcile SAP/WMS data" },
      { ko: "납품문서 생성", zh: "DO生成", en: "DO Creation", sys: "SAP", dko: "납품 요청에 따라 DO를 생성하여 출고 업무 진행.", dzh: "根据交货需求生成DO，作为后续出库作业依据。", den: "Create the DO from the delivery request as the outbound work basis.", noteZh: "DO 生成触发条件待确认，保持可编辑", noteKo: "DO 생성 트리거 조건 확인 필요, 편집 가능 상태 유지", noteEn: "DO trigger to confirm; keep editable" },
      { ko: "납품분할", zh: "交货单拆分", en: "Delivery Split", sys: "SAP", dko: "운송 수요 및 차량 적재 가능 수량에 따라 원 납품문서(대DO)를 분할 납품문서(소DO)로 분할.", dzh: "根据实际运输需求及车辆装载能力，将原始DO（大DO）拆分为多个分割DO（小DO）。", den: "Split the original DO into smaller DOs by transport demand and vehicle capacity." },
      { ko: "배차", zh: "车辆调度", en: "Vehicle Dispatch", sys: "WMS", dko: "분할 납품문서, 출고 수량 및 차량 정보를 기준으로 배차계획 수립.", dzh: "根据拆分后的DO、出库数量及车辆信息制定车辆调度计划。", den: "Plan dispatch from split DOs, outbound quantities and vehicle info.", noteZh: "车辆进出/靠台动线、月台防撞设施、叉车机型与作业动线需与现场一致", noteKo: "차량 진입·접안 동선, 도크 충돌 방지시설, 지게차 기종·작업 동선 현장 일치 확인", noteEn: "Match vehicle/docking routes, dock protection and forklift routes to the site layout" },
      { ko: "WAVE 할당", zh: "WAVE分配", en: "WAVE Allocation", sys: "WMS", dko: "배차계획 및 재고 할당 기준에 따라 WAVE 할당 및 출고 대상 PLT 확정.", dzh: "根据车辆调度计划及库存分配规则进行WAVE分配，确定出库目标托盘。", den: "Allocate by WAVE per dispatch plan and allocation rules; fix target pallets.", noteZh: "冻结/质量库存不可分配；分配失败时确认库存状态与分配条件", noteKo: "동결·품질재고 할당 불가; 실패 시 재고 상태·할당 조건 확인", noteEn: "Frozen/quality stock is not allocatable; on failure check stock status and conditions" },
      { ko: "출고지시", zh: "出库指示", en: "Outbound Instruction", sys: "WMS→WCS", dko: "WMS 출고지시 후 WCS로 출고 작업 정보 전송.", dzh: "执行出库指示，将出库作业任务传输至WCS。", den: "Send the outbound instruction from WMS to WCS.", noteZh: "集成测试确认项：系统错误、拣货单、输送线/传感器设定", noteKo: "통합 테스트 확인: 시스템 오류, 피킹리스트, 컨베이어·센서 설정", noteEn: "Integration-test checks: system errors, picking lists, conveyor/sensor settings" },
      { ko: "선피킹", zh: "预拣选", en: "Pre-Picking", sys: "WCS", dko: "출고 대상 PLT를 사전 반출하여 지정 출고 위치로 이송 및 차량 대기시간 최소화.", dzh: "提前取出目标托盘并输送至指定出库位置，减少车辆等待时间。", den: "Retrieve target pallets early to the outbound position to cut vehicle waiting.", noteZh: "WCS 禁止强制出库基准遵守；一键直装车改善案待验证", noteKo: "WCS 강제출고 금지 기준 준수; 원터치 직상차 개선안 검증 필요", noteEn: "Follow no-forced-outbound rule; one-touch direct loading to be verified" },
      { ko: "출고검수", zh: "出库检验", en: "Outbound Inspection", sys: "WMS", dko: "실물 PLT와 시스템 정보를 대조하여 품목코드, PLT ID, 제조일자, LOT 및 BOX 수량 확인.", dzh: "核对实物与系统信息，包括商品编码、托盘ID、生产日期、批次及BOX数量。", den: "Match physical pallets to system data: item code, PLT ID, production date, LOT, BOX qty.", noteZh: "LOAD、DAMAGE、待检货位等现场管理基准（密阳基准）", noteKo: "LOAD·DAMAGE·검수대기 로케이션 현장 관리 기준 (밀양 기준)", noteEn: "LOAD/DAMAGE and inspection-waiting location standards (Miryang baseline)" },
      { ko: "상차", zh: "装车", en: "Loading", sys: "현장", dko: "출고검수 완료 후 지게차를 이용하여 지정 차량에 완제품 PLT 상차.", dzh: "完成出库检验后，由叉车将成品托盘装载至指定车辆。", den: "After inspection, load finished pallets onto the assigned vehicle by forklift." },
      { ko: "출고완료", zh: "出库完成", en: "Shipment Complete", sys: "WMS", dko: "실제 상차 수량 확인 및 시스템 출고 완료 처리.", dzh: "确认实际装车数量，完成系统出库处理。", den: "Confirm loaded quantity and complete outbound in the system.", noteZh: "日报格式与中韩双语 SOP 同步更新", noteKo: "일일보고 양식 및 한·중 SOP 동기화", noteEn: "Keep daily-report format and bilingual SOPs in sync" },
      { ko: "CDC 운송", zh: "CDC运输", en: "CDC Transport", sys: "현장", dko: "자싱공장 출고 완료 후 완제품을 자싱 CDC 창고로 운송.", dzh: "车辆从嘉兴工厂出发，将成品运输至嘉兴CDC仓库。", den: "Transport finished goods from the Jiaxing plant to the Jiaxing CDC.", noteZh: "CDC 入库衔接（ASN/入库确认）待现场确认后补充", noteKo: "CDC 입고 연계(ASN·입고 확인)는 현장 확인 후 보완", noteEn: "CDC inbound link (ASN/receiving) to add after field confirmation" },
      { ko: "품질검수 미완료", zh: "质量检验未完成", en: "QC Not Complete", sys: "품질검수", exc: true, excFor: 6, dko: "동결재고 유지 및 품질검수 완료 대기.", dzh: "维持冻结库存，等待质量检验完成。", den: "Keep stock frozen and wait for QC completion." },
      { ko: "품질검수 부적합", zh: "质量检验不合格", en: "QC Failed", sys: "품질검수", exc: true, excFor: 7, dko: "정상 출고 제한 및 품질 담당부서 처리 대기.", dzh: "禁止正常出库，等待质量部门处理。", den: "Block normal outbound; wait for quality department handling." },
      { ko: "가용재고 부족", zh: "可用库存不足", en: "Insufficient Available Stock", sys: "WMS", exc: true, excFor: 8, dko: "가용재고 및 오더 수량 확인 후 출고계획 조정.", dzh: "确认库存及订单数量，调整出库计划。", den: "Check available stock and order qty, then adjust the outbound plan." },
      { ko: "WAVE 할당 실패", zh: "WAVE分配失败", en: "WAVE Allocation Failed", sys: "WMS", exc: true, excFor: 12, dko: "재고 상태, 오더 및 할당 조건 확인 후 재할당.", dzh: "检查库存状态、订单及分配条件，处理后重新分配。", den: "Check stock status, order and allocation conditions, then re-allocate." },
      { ko: "출고검수 불일치", zh: "出库检验不一致", en: "Inspection Mismatch", sys: "WMS", exc: true, excFor: 15, dko: "상차 중단 후 PLT ID, 품목, 제조일자 및 수량 재확인.", dzh: "暂停装车，重新核对托盘ID、商品、生产日期及数量。", den: "Stop loading; re-check PLT ID, item, production date and quantity." },
      { ko: "상차 수량 불일치", zh: "装车数量不一致", en: "Loaded Qty Mismatch", sys: "WMS", exc: true, excFor: 17, dko: "출고완료 처리 중단 및 실제 상차 수량 재확인.", dzh: "暂停出库完成处理，核对实际装载数量。", den: "Hold shipment completion; re-check the actual loaded quantity." },
    ],
  },
  /* ===== 입고관리 ===== */
  {
    code: "GR01",
    titleKo: "입고 확정",
    titleZh: "入库确认",
    category: "inbound",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.07.22",
    scopeKo: "밀양 자동화센터 전 입고 담당자",
    scopeZh: "密阳自动化中心全体入库担当",
    descKo: "입고 오더를 확인하고 입고를 확정하는 절차입니다.",
    descZh: "确认入库订单并完成入库确认的流程。",
    cautionKo: "확정 전에 오더번호와 수량을 실물과 대조하세요.",
    cautionZh: "确认前请将订单号和数量与实物核对。",
    steps: wmsSteps(["입고관리(물류)", "入库管理(物流)"], ["[GR01] 입고 확정", "[GR01] 入库确认"], [
      ["오더번호 확인", "确认订单号", "입고 오더번호를 확인합니다.", "确认入库订单号。"],
      ["조회", "查询", "오더번호로 조회하여 입고 내역을 확인합니다.", "按订单号查询，确认入库明细。"],
      ["확정", "确认", "수량과 상태를 확인한 뒤 확정합니다.", "确认数量和状态后点击确认。"],
    ]),
  },
  {
    code: "AS11",
    titleKo: "입고예정 생성(부자재)",
    titleZh: "入库预定生成(辅料)",
    category: "inbound",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.07.21",
    scopeKo: "밀양 자동화센터 전 입고 담당자",
    scopeZh: "密阳自动化中心全体入库担当",
    descKo: "부자재 입고예정을 생성하는 절차입니다.",
    descZh: "生成辅料入库预定的流程。",
    cautionKo: "부자재 코드와 예정 수량을 다시 확인하세요.",
    cautionZh: "请再次确认辅料代码和预定数量。",
    steps: wmsSteps(["입고관리(물류)", "入库管理(物流)"], ["[AS11] 입고예정 생성(부자재)", "[AS11] 入库预定生成(辅料)"], [
      ["입고예정 정보 입력", "录入入库预定信息", "거래선, 자재, 예정 수량을 입력합니다.", "录入客户、物料和预定数量。"],
      ["저장", "保存", "입력 내용을 확인한 뒤 저장합니다.", "确认录入内容后保存。"],
      ["생성 확인", "确认生成", "입고예정 번호가 생성되었는지 확인합니다.", "确认入库预定编号已生成。"],
    ]),
  },
  {
    code: "GR12",
    titleKo: "WCS생산입고실적 조정",
    titleZh: "WCS生产入库实绩调整",
    category: "inbound",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.07.21",
    scopeKo: "밀양 자동화센터 전 입고 담당자",
    scopeZh: "密阳自动化中心全体入库担当",
    descKo: "WCS 생산입고 실적을 조정하는 절차입니다.",
    descZh: "调整 WCS 生产入库实绩的流程。",
    cautionKo: "조정 전후 수량을 기록으로 남기세요.",
    cautionZh: "请记录调整前后的数量。",
    steps: wmsSteps(["입고관리(물류)", "入库管理(物流)"], ["[GR12] WCS생산입고실적 조정", "[GR12] WCS生产入库实绩调整"], [
      ["실적 조회", "查询实绩", "조정 대상 생산입고 실적을 조회합니다.", "查询要调整的生产入库实绩。"],
      ["수량 조정", "调整数量", "실물 확인 후 조정 수량을 입력합니다.", "确认实物后录入调整数量。"],
      ["저장 및 확인", "保存并确认", "저장 후 반영 결과를 확인합니다.", "保存后确认反映结果。"],
    ]),
  },
  {
    code: "GR09",
    titleKo: "입고이력 조회",
    titleZh: "入库履历查询",
    category: "inbound",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.07.21",
    scopeKo: "밀양 자동화센터 전 입고 담당자",
    scopeZh: "密阳自动化中心全体入库担当",
    descKo: "입고 이력을 조회하는 절차입니다.",
    descZh: "查询入库履历的流程。",
    cautionKo: "조회 기간을 정확히 설정하세요.",
    cautionZh: "请准确设置查询期间。",
    steps: wmsSteps(["입고관리(물류)", "入库管理(物流)"], ["[GR09] 입고이력 조회", "[GR09] 入库履历查询"], [
      ["조회 조건 입력", "录入查询条件", "기간, 오더번호 등 조회 조건을 입력합니다.", "录入期间、订单号等查询条件。"],
      ["조회", "查询", "조회 버튼을 눌러 이력을 확인합니다.", "点击查询按钮确认履历。"],
    ]),
  },
  {
    code: "AS03",
    titleKo: "입고검수 입력",
    titleZh: "入库检收录入",
    category: "inbound",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.07.21",
    scopeKo: "밀양 자동화센터 전 입고 담당자",
    scopeZh: "密阳自动化中心全体入库担当",
    descKo: "입고 검수 결과를 입력하는 절차입니다.",
    descZh: "录入入库检收结果的流程。",
    cautionKo: "검수 수량은 실물 기준으로 입력하세요.",
    cautionZh: "检收数量请以实物为准录入。",
    steps: wmsSteps(["입고관리(물류)", "入库管理(物流)"], ["[AS03] 입고검수 입력", "[AS03] 入库检收录入"], [
      ["입고 건 조회", "查询入库件", "검수 대상 입고 건을 조회합니다.", "查询要检收的入库件。"],
      ["검수 수량 입력", "录入检收数量", "실물 검수 수량을 입력합니다.", "录入实物检收数量。"],
      ["저장", "保存", "입력 후 저장하고 반영을 확인합니다.", "保存后确认已反映。"],
    ]),
  },
  {
    code: "AS02",
    titleKo: "입고예정 삭제",
    titleZh: "入库预定删除",
    category: "inbound",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.07.21",
    scopeKo: "밀양 자동화센터 전 입고 담당자",
    scopeZh: "密阳自动化中心全体入库担当",
    descKo: "입고예정을 삭제하는 절차입니다.",
    descZh: "删除入库预定的流程。",
    cautionKo: "삭제 전 입고 진행 여부를 반드시 확인하세요.",
    cautionZh: "删除前务必确认是否已开始入库。",
    steps: wmsSteps(["입고관리(물류)", "入库管理(物流)"], ["[AS02] 입고예정 삭제", "[AS02] 入库预定删除"], [
      ["삭제 대상 조회", "查询删除对象", "삭제할 입고예정을 조회합니다.", "查询要删除的入库预定。"],
      ["진행 상태 확인", "确认进度状态", "입고가 진행되지 않았는지 확인합니다.", "确认尚未开始入库。"],
      ["삭제", "删除", "대상 행을 선택하고 삭제합니다.", "选择对象行并删除。"],
    ]),
  },
  {
    code: "AS01",
    titleKo: "입고예정 생성(원재품)",
    titleZh: "入库预定生成(原材料)",
    category: "inbound",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.07.21",
    scopeKo: "밀양 자동화센터 전 입고 담당자",
    scopeZh: "密阳自动化中心全体入库担当",
    descKo: "원재품 입고예정을 생성하는 절차입니다.",
    descZh: "生成原材料入库预定的流程。",
    cautionKo: "원재품 코드와 예정 수량을 다시 확인하세요.",
    cautionZh: "请再次确认原材料代码和预定数量。",
    steps: wmsSteps(["입고관리(물류)", "入库管理(物流)"], ["[AS01] 입고예정 생성(원재품)", "[AS01] 入库预定生成(原材料)"], [
      ["입고예정 정보 입력", "录入入库预定信息", "거래선, 자재, 예정 수량을 입력합니다.", "录入客户、物料和预定数量。"],
      ["저장", "保存", "입력 내용을 확인한 뒤 저장합니다.", "确认录入内容后保存。"],
      ["생성 확인", "确认生成", "입고예정 번호가 생성되었는지 확인합니다.", "确认入库预定编号已生成。"],
    ]),
  },
  {
    code: "OM01",
    titleKo: "입고오더 생성",
    titleZh: "入库订单生成",
    category: "inbound",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.07.21",
    scopeKo: "밀양 자동화센터 전 입고 담당자",
    scopeZh: "密阳自动化中心全体入库担当",
    descKo: "입고오더를 생성하는 절차입니다.",
    descZh: "生成入库订单的流程。",
    cautionKo: "오더 생성 후 입고예정과 연결되었는지 확인하세요.",
    cautionZh: "生成订单后确认是否已与入库预定关联。",
    steps: wmsSteps(["입고관리(물류)", "入库管理(物流)"], ["[OM01] 입고오더 생성", "[OM01] 入库订单生成"], [
      ["오더 정보 입력", "录入订单信息", "입고오더 정보를 입력합니다.", "录入入库订单信息。"],
      ["저장", "保存", "입력 내용을 확인한 뒤 저장합니다.", "确认录入内容后保存。"],
      ["생성 확인", "确认生成", "오더번호가 생성되었는지 확인합니다.", "确认订单号已生成。"],
    ]),
  },
  /* ===== 출고관리 ===== */
  {
    code: "WDL19",
    titleKo: "출고이력 상세조회",
    titleZh: "出库履历详细查询",
    category: "outbound",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.07.22",
    scopeKo: "밀양 자동화센터 전 출고 담당자",
    scopeZh: "密阳自动化中心全体出库担当",
    descKo: "출고내역조회보다 더 상세한 이력조회가 필요한 경우 사용 (단, 이미지 확인 불가).",
    descZh: "需要比出库明细查询更详细的履历时使用（但无法确认图片）。",
    cautionKo: "상세 이력에서는 출고 사진을 확인할 수 없습니다.",
    cautionZh: "详细履历中无法确认出库照片。",
    tags: ["출고관리", "WMS"],
    steps: wmsSteps(["출고관리(출하)", "出库管理(出货)"], ["[WDL19] 출고이력 상세조회", "[WDL19] 出库履历详细查询"], [
      ["조회 조건 입력", "录入查询条件", "기간, 오더번호 등 조회 조건을 입력합니다.", "录入期间、订单号等查询条件。"],
      ["조회", "查询", "조회 버튼을 눌러 상세 이력을 확인합니다.", "点击查询按钮确认详细履历。"],
    ]),
  },
  {
    code: "WDL09",
    titleKo: "출고내역조회",
    titleZh: "出库明细查询",
    category: "outbound",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.07.22",
    scopeKo: "밀양 자동화센터 전 출고 담당자",
    scopeZh: "密阳自动化中心全体出库担当",
    descKo: "출고된 간략한 이력 및 출고 사진 확인, 출고된 명세서(서류) 재발행 시 사용.",
    descZh: "确认出库简略履历及出库照片、重新发行出库明细书（文件）时使用。",
    cautionKo: "명세서 재발행 시 발행 구분(고객용/인수증/운임청구용)을 확인하세요.",
    cautionZh: "重新发行明细书时请确认发行区分（客户用/ 인수증/运费请求用）。",
    tags: ["출고관리", "WMS"],
    steps: wmsSteps(["출고관리(출하)", "出库管理(出货)"], ["[WDL09] 출고내역조회", "[WDL09] 出库明细查询"], [
      ["조회 조건 입력", "录入查询条件", "기간, 차량번호 등 조회 조건을 입력합니다.", "录入期间、车牌号等查询条件。"],
      ["조회", "查询", "조회 버튼을 눌러 출고 내역을 확인합니다.", "点击查询按钮确认出库明细。"],
      ["사진·명세서 확인", "确认照片和明细书", "출고 사진을 확인하고 필요 시 명세서를 재발행합니다.", "确认出库照片，需要时重新发行明细书。"],
    ]),
  },
  {
    code: "WDL07",
    titleKo: "출고완료",
    titleZh: "出库完成",
    category: "outbound",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.07.22",
    scopeKo: "밀양 자동화센터 전 출고 담당자",
    scopeZh: "密阳自动化中心全体出库担当",
    descKo: "피킹, 검수까지 완료된 출고유형에 대한 출고확정 시 사용.",
    descZh: "对已完成拣货、检收的出库类型进行出库确认时使用。",
    cautionKo: "출고완료 전에 오더수량과 검수수량이 일치하는지 반드시 확인하세요.",
    cautionZh: "出库完成前务必确认订单数量与检收数量一致。",
    tags: ["출고관리", "WMS", "출고완료"],
    hasSimulator: true,
    steps: wmsSteps(["출고관리(출하)", "出库管理(出货)"], ["[WDL07] 출고완료", "[WDL07] 出库完成"], [
      ["조회", "查询", "출고완료 대상 목록을 조회합니다.", "查询出库完成对象列表。"],
      ["수량 확인", "确认数量", "오더수량과 검수수량이 일치하는지 확인합니다.", "确认订单数量与检收数量是否一致。"],
      ["출고완료 처리", "出库完成处理", "대상 행을 선택하고 출고완료 버튼을 눌러 확정합니다.", "选择对象行，点击出库完成按钮确认。"],
    ]),
  },
  {
    code: "WDL77",
    titleKo: "피킹검수",
    titleZh: "拣货检收",
    category: "outbound",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.07.22",
    scopeKo: "밀양 자동화센터 전 출고 담당자",
    scopeZh: "密阳自动化中心全体出库担当",
    descKo: "피킹이 완료된 내역에 대한 검수 처리 시 사용.",
    descZh: "对已完成拣货的明细进行检收处理时使用。",
    cautionKo: "검수 수량이 피킹 수량과 다르면 원인을 먼저 확인하세요.",
    cautionZh: "检收数量与拣货数量不一致时请先确认原因。",
    tags: ["출고관리", "WMS"],
    steps: wmsSteps(["출고관리(출하)", "出库管理(出货)"], ["[WDL77] 피킹검수", "[WDL77] 拣货检收"], [
      ["검수 대상 조회", "查询检收对象", "피킹 완료 내역을 조회합니다.", "查询拣货完成明细。"],
      ["검수 수량 입력", "录入检收数量", "실물 검수 수량을 입력합니다.", "录入实物检收数量。"],
      ["검수 확정", "检收确认", "수량을 확인한 뒤 검수를 확정합니다.", "确认数量后确认检收。"],
    ]),
  },
  {
    code: "WDL16",
    titleKo: "피킹관리",
    titleZh: "拣货管理",
    category: "outbound",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.07.22",
    scopeKo: "밀양 자동화센터 전 출고 담당자",
    scopeZh: "密阳自动化中心全体出库担当",
    descKo: "할당된 오더 별 출고 지시 및 예약전송, 서류 발행 시 사용.",
    descZh: "按已分配订单进行出库指示、预约传送及文件发行时使用。",
    cautionKo: "출고 지시 전에 할당 수량을 확인하세요.",
    cautionZh: "出库指示前请确认分配数量。",
    tags: ["출고관리", "WMS", "WCS"],
    steps: wmsSteps(["출고관리(출하)", "出库管理(出货)"], ["[WDL16] 피킹관리", "[WDL16] 拣货管理"], [
      ["할당 오더 조회", "查询已分配订单", "할당된 오더를 조회합니다.", "查询已分配的订单。"],
      ["출고 지시", "出库指示", "오더 별로 출고 지시를 전송합니다.", "按订单传送出库指示。"],
      ["서류 발행", "发行文件", "필요한 서류를 발행합니다.", "发行所需文件。"],
    ]),
  },
  {
    code: "WDL26",
    titleKo: "자동창고 피킹관리",
    titleZh: "自动仓库拣货管理",
    category: "outbound",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.07.22",
    scopeKo: "밀양 자동화센터 전 출고 담당자",
    scopeZh: "密阳自动化中心全体出库担当",
    descKo: "할당된 오더 전체 출고 지시 및 예약 전송 시 사용.",
    descZh: "对已分配订单整体进行出库指示及预约传送时使用。",
    cautionKo: "전체 전송 전에 대상 오더 범위를 확인하세요.",
    cautionZh: "整体传送前请确认对象订单范围。",
    tags: ["출고관리", "WMS", "WCS"],
    steps: wmsSteps(["출고관리(출하)", "出库管理(出货)"], ["[WDL26] 자동창고 피킹관리", "[WDL26] 自动仓库拣货管理"], [
      ["할당 오더 조회", "查询已分配订单", "할당된 오더 전체를 조회합니다.", "查询全部已分配订单。"],
      ["전체 출고 지시", "整体出库指示", "오더 전체에 출고 지시를 전송합니다.", "对全部订单传送出库指示。"],
      ["예약 전송 확인", "确认预约传送", "예약 전송 결과를 확인합니다.", "确认预约传送结果。"],
    ]),
  },
  {
    code: "WDL04",
    titleKo: "WAVE 생성",
    titleZh: "WAVE生成",
    category: "outbound",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.07.22",
    scopeKo: "밀양 자동화센터 전 출고 담당자",
    scopeZh: "密阳自动化中心全体出库担当",
    descKo: "배차계획 생성 이후 할당 가능한 오더를 묶어 WAVE를 생성할 때 사용.",
    descZh: "配车计划生成后，将可分配订单合并生成 WAVE 时使用。",
    cautionKo: "WAVE 생성 전에 배차계획이 확정되었는지 확인하세요.",
    cautionZh: "生成 WAVE 前请确认配车计划已确定。",
    tags: ["출고관리", "WMS"],
    steps: wmsSteps(["출고관리(출하)", "出库管理(出货)"], ["[WDL04] WAVE 생성", "[WDL04] WAVE生成"], [
      ["대상 오더 조회", "查询对象订单", "할당 가능한 오더를 조회합니다.", "查询可分配的订单。"],
      ["WAVE 생성", "生成 WAVE", "오더를 선택하고 WAVE를 생성합니다.", "选择订单并生成 WAVE。"],
      ["생성 확인", "确认生成", "WAVE 번호가 생성되었는지 확인합니다.", "确认 WAVE 编号已生成。"],
    ]),
  },
  {
    code: "WDL98",
    titleKo: "배차등록(수출)",
    titleZh: "配车登记(出口)",
    category: "outbound",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.07.22",
    scopeKo: "밀양 자동화센터 전 출고 담당자",
    scopeZh: "密阳自动化中心全体出库担当",
    descKo: "수출 건의 배차를 등록하는 절차입니다.",
    descZh: "登记出口件配车的流程。",
    cautionKo: "수출 건은 국가별 조건과 서류를 함께 확인하세요.",
    cautionZh: "出口件请同时确认各国条件和文件。",
    tags: ["출고관리", "WMS", "수출"],
    steps: wmsSteps(["출고관리(출하)", "出库管理(出货)"], ["[WDL98] 배차등록(수출)", "[WDL98] 配车登记(出口)"], [
      ["배차 정보 입력", "录入配车信息", "차량, DOCK, 배차요청일자를 입력합니다.", "录入车辆、DOCK、配车请求日期。"],
      ["저장", "保存", "입력 내용을 확인한 뒤 저장합니다.", "确认录入内容后保存。"],
      ["등록 확인", "确认登记", "배차계획번호가 생성되었는지 확인합니다.", "确认配车计划编号已生成。"],
    ]),
  },
  /* ===== 오류 대응 (기존 문서 유지) ===== */
  {
    code: "ERR-01",
    titleKo: "NOREAD 발생 시 대응 방법",
    titleZh: "NOREAD 发生时对应方法",
    category: "error",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2025.05.20",
    scopeKo: "밀양 자동화센터 전 담당자",
    scopeZh: "密阳自动化中心全体担当",
    descKo: "라벨 NOREAD 발생 시 확인 순서와 대응 방법입니다.",
    descZh: "标签 NOREAD 发生时的确认顺序和对应方法。",
    cautionKo: "실물을 먼저 확인하고 시스템을 처리하세요.",
    cautionZh: "先确认实物，再处理系统。",
    tags: ["NOREAD", "라벨", "WCS"],
    steps: [
      { ko: "실물 확인", zh: "确认实物", dko: "해당 팔레트와 라벨 상태를 실물로 확인합니다.", dzh: "实物确认该托盘和标签状态。" },
      { ko: "라벨 재발행", zh: "重新发行标签", dko: "라벨을 재발행하고 재스캔합니다.", dzh: "重新发行标签并重新扫描。" },
      { ko: "시스템 처리", zh: "系统处理", dko: "WCS/WMS 상태를 확인하고 정상 흐름으로 복귀시킵니다.", dzh: "确认 WCS/WMS 状态并恢复正常流程。" },
      { ko: "기록", zh: "记录", dko: "원인, 조치, 결과를 기록합니다.", dzh: "记录原因、措施和结果。" },
    ],
  },
  {
    code: "ERR-02",
    titleKo: "WMS / WCS 불일치 대응 SOP",
    titleZh: "WMS / WCS 不同步对应 SOP",
    category: "error",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2025.05.18",
    scopeKo: "밀양 자동화센터 전 담당자",
    scopeZh: "密阳自动化中心全体担当",
    descKo: "WMS와 WCS 재고가 불일치할 때의 대응 절차입니다.",
    descZh: "WMS 与 WCS 库存不一致时的对应流程。",
    cautionKo: "재고이동 전에 양쪽 시스템 수량을 모두 확인하세요.",
    cautionZh: "库存移动前请确认两个系统的数量。",
    tags: ["WMS", "WCS", "재고이동"],
    steps: [
      { ko: "불일치 확인", zh: "确认不一致", dko: "WMS와 WCS의 재고 수량을 비교합니다.", dzh: "比较 WMS 与 WCS 的库存数量。" },
      { ko: "실물 확인", zh: "确认实物", dko: "현장 실물 수량을 확인합니다.", dzh: "确认现场实物数量。" },
      { ko: "재고 조정", zh: "库存调整", dko: "기준 시스템에 맞춰 재고를 조정합니다.", dzh: "按基准系统调整库存。" },
      { ko: "기록", zh: "记录", dko: "원인, 조치, 결과를 기록합니다.", dzh: "记录原因、措施和结果。" },
    ],
  },
  {
    code: "ERR-03",
    titleKo: "RGV 오류 코드 정리",
    titleZh: "RGV 错误代码整理",
    category: "error",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2025.05.14",
    scopeKo: "밀양 자동화센터 전 담당자",
    scopeZh: "密阳自动化中心全体担当",
    descKo: "RGV 오류 코드별 원인과 복구 절차입니다.",
    descZh: "按 RGV 错误代码整理原因和恢复流程。",
    cautionKo: "설비 오류는 안전 확인 후 조치하세요.",
    cautionZh: "设备错误请在确认安全后处理。",
    tags: ["RGV", "SITE141", "설비"],
    steps: [
      { ko: "오류 코드 확인", zh: "确认错误代码", dko: "발생한 오류 코드를 확인합니다.", dzh: "确认发生的错误代码。" },
      { ko: "안전 확인", zh: "确认安全", dko: "설비 주변 안전을 확인합니다.", dzh: "确认设备周边安全。" },
      { ko: "복구 조치", zh: "恢复措施", dko: "코드별 복구 절차를 수행합니다.", dzh: "执行各代码的恢复流程。" },
      { ko: "기록", zh: "记录", dko: "원인, 조치, 결과를 기록합니다.", dzh: "记录原因、措施和结果。" },
    ],
  },
  /* ===== 운영 프로세스 (기존 문서 유지) ===== */
  {
    code: "OP-01",
    titleKo: "입고 프로세스 AUTIN 작업 가이드",
    titleZh: "入库流程 AUTIN 操作指南",
    category: "operation",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2025.05.15",
    scopeKo: "밀양 자동화센터 전 입고 담당자",
    scopeZh: "密阳自动化中心全体入库担当",
    descKo: "AUTIN을 이용한 입고 작업 가이드입니다.",
    descZh: "使用 AUTIN 的入库操作指南。",
    cautionKo: "입고 전 라벨과 수량을 실물과 대조하세요.",
    cautionZh: "入库前请将标签和数量与实物核对。",
    tags: ["AUTIN", "입고", "WMS"],
    steps: [
      { ko: "입고 건 확인", zh: "确认入库件", dko: "입고 예정 건을 확인합니다.", dzh: "确认入库预定件。" },
      { ko: "AUTIN 스캔", zh: "AUTIN 扫描", dko: "라벨을 스캔하여 입고를 진행합니다.", dzh: "扫描标签进行入库。" },
      { ko: "입고 확정", zh: "入库确认", dko: "수량을 확인하고 입고를 확정합니다.", dzh: "确认数量并完成入库确认。" },
    ],
  },
  {
    code: "OP-02",
    titleKo: "공출고 처리 절차",
    titleZh: "공출고 处理流程",
    category: "operation",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2025.05.12",
    scopeKo: "밀양 자동화센터 전 출고 담당자",
    scopeZh: "密阳自动化中心全体出库担当",
    descKo: "공출고(공정 출고) 처리 절차입니다.",
    descZh: "工程出库处理流程。",
    cautionKo: "수동출고 시 사유를 반드시 기록하세요.",
    cautionZh: "手动出库时务必记录原因。",
    tags: ["공출고", "WCS", "수동출고"],
    steps: [
      { ko: "공출고 대상 확인", zh: "确认工程出库对象", dko: "공출고 대상 자재와 수량을 확인합니다.", dzh: "确认工程出库的物料和数量。" },
      { ko: "출고 처리", zh: "出库处理", dko: "WCS에서 공출고를 처리합니다.", dzh: "在 WCS 中处理工程出库。" },
      { ko: "기록", zh: "记录", dko: "사유와 결과를 기록합니다.", dzh: "记录原因和结果。" },
    ],
  },
  /* ---- added 2026-11-24 from PR Desk Smart SOP (sylogi2) ---- */
  {
    code: "SAP-01",
    titleKo: "출고 납품 삭제",
    titleZh: "出库交货删除",
    category: "system",
    centerKo: "공통",
    centerZh: "通用",
    revised: "2026.10.28",
    scopeKo: "밀양 자동화센터 시스템 담당자",
    scopeZh: "密阳自动化中心系统担当",
    descKo: "기 출고된 SAP 오더 삭제",
    descZh: "删除已出库的 SAP 订单",
    cautionKo: "삭제 전 운반비 문서, 선적문서, CY출고취소 순서를 먼저 확인하세요.",
    cautionZh: "删除前先确认运费单据、装运单据、CY出库取消的顺序。",
    tags: ["SAP", "ZSDR0230", "납품삭제"],
    steps: [
      { ko: "ZSDR0230", zh: "ZSDR0230", dko: "SAP ZSDR0230 화면을 엽니다.", dzh: "打开 SAP ZSDR0230 画面。" },
      { ko: "검색 조건값 넣기", zh: "输入查询条件", dko: "검색 조건값을 입력합니다.", dzh: "输入查询条件值。" },
      { ko: "PO번호 기준 정렬하여 해당 PO찾기", zh: "按 PO 编号排序查找对应 PO", dko: "PO번호 기준으로 정렬하여 해당 PO를 찾습니다.", dzh: "按 PO 编号排序，找到对应的 PO。" },
      { ko: "납품번호 복사", zh: "复制交货编号", dko: "납품번호를 복사합니다.", dzh: "复制交货编号。" },
      { ko: "뒤로가기 납품번호 붙여넣기", zh: "返回并粘贴交货编号", dko: "뒤로가기 후 납품번호를 붙여넣습니다.", dzh: "返回后粘贴交货编号。" },
      { ko: "운반비 문서 삭제", zh: "删除运费单据", dko: "[SAP] 운반비 문서 삭제 절차를 참고하여 삭제합니다.", dzh: "参照 [SAP] 运费单据删除流程进行删除。" },
      { ko: "선적문서 삭제", zh: "删除装运单据", dko: "[SAP] 선적 문서 삭제 절차를 참고하여 삭제합니다.", dzh: "参照 [SAP] 装运单据删除流程进行删除。" },
      { ko: "CY출고취소", zh: "CY出库取消", dko: "[SAP] CY출고 취소 절차를 참고하여 취소합니다.", dzh: "参照 [SAP] CY出库取消流程进行取消。" },
      { ko: "ZSDR0230", zh: "ZSDR0230", dko: "ZSDR0230으로 돌아갑니다.", dzh: "回到 ZSDR0230。" },
      { ko: "해당오더 재조회 후 납품번호 클릭", zh: "重新查询订单后点击交货编号", dko: "해당 오더를 재조회한 후 납품번호를 클릭합니다.", dzh: "重新查询该订单后点击交货编号。" },
      { ko: "휴지통 클릭", zh: "点击回收站图标", dko: "휴지통 아이콘을 클릭합니다.", dzh: "点击回收站图标。" },
      { ko: "완료", zh: "完成", dko: "삭제 완료를 확인합니다.", dzh: "确认删除完成。" },
    ],
  },
  {
    code: "SAP-02",
    titleKo: "CY출고 취소",
    titleZh: "CY出库取消",
    category: "system",
    centerKo: "공통",
    centerZh: "通用",
    revised: "2026.10.28",
    scopeKo: "밀양 자동화센터 시스템 담당자",
    scopeZh: "密阳自动化中心系统担当",
    descKo: "SAP CY출고 취소 절차입니다.",
    descZh: "SAP CY出库取消流程。",
    cautionKo: "취소 후 SAP 재고차이를 반드시 확인하세요.",
    cautionZh: "取消后务必确认 SAP 库存差异。",
    tags: ["SAP", "ZSDR0250", "CY출고"],
    steps: [
      { ko: "ZSDR0250", zh: "ZSDR0250", dko: "SAP ZSDR0250 화면을 엽니다.", dzh: "打开 SAP ZSDR0250 画面。" },
      { ko: "조건값 입력", zh: "输入条件值", dko: "1) 출하지점 : 1420 / 2) 납품문서 / 3) CY출고생성 체크", dzh: "1) 出货地点：1420 / 2) 交货单据 / 3) 勾选 CY出库生成" },
      { ko: "선택 후 CY출고취소", zh: "选择后取消 CY出库", dko: "선택 후 CY출고취소를 진행합니다.", dzh: "选择后进行 CY出库取消。" },
      { ko: "전기일 입력", zh: "输入过账日期", dko: "전기일을 입력합니다.", dzh: "输入过账日期。" },
      { ko: "확인", zh: "确认", dko: "SAP재고차이 확인", dzh: "确认 SAP 库存差异" },
    ],
  },
  {
    code: "SAP-03",
    titleKo: "선적 문서 삭제",
    titleZh: "装运单据删除",
    category: "system",
    centerKo: "공통",
    centerZh: "通用",
    revised: "2026.10.28",
    scopeKo: "밀양 자동화센터 시스템 담당자",
    scopeZh: "密阳自动化中心系统担当",
    descKo: "SAP 선적 문서 삭제 절차입니다.",
    descZh: "SAP 装运单据删除流程。",
    cautionKo: "별도 주의사항이 등록되지 않았습니다.",
    cautionZh: "暂无登记的注意事项。",
    tags: ["SAP", "ZSDR0230", "선적문서"],
    steps: [
      { ko: "ZSDR0230", zh: "ZSDR0230", dko: "SAP ZSDR0230 화면을 엽니다.", dzh: "打开 SAP ZSDR0230 画面。" },
      { ko: "조건값 입력 검색", zh: "输入条件值检索", dko: "조건값을 입력하여 검색합니다.", dzh: "输入条件值进行检索。" },
      { ko: "삭제 오더 체크 클릭", zh: "勾选要删除的订单", dko: "삭제할 오더를 체크합니다.", dzh: "勾选要删除的订单。" },
      { ko: "선적 문서 변경 클릭", zh: "点击装运单据变更", dko: "선적 문서 변경을 클릭합니다.", dzh: "点击装运单据变更。" },
      { ko: "휴지통 클릭", zh: "点击回收站图标", dko: "휴지통 아이콘을 클릭합니다.", dzh: "点击回收站图标。" },
      { ko: "완료", zh: "完成", dko: "삭제 완료를 확인합니다.", dzh: "确认删除完成。" },
    ],
  },
  {
    code: "SAP-04",
    titleKo: "운반비 문서 삭제",
    titleZh: "运费单据删除",
    category: "system",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.10.28",
    scopeKo: "밀양 자동화센터 시스템 담당자",
    scopeZh: "密阳自动化中心系统担当",
    descKo: "SAP 운반비 문서 삭제 절차입니다.",
    descZh: "SAP 运费单据删除流程。",
    cautionKo: "별도 주의사항이 등록되지 않았습니다.",
    cautionZh: "暂无登记的注意事项。",
    tags: ["SAP", "ZSDR0230", "운반비"],
    steps: [
      { ko: "ZSDR0230", zh: "ZSDR0230", dko: "SAP ZSDR0230 화면을 엽니다.", dzh: "打开 SAP ZSDR0230 画面。" },
      { ko: "조건값 입력 검색", zh: "输入条件值检索", dko: "필수입력 값 : 출하지점, 납품요청일", dzh: "必填项：出货地点、交货请求日" },
      { ko: "삭제 오더 체크 클릭", zh: "勾选要删除的订单", dko: "삭제할 오더를 체크합니다.", dzh: "勾选要删除的订单。" },
      { ko: "운반비 문서 변경 클릭", zh: "点击运费单据变更", dko: "운반비 문서 변경을 클릭합니다.", dzh: "点击运费单据变更。" },
      { ko: "휴지통 클릭", zh: "点击回收站图标", dko: "휴지통 아이콘을 클릭합니다.", dzh: "点击回收站图标。", caution: true },
      { ko: "완료", zh: "完成", dko: "삭제 완료를 확인합니다.", dzh: "确认删除完成。" },
    ],
  },
  {
    code: "RPK-01",
    titleKo: "리패킹 오더 출고 케이스 (1)",
    titleZh: "重新包装订单出库案例（1）",
    category: "outbound",
    centerKo: "공통",
    centerZh: "通用",
    revised: "2026.10.17",
    scopeKo: "밀양 자동화센터 전 출고 담당자",
    scopeZh: "密阳自动化中心全体出库担当",
    descKo: "리패킹 오더 출고 3단계 중 1단계 (SAP 오더 인입) 절차입니다.",
    descZh: "重新包装订单出库 3 个阶段中的第 1 阶段（SAP 订单接收）流程。",
    cautionKo: "총 3단계로 진행됩니다. 2단계는 케이스 (2), 3단계는 케이스 (3)을 참고하세요.",
    cautionZh: "共分 3 个阶段进行。第 2 阶段参照案例（2），第 3 阶段参照案例（3）。",
    tags: ["리패킹", "SAP", "ME21N"],
    steps: [
      { ko: "아세아식품 오더 인입 (SAP)", zh: "亚细亚食品订单接收（SAP）", dko: "ME21N에 1900-1962(리패킹)-4000으로 등록", dzh: "在 ME21N 中以 1900-1962（重新包装）-4000 登记" },
      { ko: "백그라운드 - SAP - VL10G", zh: "后台 - SAP - VL10G", dko: "백그라운드로 VL10G를 실행합니다.", dzh: "在后台执行 VL10G。" },
      { ko: "WMS 등록 - 일반 이송 오더 동일하게 등록", zh: "WMS 登记 - 与一般移送订单相同登记", dko: "WMS에 일반 이송 오더와 동일하게 등록합니다.", dzh: "在 WMS 中与一般移送订单相同地登记。" },
    ],
  },
  {
    code: "RPK-02",
    titleKo: "리패킹 오더 출고 케이스 (2)",
    titleZh: "重新包装订单出库案例（2）",
    category: "outbound",
    centerKo: "공통",
    centerZh: "通用",
    revised: "2026.10.17",
    scopeKo: "밀양 자동화센터 전 출고 담당자",
    scopeZh: "密阳自动化中心全体出库担当",
    descKo: "리패킹 오더 출고 3단계 중 2단계 (WMS 출고오더 등록) 절차입니다.",
    descZh: "重新包装订单出库 3 个阶段中的第 2 阶段（WMS 出库订单登记）流程。",
    cautionKo: "총 3단계로 진행됩니다. 1단계는 케이스 (1), 3단계는 케이스 (3)을 참고하세요.",
    cautionZh: "共分 3 个阶段进行。第 1 阶段参照案例（1），第 3 阶段参照案例（3）。",
    tags: ["리패킹", "WMS", "SAP"],
    steps: [
      { ko: "WMS 출고오더 등록 탭 오더생성", zh: "WMS 出库订单登记页签生成订单", dko: "러시아 법인 및 김연준 M 등 리패킹or직납 건 요청 건", dzh: "俄罗斯法人及金延俊 M 等重新包装或直供请求件" },
      { ko: "출고오더 탭 정보 기입", zh: "填写出库订单页签信息", dko: "납품처 (번호), 배치, 거래선, 비고 등 기입", dzh: "填写交货方（编号）、批次、交易客户、备注等" },
      { ko: "배차요청", zh: "派车请求", dko: "WMS 등록 후 운송팀 공유 및 운송경로 협의", dzh: "WMS 登记后与运输团队共享并协商运输路线" },
      { ko: "WMS 출고처리", zh: "WMS 出库处理", dko: "WMS 기타오더 내 별도 출고처리", dzh: "在 WMS 其他订单内单独处理出库" },
      { ko: "출고공유", zh: "出库共享", dko: "실물 출고 후 출고내용 이메일 공유 & \"문서번호 공유 요청\"", dzh: "实物出库后通过邮件共享出库内容并「请求共享单据编号」" },
      { ko: "SAP 출고처리", zh: "SAP 出库处理", dko: "법인 통해 문서번호 받은 후 / SAP (ZSDR0230) -> 1420 조회 -> 선적문서생성 (내수/로컬) / 첨부이미지 참고 정보 기입 -> 선적완료 -> SAP 차이수량 확인 / (*선적계획, 완료일자는 WMS 전기일자 기준)", dzh: "通过法人收到单据编号后 / SAP (ZSDR0230) -> 1420 查询 -> 生成装运单据（内销/本地）/ 参照附件图片填写信息 -> 装运完成 -> 确认 SAP 差异数量 /（*装运计划、完成日期以 WMS 过账日期为准）" },
    ],
  },
  {
    code: "RPK-03",
    titleKo: "리패킹 오더 출고 케이스 (3)",
    titleZh: "重新包装订单出库案例（3）",
    category: "outbound",
    centerKo: "공통",
    centerZh: "通用",
    revised: "2026.10.17",
    scopeKo: "밀양 자동화센터 전 출고 담당자",
    scopeZh: "密阳自动化中心全体出库担当",
    descKo: "리패킹 오더 출고 3단계 중 3단계 (수기송장·원주센터 이송) 절차입니다.",
    descZh: "重新包装订单出库 3 个阶段中的第 3 阶段（手写运单·原州中心移送）流程。",
    cautionKo: "별도 주의사항이 등록되지 않았습니다.",
    cautionZh: "暂无登记的注意事项。",
    tags: ["리패킹", "수기송장", "원주센터"],
    steps: [
      { ko: "리패킹 오더 인입", zh: "重新包装订单接收", dko: "정하광M 등 / 리패킹 이송 후 최종 원주센터 작업 예정 건 / 인입 시", dzh: "郑河光 M 等 / 重新包装移送后最终在原州中心作业的预定件 / 接收时" },
      { ko: "운송팀 내용 공유", zh: "与运输团队共享内容", dko: "별도 WMS 없이 출고 진행되는 내용 / 운송팀 공유 및 배차 요청", dzh: "无单独 WMS 进行出库的内容 / 与运输团队共享并请求派车" },
      { ko: "수기송장 작성", zh: "填写手写运单", dko: "WMS 오더 생성 없이, 인입된 오더 수량 및 배치 맞게 수기송장 작성", dzh: "不生成 WMS 订单，按接收订单的数量和批次填写手写运单" },
      { ko: "WMS 'WCS 재고이동지시' 피킹", zh: "WMS「WCS 库存移动指示」拣货", dko: "별도로 오더 수량, 배치 맞게 / 재고이동지시 통해 출고 작업", dzh: "单独按订单数量、批次 / 通过库存移动指示进行出库作业" },
      { ko: "실물 출고 후 로케이션 YARD", zh: "实物出库后库位改为 YARD", dko: "차량기사 수기송장 전달 및 출고관련 이메일 송부 후 / 실물만 출고된 재고 로케이션 'YARD' 변경", dzh: "向司机转交手写运单并发送出库相关邮件后 / 将仅实物出库的库存库位变更为「YARD」" },
      { ko: "원주센터 전산이동", zh: "原州中心系统移转", dko: "리패킹 업체에서 작업 완료 후 / YARD 로 변경됐던, 실물출고 재고 / 원주센터로 무상운임 전달", dzh: "重新包装厂商作业完成后 / 将曾变更为 YARD 的实物出库库存 / 以免费运费转运至原州中心" },
    ],
  },
  {
    code: "WMS01",
    titleKo: "부자재 수동출고",
    titleZh: "辅料手动出库",
    category: "outbound",
    centerKo: "2센터",
    centerZh: "2中心",
    revised: "2026.10.16",
    scopeKo: "출고 오더, 배차, 피킹, 상차 담당자",
    scopeZh: "出库订单、派车、拣货、装车担当",
    descKo: "부자재 수동출고 ([MV07] 수동공정출고지시) 절차입니다.",
    descZh: "辅料手动出库（[MV07] 手动工序出库指示）流程。",
    cautionKo: "2센터 한정 SOP.",
    cautionZh: "仅限 2 中心的 SOP。",
    tags: ["WMS", "MV07", "부자재", "수동출고"],
    steps: [
      { ko: "재고관리", zh: "库存管理", dko: "재고관리 메뉴로 이동합니다.", dzh: "进入库存管理菜单。" },
      { ko: "재고이동", zh: "库存移动", dko: "재고이동 메뉴로 이동합니다.", dzh: "进入库存移动菜单。" },
      { ko: "[MV07] 수동공정출고지시", zh: "[MV07] 手动工序出库指示", dko: "[MV07] 수동공정출고지시 화면을 엽니다.", dzh: "打开 [MV07] 手动工序出库指示画面。" },
      { ko: "자재명 복사", zh: "复制物料名称", dko: "자재명을 복사합니다.", dzh: "复制物料名称。" },
      { ko: "조회", zh: "查询", dko: "조회 버튼을 누릅니다.", dzh: "点击查询按钮。" },
      { ko: "수량체크", zh: "核对数量", dko: "수량을 체크합니다.", dzh: "核对数量。" },
      { ko: "To 로케이션", zh: "目标库位", dko: "To 로케이션을 지정합니다.", dzh: "指定目标库位。" },
      { ko: "S_1-SB-01(114)", zh: "S_1-SB-01(114)", dko: "S_1-SB-01(114) 로케이션을 지정합니다.", dzh: "指定 S_1-SB-01(114) 库位。" },
    ],
  },
  {
    code: "WMS02",
    titleKo: "납품 수량 분할",
    titleZh: "交货数量拆分",
    category: "outbound",
    centerKo: "공통",
    centerZh: "通用",
    revised: "2026.10.16",
    scopeKo: "출고 오더, 배차, 피킹, 상차 담당자",
    scopeZh: "出库订单、派车、拣货、装车担当",
    descKo: "[WDL88] 납품분할 : 내수(쿠팡) 출고 시 오더 분할 용도",
    descZh: "[WDL88] 交货拆分：内销（Coupang）出库时拆分订单用途",
    cautionKo: "전산·실물 수량 일치 확인",
    cautionZh: "确认系统与实物数量一致",
    tags: ["WMS", "WDL88", "분할"],
    steps: wmsSteps(["출고관리(물류)", "出库管理（物流）"], ["[WDL88] 납품분할", "[WDL88] 交货拆分"], [
      ["오더 일자 기간 선택", "选择订单日期期间", "조회할 오더 일자 기간을 지정합니다.", "指定要查询的订单日期期间。"],
      ["조회", "查询", "조회 버튼을 누릅니다.", "点击查询按钮。"],
      ["분할 필요 수량 기입", "填写需要拆分的数量", "분할이 필요한 수량을 기입합니다.", "填写需要拆分的数量。"],
      ["분할", "拆分", "분할 버튼을 누릅니다.", "点击拆分按钮。"],
      ["저장", "保存", "저장 버튼을 누릅니다.", "点击保存按钮。"],
    ]),
  },
  {
    code: "WCS01",
    titleKo: "임시라벨 PLT 출고 진행",
    titleZh: "临时标签托盘出库处理",
    category: "outbound",
    centerKo: "공통",
    centerZh: "通用",
    revised: "2026.10.13",
    scopeKo: "밀양 자동화센터 전 출고 담당자",
    scopeZh: "密阳自动化中心全体出库担当",
    descKo: "임시라벨로 입고한 PLT 출고요청시 업무SOP",
    descZh: "以临时标签入库的托盘出库请求时的业务 SOP",
    cautionKo: "[WCS] 임시라벨 출력 절차를 참고하세요.",
    cautionZh: "请参照 [WCS] 临时标签打印流程。",
    tags: ["WCS", "임시라벨", "PLT"],
    steps: [
      { ko: "임시라벨 출고요청", zh: "临时标签出库请求", dko: "현장 또는 생산팀등에서 임시라벨 출고요청", dzh: "现场或生产团队等请求临时标签出库" },
      { ko: "[엑셀] 임시라벨 내역 확인", zh: "[Excel] 确认临时标签明细", dko: "임시라벨 엑셀파일 상 요청 PLT가 있는지 확인", dzh: "确认临时标签 Excel 文件中是否有请求的托盘" },
      { ko: "[메뉴] 출고 관리", zh: "[菜单] 出库管理", dko: "출고 관리 메뉴로 이동합니다.", dzh: "进入出库管理菜单。" },
      { ko: "[메뉴] 수동 출고", zh: "[菜单] 手动出库", dko: "수동 출고 메뉴로 이동합니다.", dzh: "进入手动出库菜单。" },
      { ko: "[WCS] PID 기준 조회", zh: "[WCS] 按 PID 查询", dko: "파렛트 열에 PID 조회", dzh: "在托盘列按 PID 查询" },
      { ko: "[WCS] 체크 후 출고대 설정 및 출고", zh: "[WCS] 勾选后设置出库台并出库", dko: "1. 해당 PLD선택 / 2. 출고대 : 부자재 출고대 (191) / 3. 작업우선순위 : 정상 / 4. 출고 클릭", dzh: "1. 选择相应 PLD / 2. 出库台：辅料出库台 (191) / 3. 作业优先级：正常 / 4. 点击出库" },
      { ko: "[엑셀] 내역 파일중 불출 완료 등록", zh: "[Excel] 在明细文件中登记发放完成", dko: "해당 PLT 불출 열에 O표시", dzh: "在相应托盘的发放列标记 O" },
    ],
  },
  {
    code: "WCS02",
    titleKo: "임시라벨 출력",
    titleZh: "临时标签打印",
    category: "inventory",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.10.13",
    scopeKo: "밀양 자동화센터 재고 담당자",
    scopeZh: "密阳自动化中心库存担当",
    descKo: "전산 미등록의 물건을 창고에 넣기 위해 임시 라벨을 발행함. 대표적으로 생산팀에서 생산물품을 정리하여 창고에 넣을때 요청함.",
    descZh: "为将未登记系统的物品放入仓库而发行临时标签。代表性情况是生产团队整理生产物品放入仓库时请求。",
    cautionKo: "임시라벨 출고방법은 [WCS] 임시라벨 PLT 출고 진행 절차를 참고하세요.",
    cautionZh: "临时标签出库方法请参照 [WCS] 临时标签托盘出库处理流程。",
    tags: ["WCS", "임시라벨", "라벨발행"],
    steps: [
      { ko: "WCS", zh: "WCS", dko: "WCS 화면에서 작업을 시작합니다.", dzh: "在 WCS 画面开始作业。" },
      { ko: "[메뉴] 재고관리", zh: "[菜单] 库存管理", dko: "WMS 재고관리 메뉴로 들어갑니다.", dzh: "进入 WMS 库存管理菜单。" },
      { ko: "품번 307019 입력", zh: "输入物料编号 307019", dko: "창고내 완제품과 섞이지 않기 위해 단종 품목으로 발행.", dzh: "为避免与仓库内成品混放，以停产品目发行。" },
      { ko: "라벨 발행 정보 입력", zh: "输入标签发行信息", dko: "1.생산라인 : 이니셜+날짜 (예. YB1012) / 2.워크오더 : 이니셜+날짜 / 3. 제조일자/유통기한 : 발행일 / 4. 적입 수량 : 1 / 5. 단위 : EA / 6. 라벨수량 : 필요수", dzh: "1.生产线：首字母+日期（例. YB1012）/ 2.工单：首字母+日期 / 3. 生产日期/保质期：发行日 / 4. 装载数量：1 / 5. 单位：EA / 6. 标签数量：所需数量" },
      { ko: "라벨 발행 클릭", zh: "点击标签发行", dko: "라벨 발행 버튼을 클릭합니다.", dzh: "点击标签发行按钮。" },
      { ko: "라벨 출력", zh: "打印标签", dko: "라벨기통해 라벨 출력", dzh: "通过标签打印机打印标签" },
      { ko: "[엑셀] 임시라벨 발행내역 입력", zh: "[Excel] 输入临时标签发行明细", dko: "1)경로 / 밀양1센터 -> [11]번 폴더 -> 임시라벨_발행내역_정리 엑셀 파일 작성 / 2) 발행일시, PLT ID, 내역 입력", dzh: "1) 路径 / 密阳1中心 -> [11]号文件夹 -> 填写临时标签发行明细整理 Excel 文件 / 2) 输入发行日期时间、托盘 ID、明细" },
    ],
  },
  {
    code: "WDL05",
    titleKo: "할당관리",
    titleZh: "分配管理",
    category: "outbound",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.08.08",
    scopeKo: "밀양 자동화센터 전 출고 담당자",
    scopeZh: "密阳自动化中心全体出库担当",
    descKo: "생성된 웨이브(오더 별) 할당/할당 취소 시 사용",
    descZh: "对已生成的波次（按订单）进行分配/取消分配时使用",
    cautionKo: "처리 결과를 현장에서 다시 확인",
    cautionZh: "在现场再次确认处理结果",
    tags: ["WMS", "할당", "WAVE"],
    steps: wmsSteps(["출고관리(물류)", "出库管理（物流）"], ["[WDL05] 할당관리", "[WDL05] 分配管理"], [
      ["오더 일자 기간 선택", "选择订单日期期间", "오더타입 및 배차요청일자 지정", "指定订单类型及派车请求日期"],
      ["조회", "查询", "조회 버튼을 누릅니다.", "点击查询按钮。"],
      ["체크박스 전체 클릭", "点击全部复选框", "번호 체크박스 선택 및 도크번호 지정", "选择编号复选框并指定月台编号"],
      ["할당", "分配", "할당 버튼을 누릅니다.", "点击分配按钮。"],
    ]),
  },
  {
    code: "WDL02",
    titleKo: "배차 등록",
    titleZh: "派车登记",
    category: "outbound",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.08.08",
    scopeKo: "밀양 자동화센터 전 출고 담당자",
    scopeZh: "密阳自动化中心全体出库担当",
    descKo: "배차번호 생성된 오더의 차량등록 및 배차등록 진행",
    descZh: "对已生成派车编号的订单进行车辆登记及派车登记",
    cautionKo: "처리 결과를 현장에서 다시 확인",
    cautionZh: "在现场再次确认处理结果",
    tags: ["WMS", "배차", "차량등록"],
    steps: wmsSteps(["출고관리(물류)", "出库管理（物流）"], ["[WDL02] 배차 등록", "[WDL02] 派车登记"], [
      ["오더 일자 기간 선택", "选择订单日期期间", "조회할 오더 일자 기간을 지정합니다.", "指定要查询的订单日期期间。"],
      ["조회", "查询", "조회 버튼을 누릅니다.", "点击查询按钮。"],
      ["차량번호, 차량기사, 연락처 정보 기입 후 반영", "填写车牌号、司机、联系方式后反映", "차량번호, 차량기사, 연락처 정보를 기입한 후 반영합니다.", "填写车牌号、司机、联系方式后反映。"],
      ["운송경로 지정", "指定运输路线", "운송경로를 지정합니다.", "指定运输路线。"],
      ["저장", "保存", "저장 버튼을 누릅니다.", "点击保存按钮。"],
    ]),
  },
  {
    code: "WDL01",
    titleKo: "배차 계획",
    titleZh: "派车计划",
    category: "outbound",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.08.08",
    scopeKo: "밀양 자동화센터 전 출고 담당자",
    scopeZh: "密阳自动化中心全体出库担当",
    descKo: "출고오더에 배차번호 생성 (운송사, 배차일자 지정)",
    descZh: "为出库订单生成派车编号（指定承运商、派车日期）",
    cautionKo: "처리 결과를 현장에서 다시 확인",
    cautionZh: "在现场再次确认处理结果",
    tags: ["WMS", "배차", "일괄배차"],
    steps: wmsSteps(["출고관리(물류)", "出库管理（物流）"], ["[WDL01] 배차 계획", "[WDL01] 派车计划"], [
      ["오더 일자 기간 선택", "选择订单日期期间", "조회할 오더 일자 기간을 지정합니다.", "指定要查询的订单日期期间。"],
      ["조회", "查询", "조회 버튼을 누릅니다.", "点击查询按钮。"],
      ["배차 정보리스트", "派车信息列表", "배차 정보리스트를 확인합니다.", "确认派车信息列表。"],
      ["운송사·배차 정보 지정", "指定承运商及派车信息", "운송사(30014, Fix), 배차 요청일자(실 출고일), 차량 유형(수출 : 20 or 40ft / 내수 : 8톤 or 11톤) 지정, 도크번호(내수 A~E) 지정, 비고(특이사항 있는 경우 기입)", "指定承运商（30014, Fix）、派车请求日期（实际出库日）、车辆类型（出口：20 or 40ft / 内销：8吨 or 11吨）、月台编号（内销 A~E）、备注（如有特殊事项时填写）"],
      ["일괄배차", "批量派车", "일괄배차 버튼을 누릅니다.", "点击批量派车按钮。"],
    ]),
  },
  {
    code: "WDL00",
    titleKo: "출고오더 조회",
    titleZh: "出库订单查询",
    category: "outbound",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.08.08",
    scopeKo: "밀양 자동화센터 전 출고 담당자",
    scopeZh: "密阳自动化中心全体出库担当",
    descKo: "인터페이스 된 오더 조회 및 삭제, 특이사항 기입",
    descZh: "查询及删除已接口的订单、填写特殊事项",
    cautionKo: "처리 결과를 현장에서 다시 확인",
    cautionZh: "在现场再次确认处理结果",
    tags: ["WMS", "출고오더", "비고"],
    steps: wmsSteps(["출고관리(물류)", "出库管理（物流）"], ["[WDL00] 출고오더 조회", "[WDL00] 出库订单查询"], [
      ["오더 일자 기간 선택", "选择订单日期期间", "조회할 오더 일자 기간을 지정합니다.", "指定要查询的订单日期期间。"],
      ["조회", "查询", "조회 버튼을 누릅니다.", "点击查询按钮。"],
      ["오더 삭제 필요 시", "需要删除订单时", "오더 삭제가 필요한 경우 진행합니다.", "需要删除订单时进行。"],
      ["번호 체크 박스 선택", "选择编号复选框", "번호 체크 박스를 선택합니다.", "选择编号复选框。"],
      ["삭제", "删除", "삭제 버튼을 누릅니다.", "点击删除按钮。"],
      ["오더 특이사항 기입 시", "填写订单特殊事项时", "오더 특이사항 기입이 필요한 경우 진행합니다.", "需要填写订单特殊事项时进行。"],
      ["비고", "备注", "비고 항목을 확인합니다.", "确认备注项目。"],
      ["특이사항 기입", "填写特殊事项", "특이사항을 기입합니다.", "填写特殊事项。"],
      ["저장(비고)", "保存（备注）", "저장(비고) 버튼을 누릅니다.", "点击保存（备注）按钮。"],
    ]),
  },
  {
    code: "OM03",
    titleKo: "출고오더등록(WMS)",
    titleZh: "出库订单登记（WMS）",
    category: "outbound",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.08.08",
    scopeKo: "밀양 자동화센터 전 출고 담당자",
    scopeZh: "密阳自动化中心全体出库担当",
    descKo: "WMS를 이용하여, 오더를 신규 생성할 때 사용",
    descZh: "使用 WMS 新建订单时使用",
    cautionKo: "전산·실물 수량 일치 확인",
    cautionZh: "确认系统与实物数量一致",
    tags: ["WMS", "OM03", "오더생성"],
    steps: wmsSteps(["출고관리(물류)", "出库管理（物流）"], ["[OM03] 출고오더등록(WMS)", "[OM03] 出库订单登记（WMS）"], [
      ["+ 생성", "+ 生成", "+ 생성 버튼을 누릅니다.", "点击 + 生成按钮。"],
      ["문서정보", "单据信息", "문서정보 탭 또는 영역을 확인합니다.", "确认单据信息页签或区域。"],
      ["오더 일자 기간 선택", "选择订单日期期间", "조회할 오더 일자 기간을 지정합니다.", "指定要查询的订单日期期间。"],
      ["하단 아이템 리스트", "下方项目列表", "하단 아이템 리스트를 확인합니다.", "确认下方项目列表。"],
      ["+ 클릭", "点击 +", "+ 버튼을 클릭합니다.", "点击 + 按钮。"],
      ["자재번호, 오더수량 기입", "填写物料编号、订单数量", "자재번호와 오더수량을 기입합니다.", "填写物料编号和订单数量。"],
      ["저장", "保存", "저장 버튼을 누릅니다.", "点击保存按钮。"],
    ]),
  },
  {
    code: "WDL67",
    titleKo: "MES 작업지시 현황",
    titleZh: "MES作业指示现状",
    category: "outbound",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.08.08",
    scopeKo: "밀양 자동화센터 전 출고 담당자",
    scopeZh: "密阳自动化中心全体出库担当",
    descKo: "밀양공장 생산 지시 현황 및 실적 확인 시 사용",
    descZh: "确认密阳工厂生产指示现状及实绩时使用",
    cautionKo: "처리 결과를 현장에서 다시 확인",
    cautionZh: "在现场再次确认处理结果",
    tags: ["MES", "작업지시", "생산"],
    steps: wmsSteps(["출고관리(물류)", "出库管理（物流）"], ["[WDL67] MES 작업지시 현황", "[WDL67] MES作业指示现状"], [
      ["지시일자 지정", "指定指示日期", "지시일자를 지정합니다.", "指定指示日期。"],
      ["라인코드", "产线代码", "라인코드를 확인합니다.", "确认产线代码。"],
      ["공장·라인 선택", "选择工厂及产线", "밀양1공장(유탕·건면 : LC01~LC05 / 병소스 : LH01~LH02), 밀양2공장(LC06~LC11)", "密阳1工厂（油炸·干面：LC01~LC05 / 瓶装酱料：LH01~LH02）、密阳2工厂（LC06~LC11）"],
      ["조회", "查询", "조회 버튼을 누릅니다.", "点击查询按钮。"],
    ]),
  },
  {
    code: "WDL66",
    titleKo: "MES 생산지시 조회",
    titleZh: "MES生产指示查询",
    category: "outbound",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.08.08",
    scopeKo: "밀양 자동화센터 전 출고 담당자",
    scopeZh: "密阳自动化中心全体出库担当",
    descKo: "밀양공장 생산 지시 현황 및 실적 확인 시 사용",
    descZh: "确认密阳工厂生产指示现状及实绩时使用",
    cautionKo: "처리 결과를 현장에서 다시 확인",
    cautionZh: "在现场再次确认处理结果",
    tags: ["MES", "생산지시", "생산"],
    steps: wmsSteps(["출고관리(물류)", "出库管理（物流）"], ["[WDL66] MES 생산지시 조회", "[WDL66] MES生产指示查询"], [
      ["지시일자 지정", "指定指示日期", "지시일자를 지정합니다.", "指定指示日期。"],
      ["라인코드", "产线代码", "라인코드를 확인합니다.", "确认产线代码。"],
      ["공장·라인 선택", "选择工厂及产线", "밀양1공장(유탕·건면 : LC01~LC05 / 병소스 : LH01~LH02), 밀양2공장(LC06~LC11)", "密阳1工厂（油炸·干面：LC01~LC05 / 瓶装酱料：LH01~LH02）、密阳2工厂（LC06~LC11）"],
      ["조회", "查询", "조회 버튼을 누릅니다.", "点击查询按钮。"],
    ]),
  },
  {
    code: "ASEA-01",
    titleKo: "아세아 식품 납품 건",
    titleZh: "亚细亚食品交货件",
    category: "outbound",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.08.05",
    scopeKo: "밀양 자동화센터 전 출고 담당자",
    scopeZh: "密阳自动化中心全体出库担当",
    descKo: "아세아 식품 납품 건 처리 절차입니다.",
    descZh: "亚细亚食品交货件处理流程。",
    cautionKo: "전산·실물 수량 일치 확인",
    cautionZh: "确认系统与实物数量一致",
    tags: ["SAP", "ME21N", "납품"],
    steps: [
      { ko: "ME21N 구매 오더 (SAP)", zh: "ME21N 采购订单（SAP）", dko: "아세아 식품 납품 건: ME21N 구매 오더 생성", dzh: "亚细亚食品交货件：生成 ME21N 采购订单" },
      { ko: "내수일반이송 (SAP)", zh: "内销一般移送（SAP）", dko: "내수일반이송을 선택합니다.", dzh: "选择内销一般移送。" },
      { ko: "자재번호 / 수량 / 배치코드 기입 (SAP)", zh: "填写物料编号 / 数量 / 批次代码（SAP）", dko: "자재번호, 수량, 배치코드를 기입합니다.", dzh: "填写物料编号、数量、批次代码。" },
      { ko: "플랜트 1900 (SAP)", zh: "工厂 1900（SAP）", dko: "플랜트 1900을 지정합니다.", dzh: "指定工厂 1900。" },
      { ko: "저장위치 1962(리패킹저장창고) (SAP)", zh: "存储地点 1962（重新包装存储仓库）（SAP）", dko: "저장위치 1962(리패킹저장창고)를 지정합니다.", dzh: "指定存储地点 1962（重新包装存储仓库）。" },
      { ko: "오더 생성 (SAP)", zh: "生成订单（SAP）", dko: "오더를 생성합니다.", dzh: "生成订单。" },
      { ko: "VL10G (SAP)", zh: "VL10G（SAP）", dko: "VL10G를 실행합니다.", dzh: "执行 VL10G。" },
      { ko: "백그라운드 (SAP+WMS)", zh: "后台（SAP+WMS）", dko: "백그라운드 처리를 확인합니다.", dzh: "确认后台处理。" },
      { ko: "11톤 (WMS)", zh: "11吨（WMS）", dko: "11톤 차량을 지정합니다.", dzh: "指定 11 吨车辆。" },
      { ko: "할당 및 출고 (WMS)", zh: "分配及出库（WMS）", dko: "할당 및 출고를 진행합니다.", dzh: "进行分配及出库。" },
    ],
  },
  {
    code: "ETC-01",
    titleKo: "배차계획 번호 없으면",
    titleZh: "没有派车计划编号时",
    category: "outbound",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.07.21",
    scopeKo: "밀양 자동화센터 전 출고 담당자",
    scopeZh: "密阳自动化中心全体出库担当",
    descKo: "배차계획 번호가 없을 때 SAP에서 오더를 생성하는 절차입니다.",
    descZh: "没有派车计划编号时在 SAP 中生成订单的流程。",
    cautionKo: "처리 결과를 현장에서 다시 확인",
    cautionZh: "在现场再次确认处理结果",
    tags: ["SAP", "VA01", "배차계획"],
    steps: [
      { ko: "SAP VA01", zh: "SAP VA01", dko: "SAP VA01 화면을 엽니다.", dzh: "打开 SAP VA01 画面。" },
      { ko: "오더유형", zh: "订单类型", dko: "오더유형을 선택합니다.", dzh: "选择订单类型。" },
      { ko: "내수일반이송", zh: "内销一般移送", dko: "내수일반이송을 선택합니다.", dzh: "选择内销一般移送。" },
      { ko: "엔터", zh: "回车", dko: "엔터를 누릅니다.", dzh: "按回车键。" },
      { ko: "자재", zh: "物料", dko: "자재를 입력합니다.", dzh: "输入物料。" },
      { ko: "수량", zh: "数量", dko: "수량을 입력합니다.", dzh: "输入数量。" },
      { ko: "배치", zh: "批次", dko: "배치를 입력합니다.", dzh: "输入批次。" },
      { ko: "S.Loc", zh: "S.Loc", dko: "S.Loc을 입력합니다.", dzh: "输入 S.Loc。" },
      { ko: "플랜트", zh: "工厂", dko: "플랜트를 입력합니다.", dzh: "输入工厂。" },
      { ko: "1900", zh: "1900", dko: "플랜트 1900을 지정합니다.", dzh: "指定工厂 1900。" },
      { ko: "저장", zh: "保存", dko: "저장합니다.", dzh: "保存。" },
      { ko: "VL10G", zh: "VL10G", dko: "VL10G를 실행합니다.", dzh: "执行 VL10G。" },
      { ko: "WMS", zh: "WMS", dko: "WMS에서 확인합니다.", dzh: "在 WMS 中确认。" },
      { ko: "정보 다 볼 수 있다", zh: "可以查看全部信息", dko: "정보를 모두 볼 수 있습니다.", dzh: "可以查看全部信息。" },
      { ko: "플랜트 1400 밀양(원주1100 익상1200)", zh: "工厂 1400 密阳（原州1100 益山1200）", dko: "플랜트 1400 밀양(원주1100 익상1200)을 확인합니다.", dzh: "确认工厂 1400 密阳（原州1100 益山1200）。" },
      { ko: "저장위치", zh: "存储地点", dko: "저장위치를 확인합니다.", dzh: "确认存储地点。" },
      { ko: "1962", zh: "1962", dko: "저장위치 1962를 확인합니다.", dzh: "确认存储地点 1962。" },
      { ko: "1960", zh: "1960", dko: "저장위치 1960을 확인합니다.", dzh: "确认存储地点 1960。" },
      { ko: "1966", zh: "1966", dko: "저장위치 1966을 확인합니다.", dzh: "确认存储地点 1966。" },
      { ko: "1975", zh: "1975", dko: "저장위치 1975를 확인합니다.", dzh: "确认存储地点 1975。" },
      { ko: "이송", zh: "移送", dko: "이송을 진행합니다.", dzh: "进行移送。" },
      { ko: "VL02N", zh: "VL02N", dko: "VL02N 화면을 엽니다.", dzh: "打开 VL02N 画面。" },
      { ko: "자재입고", zh: "物料入库", dko: "자재입고를 진행합니다.", dzh: "进行物料入库。" },
      { ko: "저장위치", zh: "存储地点", dko: "저장위치를 지정합니다.", dzh: "指定存储地点。" },
      { ko: "이송가능재고", zh: "可移送库存", dko: "이송가능재고를 확인합니다.", dzh: "确认可移送库存。" },
      { ko: "11톤", zh: "11吨", dko: "11톤 차량을 지정합니다.", dzh: "指定 11 吨车辆。" },
      { ko: "8톤", zh: "8吨", dko: "8톤 차량을 지정합니다.", dzh: "指定 8 吨车辆。" },
      { ko: "WMS 시스템", zh: "WMS 系统", dko: "WMS 시스템 기준으로 다음 메뉴 경로를 확인합니다.", dzh: "以 WMS 系统为准，确认下一步的菜单路径。" },
      { ko: "볼수있다", zh: "可以查看", dko: "WMS에서 볼 수 있습니다.", dzh: "可以在 WMS 中查看。" },
    ],
  },
  {
    code: "ETC-02",
    titleKo: "출고완료처리",
    titleZh: "出库完成处理",
    category: "outbound",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.07.21",
    scopeKo: "밀양 자동화센터 전 출고 담당자",
    scopeZh: "密阳自动化中心全体出库担当",
    descKo: "출고완료처리 절차 (PR Desk에 절차 미등록 상태)",
    descZh: "出库完成处理流程（PR Desk 中尚未登记流程）",
    cautionKo: "현장 점검 포인트는 추후 보완 예정입니다.",
    cautionZh: "现场检查点待后续补充。",
    tags: ["출고완료"],
    steps: [
      { ko: "절차 등록 예정", zh: "流程待登记", dko: "PR Desk에 아직 절차가 등록되지 않았습니다. 등록 후 업데이트 예정입니다.", dzh: "PR Desk 中尚未登记流程，登记后将更新。" },
    ],
  },
  {
    code: "SD55",
    titleKo: "재고 조회(ALL)",
    titleZh: "库存查询（ALL）",
    category: "inventory",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.07.29",
    scopeKo: "밀양 자동화센터 재고 담당자",
    scopeZh: "密阳自动化中心库存担当",
    descKo: "전 센터 재고 조회 절차입니다.",
    descZh: "全中心库存查询流程。",
    cautionKo: "별도 주의사항이 등록되지 않았습니다.",
    cautionZh: "暂无登记的注意事项。",
    tags: ["재고", "SD55", "조회"],
    steps: [
      { ko: "WMS 접속", zh: "进入 WMS", dko: "WMS 화면에서 작업을 시작합니다.", dzh: "在 WMS 画面开始作业。" },
      { ko: "재고관리", zh: "库存管理", dko: "재고관리 메뉴로 이동합니다.", dzh: "进入库存管理菜单。" },
      { ko: "[SD55] 재고 조회(ALL)", zh: "[SD55] 库存查询（ALL）", dko: "[SD55] 재고 조회(ALL) 화면을 엽니다.", dzh: "打开 [SD55] 库存查询（ALL）画面。" },
      { ko: "물류센터", zh: "物流中心", dko: "물류센터를 확인합니다.", dzh: "确认物流中心。" },
      { ko: "센터 선택", zh: "选择中心", dko: "센터를 선택합니다.", dzh: "选择中心。" },
      { ko: "조회", zh: "查询", dko: "조회 버튼을 누릅니다.", dzh: "点击查询按钮。" },
    ],
  },
  {
    code: "SD01",
    titleKo: "재고 현황",
    titleZh: "库存现状",
    category: "inventory",
    centerKo: "미지정",
    centerZh: "未指定",
    revised: "2026.07.21",
    scopeKo: "밀양 자동화센터 재고 담당자",
    scopeZh: "密阳自动化中心库存担当",
    descKo: "재고 현황 조회 절차입니다.",
    descZh: "库存现状查询流程。",
    cautionKo: "현장 점검 포인트는 추후 보완 예정입니다.",
    cautionZh: "现场检查点待后续补充。",
    tags: ["재고", "SD01", "현황"],
    steps: [
      { ko: "WMS 접속", zh: "进入 WMS", dko: "WMS 화면에서 작업을 시작합니다.", dzh: "在 WMS 画面开始作业。" },
      { ko: "재고관리", zh: "库存管理", dko: "재고관리 메뉴로 이동합니다.", dzh: "进入库存管理菜单。" },
      { ko: "[SD01] 재고 현황", zh: "[SD01] 库存现状", dko: "[SD01] 재고 현황 화면을 엽니다.", dzh: "打开 [SD01] 库存现状画面。" },
      { ko: "완제품 조회 기준", zh: "成品查询基准", dko: "완제품 조회 기준을 확인합니다.", dzh: "确认成品查询基准。" },
      { ko: "자재유형", zh: "物料类型", dko: "자재유형을 선택합니다.", dzh: "选择物料类型。" },
      { ko: "완제품·부자재 선택", zh: "选择成品·辅料", dko: "완제품(FERT 2.삼양식품 제품 / HAWA 4.삼양식품 상품 선택), 부자재(ROH2 1.삼양식품 부재료)", dzh: "成品（FERT 2.三养食品产品 / HAWA 4.三养食品商品选择）、辅料（ROH2 1.三养食品副材料）" },
      { ko: "조회", zh: "查询", dko: "조회 버튼을 누릅니다.", dzh: "点击查询按钮。" },
    ],
  },
];

sopItems.forEach((x) => { x.hasSimulator = true; });

const hotTags = ["NOREAD", "SITE141", "WMS", "WCS", "KPP", "공출고", "FIFO", "재고이동"];

/* ---------------- simulator dummy data ---------------- */
const simRows = [
  { id: 1, vehicle: "경남99아0001", customer: "연습상사 26-1차", dock: "05", plan: "2611230001", country: "China", date: "2026.11.23", dest: "연습상사(연습창고)", img: "Y", order: 2030, alloc: 2030, pick: 1945, inspect: 1944, wave: "20261123-001", orderNo: "1002016501", seq: "010020", driver: "연습기사1", doc: "2000129301", docSeq: "000010", item: "313601" },
  { id: 2, vehicle: "부산99사0002", customer: "연습상사 26-1차", dock: "02", plan: "2611230002", country: "China", date: "2026.11.23", dest: "연습상사(연습창고)", img: "Y", order: 2030, alloc: 2030, pick: 1816, inspect: 0, wave: "20261123-002", orderNo: "1002016502", seq: "010020", driver: "연습기사2", doc: "2000129302", docSeq: "000010", item: "313602" },
  { id: 3, vehicle: "부산99사0003", customer: "연습상사 26-1차", dock: "03", plan: "2611230003", country: "China", date: "2026.11.23", dest: "연습상사(연습창고)", img: "Y", order: 2030, alloc: 2030, pick: 2030, inspect: 2030, wave: "20261123-003", orderNo: "1002016503", seq: "010020", driver: "연습기사3", doc: "2000129303", docSeq: "000010", item: "313603" },
  { id: 4, vehicle: "부산99사0004", customer: "연습상사 26-1차", dock: "07", plan: "2611230004", country: "China", date: "2026.11.23", dest: "연습상사(연습창고)", img: "N", order: 2030, alloc: 2030, pick: 1456, inspect: 0, wave: "20261123-004", orderNo: "1002016504", seq: "010020", driver: "연습기사4", doc: "2000129304", docSeq: "000010", item: "313604" },
  { id: 5, vehicle: "부산98허0005", customer: "연습상사 26-1차", dock: "08", plan: "2611230005", country: "China", date: "2026.11.23", dest: "연습상사(연습창고)", img: "N", order: 2030, alloc: 2030, pick: 1470, inspect: 0, wave: "20261123-005", orderNo: "1002016505", seq: "010020", driver: "연습기사5", doc: "2000129305", docSeq: "000010", item: "313605" },
  { id: 6, vehicle: "광주99바0006", customer: "테스트물산 2차", dock: "19", plan: "2611230006", country: "USA", date: "2026.11.23", dest: "테스트물산 동부창고", img: "Y", order: 5400, alloc: 5400, pick: 5080, inspect: 5080, wave: "20261123-006", orderNo: "1002016506", seq: "010020", driver: "연습기사6", doc: "2000129306", docSeq: "000010", item: "313606" },
  { id: 7, vehicle: "경남99바0007", customer: "테스트물산 2차", dock: "20", plan: "2611230007", country: "USA", date: "2026.11.23", dest: "테스트물산 서부창고", img: "Y", order: 5400, alloc: 5400, pick: 5061, inspect: 3678, wave: "20261123-007", orderNo: "1002016507", seq: "010020", driver: "연습기사7", doc: "2000129307", docSeq: "000010", item: "313607" },
  { id: 8, vehicle: "부산98바0008", customer: "테스트물산 2차", dock: "21", plan: "2611230008", country: "USA", date: "2026.11.23", dest: "테스트물산 서부창고", img: "N", order: 5400, alloc: 5400, pick: 5280, inspect: 3840, wave: "20261123-008", orderNo: "1002016508", seq: "010020", driver: "연습기사8", doc: "2000129308", docSeq: "000010", item: "313608" },
  { id: 9, vehicle: "광주99바0009", customer: "테스트물산 2차", dock: "22", plan: "2611230009", country: "USA", date: "2026.11.23", dest: "테스트물산 서부창고", img: "Y", order: 5400, alloc: 5400, pick: 5400, inspect: 5400, wave: "20261123-009", orderNo: "1002016509", seq: "010020", driver: "연습기사9", doc: "2000129309", docSeq: "000010", item: "313609" },
];

/* Real WMS left menu tree — recorded read-only 2026-11-25 (round-2 learning pass).
   Replaces the old partial wmsMenu. Structure: 9 top-level groups, subgroups,
   leaf labels "[CODE] name". Leaves without a code (외부포탈/차량관제) have no sim. */
const wmsMenu = [
  {
    label: "즐겨찾기",
    children: [
      { label: "[WDL98] 배차등록(수출)", fav: true },
      { label: "[SD02] 재고 트랜잭션 조회", fav: true },
      { label: "[WDL16] 피킹관리", fav: true },
    ],
  },
  {
    label: "마스터관리",
    children: [
      { label: "구성", children: [{ label: "[MW01] 거점" }, { label: "[MA01] 영역" }, { label: "[MZ01] 구역" }, { label: "[ML01] 로케이션" }] },
      { label: "파트너", children: [{ label: "[OW01] 화주" }, { label: "[BZ01] 파트너" }] },
      { label: "SKU", children: [{ label: "[SK01] SKU" }] },
      { label: "전략규칙", children: [{ label: "[TP01] 적치전략" }, { label: "[TF01] 할당재고 필터링 규칙" }, { label: "[TS01] 할당재고 정렬 규칙" }, { label: "[TA01] 할당전략" }] },
      { label: "코드", children: [{ label: "[CC01] 공통코드" }, { label: "[RC01] 사유코드" }] },
      { label: "문서셋팅", children: [{ label: "[DC01] 문서 카테고리" }, { label: "[DT01] 문서 유형" }] },
    ],
  },
  {
    label: "외부포탈",
    children: [{ label: "입고예정" }, { label: "운송사" }],
  },
  {
    label: "차량관제",
    children: [{ label: "차량관제" }],
  },
  {
    label: "입고관리(물류)",
    children: [
      { label: "입고오더", children: [{ label: "[AS09] 입고오더 조회(물류)" }, { label: "[SAS01] 입고오더 조회(생산)" }, { label: "[OM01] 입고오더 생성" }] },
      { label: "입고예정", children: [{ label: "[AS01] 입고예정 생성(완제품)" }, { label: "[AS11] 입고예정 생성(부자재)" }, { label: "[AS02] 입고예정 삭제" }] },
      { label: "계근정보", children: [{ label: "[RAS31] 계근정보 조회" }] },
      { label: "입고검수", children: [{ label: "[AS03] 입고검수 입력" }] },
      { label: "입고확정", children: [{ label: "[GR01] 입고 확정" }] },
      { label: "입고이력", children: [{ label: "[GR09] 입고이력 조회" }, { label: "[GR10] 입고이력 상세조회" }, { label: "[GR11] WCS 생산입고이력 조회" }, { label: "[GR12] WCS생산입고실적 조정" }, { label: "[RAS27] 계근 이력조회" }] },
      { label: "적치", children: [{ label: "[PT01] 적치등록" }, { label: "[PT09] 적치이력 조회" }] },
    ],
  },
  {
    label: "재고관리",
    children: [
      { label: "재고조회", children: [{ label: "[SD01] 재고 현황" }, { label: "[SD55] 재고 조회(ALL)" }, { label: "[SD02] 재고 트랜잭션 조회" }, { label: "[SD03] 재고 적재이력 조회" }, { label: "[SD04] 재고 트랜잭션 조회(ALL)" }, { label: "[SD05] 부자재 재고현황 조회" }, { label: "[SD06] 채화재고 현황" }, { label: "[DS10] 재고 조회" }] },
      { label: "재고이동", children: [{ label: "[MV01] 재고 이동생성" }, { label: "[MV04] 재고 이동실적 조회" }, { label: "[MV14] 로케이션 변경" }, { label: "[MV11] 재고 이동확정" }, { label: "[MV05] 재고 이동실적 조회(ALL)" }, { label: "[MV20] 재고이동생성(WCS)" }, { label: "[MV21] 재고이동확정(WCS)" }, { label: "[MV25] WCS 이력조회" }, { label: "[MV06] 재고 이동생성(생산)" }, { label: "[MV07] 재고 이동실적 조회(생산)" }, { label: "[MV08] 재고 이동확정(생산)" }, { label: "[MV09] 자동창고 출고재고 이동(생산)" }, { label: "[MV10] 자동창고 입고재고 이동(생산)" }] },
      { label: "재고조정", children: [{ label: "[SJ01] 재고조정(차감)" }, { label: "[SJ02] 재고조정(증가)" }, { label: "[SJ05] 재고상태변경" }, { label: "[SJ06] 재고조정실적 조회" }, { label: "[SJ07] 재고상태변경실적 조회" }, { label: "[SJ09] 재고조정(차감)(생산)" }, { label: "[SJ10] 재고조정(증가)(생산)" }, { label: "[SJ21] 자재상태변경(재고상태변경)" }, { label: "[SJ22] 자재상태변경실적 조회" }, { label: "[RDL23] 로케이션 폐기" }, { label: "[SJ30] 자동창고 부자재 재고실사" }] },
      { label: "재고실사", children: [{ label: "[IP01] 재고실사 생성" }, { label: "[IP02] 재고실사 조회" }, { label: "[IP04] 재고실사 확정" }, { label: "[IP09] 재고실사 실적조회" }] },
    ],
  },
  {
    label: "출고관리(물류)",
    children: [
      { label: "생산계획", children: [{ label: "[WDL66] MES 생산지시 조회" }, { label: "[WDL67] MES 작업지시 현황" }] },
      { label: "출고오더", children: [{ label: "[OM03] 출고오더등록(WMS)" }, { label: "[WDL00] 출고오더 조회" }] },
      { label: "배차", children: [{ label: "[WDL01] 배차 계획" }, { label: "[WDL02] 배차 등록" }, { label: "[WDL98] 배차등록(수출)" }, { label: "[WDL03] 배차 확인" }, { label: "[WDL88] 납품분할" }] },
      { label: "웨이브", children: [{ label: "[WDL04] WAVE 생성" }] },
      { label: "할당", children: [{ label: "[WDL05] 할당관리" }] },
      { label: "피킹", children: [{ label: "[WDL26] 자동창고 피킹관리" }, { label: "[WDL16] 피킹관리" }, { label: "[WDL77] 피킹검수" }] },
      { label: "출고확정", children: [{ label: "[WDL07] 출고완료" }] },
      { label: "출고이력", children: [{ label: "[WDL09] 출고내역조회" }, { label: "[WDL19] 출고이력 상세조회" }] },
    ],
  },
  {
    label: "레포트",
    children: [{ label: "대시보드 관리" }],
  },
  {
    label: "매뉴얼",
    children: [{ label: "매뉴얼관리" }],
  },
];

const ORANGE = "#F26522";
const ORANGE_DARK = "#D9541A";
const fmt = (n) => n.toLocaleString("ko-KR");

/* ---------------- portal: sidebar ---------------- */
function Sidebar({ lang, category, setCategory, counts }) {
  return (
    <aside className="hidden w-64 shrink-0 flex-col bg-[#2B2B30] text-slate-300 lg:flex">
      <div className="flex items-center gap-3 px-5 py-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg text-white" style={{ background: ORANGE }}>
          <Package size={22} />
        </div>
        <div>
          <p className="text-sm font-black leading-tight text-white">AutoOps Portal</p>
          <p className="text-[11px] leading-tight text-slate-400">Miryang Logistics</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-2">
        {categories.map((c) => {
          const Icon = c.icon;
          const isActive = category === c.key;
          return (
            <button
              key={c.key}
              onClick={() => setCategory(c.key)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition ${isActive ? "text-white" : "hover:bg-white/10 hover:text-white"}`}
              style={isActive ? { background: ORANGE } : {}}
            >
              <Icon size={17} />
              <span className="flex-1">{t(lang, c.zh, c.ko, c.en)}</span>
              {c.key !== "all" && (
                <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${isActive ? "bg-white/25 text-white" : "bg-white/10 text-slate-400"}`}>
                  {counts[c.key] || 0}
                </span>
              )}
            </button>
          );
        })}
      </nav>
      <div className="mx-3 mb-3 rounded-xl bg-white/5 p-4">
        <div className="mb-2 flex items-center gap-2 text-sm font-bold text-white">
          <ShieldCheck size={16} style={{ color: ORANGE }} />
          {t(lang, "现场优先原则", "현장 우선 원칙", "Field-First Principle")}
        </div>
        <p className="text-xs leading-5 text-slate-400">
          {t(lang, "先确认实物，再处理系统。所有异常都要留下原因、处理步骤和结果确认。", "실물을 먼저 확인하고 시스템을 처리합니다. 모든 오류는 원인, 조치, 결과를 기록합니다.", "Check the physical goods first, then the system. Record cause, action and result for every error.")}
        </p>
      </div>
      <div className="flex items-center gap-3 border-t border-white/10 px-5 py-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-slate-300">
          <User size={16} />
        </div>
        <div>
          <p className="text-xs font-bold text-white">{t(lang, "管理员", "관리자", "Admin")}</p>
          <p className="text-[11px] text-slate-500">Version v2.0 · 2026-11-23</p>
        </div>
      </div>
    </aside>
  );
}

/* ---------------- portal: briefing panel ---------------- */
function BriefingPanel({ lang, item, allItems, onOpenDetail, onOpenSimulator }) {
  if (!item) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-400 shadow-sm">
        {t(lang, "选择一个 SOP 条目查看简报。", "SOP 항목을 선택하면 브리핑이 표시됩니다.", "Select an SOP item to see its briefing.")}
      </div>
    );
  }
  const cat = categories.find((c) => c.key === item.category);
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2">
        <span className="h-1 w-6 rounded-full" style={{ background: ORANGE }} />
        <span className="text-xs font-bold text-slate-500">{t(lang, "业务简报", "업무 브리핑", "Work Briefing")}</span>
      </div>
      <h3 className="mt-3 text-xl font-black text-slate-900">
        [{item.code}] {t(lang, item.titleZh, item.titleKo, item.titleEn || item.titleKo)}
      </h3>
      <p className="mt-1 text-xs text-slate-400">
        SOP · {t(lang, cat?.zh, cat?.ko, cat?.en)} · {t(lang, item.centerZh, item.centerKo, item.centerEn || item.centerKo)}
      </p>
      <p className="mt-3 text-sm leading-6 text-slate-600">{renderLinkedText(t(lang, item.descZh, item.descKo, item.descEn || item.descKo), lang, allItems, onOpenDetail)}</p>

      <div className="mt-5 border-t border-slate-100 pt-4">
        <p className="text-sm font-black text-slate-800">{t(lang, "开始前准备", "시작 전 준비", "Before You Start")}</p>
        <p className="mt-1.5 text-sm leading-6 text-slate-500">{renderLinkedText(t(lang, item.scopeZh, item.scopeKo, item.scopeEn || item.scopeKo), lang, allItems, onOpenDetail)}</p>
      </div>

      <div className="mt-4 border-t border-slate-100 pt-4">
        <p className="text-sm font-black text-slate-800">{t(lang, "核心流程", "핵심 절차", "Key Steps")}</p>
        <ol className="mt-2 space-y-1.5">
          {item.steps.slice(0, 3).map((s, i) => (
            <li key={i} className="flex items-center gap-2.5 text-sm text-slate-600">
              <span className="text-xs font-black" style={{ color: ORANGE }}>{String(i + 1).padStart(2, "0")}</span>
              {stepTitle(lang, s)}
            </li>
          ))}
        </ol>
        <p className="mt-2 text-xs text-slate-400">
          {t(lang, `共 ${item.steps.length} 步`, `전체 ${item.steps.length}단계`, `${item.steps.length} steps total`)}
        </p>
      </div>

      <div className="mt-4 rounded-xl bg-amber-50 p-4">
        <p className="text-sm font-black text-amber-800">{t(lang, "请确认", "확인하세요", "Please Check")}</p>
        <p className="mt-1 text-sm leading-6 text-amber-700">{t(lang, item.cautionZh, item.cautionKo, item.cautionEn || item.cautionKo)}</p>
      </div>

      <div className="mt-4 space-y-1 text-xs text-slate-400">
        <p>{t(lang, "编写·修改", "작성·수정", "Author")} · {t(lang, "管理员", "관리자", "Admin")}</p>
        <p>{t(lang, "修订日", "개정일", "Revised")} · {item.revised}</p>
      </div>

      {item.hasSimulator ? (
        <>
          <button
            onClick={() => onOpenSimulator(item)}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-black text-white shadow-sm transition hover:opacity-90"
            style={{ background: ORANGE }}
          >
            <Play size={16} />
            {t(lang, "打开练习模拟器", "연습 시뮬레이터 열기", "Open Practice Simulator")}
          </button>
          <button
            onClick={() => onOpenDetail(item)}
            className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-600 transition hover:border-orange-200 hover:text-orange-600"
          >
            {t(lang, "查看详细流程", "절차 자세히 보기", "View Procedure")}
          </button>
        </>
      ) : (
        <>
          <button
            onClick={() => onOpenDetail(item)}
            className="mt-5 w-full rounded-xl px-4 py-3 text-sm font-black text-white shadow-sm transition hover:opacity-90"
            style={{ background: ORANGE }}
          >
            {t(lang, "查看详细流程", "절차 자세히 보기", "View Procedure")}
          </button>
          <p className="mt-2 text-center text-xs text-slate-400">
            {t(lang, "练习模拟器准备中 — 需要 WMS 画面截图", "연습 시뮬레이터 준비 중 — WMS 화면 캡처가 필요합니다", "Practice simulator in preparation — WMS screenshot needed")}
          </p>
        </>
      )}
    </div>
  );
}

/* ---------------- portal: SOP detail modal (flowchart) ---------------- */
/* ---------------- SOP edits + favorites (PR Desk-style, local save) ---------------- */
/* The portal is a static site: edits and favorites live in this browser's
   localStorage. Nothing is written back to the repo or to PR Desk. */
const FAV_KEY = "sop-favorites-v1";
const OVERRIDE_KEY = "sop-overrides-v1";
const SYS_CHIPS = ["WMS", "WCS", "RCP", "SAP", "MES", "현장", "관리자"];
function loadLs(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}
/* Returns true only when the write actually landed. Callers must surface
   a failure instead of claiming success (quota / private mode). */
function saveLs(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return window.localStorage.getItem(key) !== null;
  } catch (e) {
    return false;
  }
}
const DRAFT_KEY_PREFIX = "sop-draft-v1-";
/* Shared publishing: Netlify Function + Netlify Blobs (netlify/functions/docs.mjs).
   Reads are open; writes need the shared edit code (server env var
   SOP_EDIT_CODE — never in this code). localStorage stays as offline cache.
   Every failure is surfaced; success is claimed only on a real 200. */
const SHARED_API = "/api/docs";
const EDIT_CODE_KEY = "sop-edit-code-session";
async function fetchSharedDocs() {
  const res = await fetch(SHARED_API, { headers: { accept: "application/json" } });
  if (res.status === 501) return { status: "unconfigured", overrides: {} };
  if (!res.ok) throw new Error("shared fetch " + res.status);
  const data = await res.json();
  return { status: "online", overrides: (data && data.overrides) || {}, updatedAt: data && data.updatedAt };
}
async function publishSharedDoc(doc, editCode) {
  const res = await fetch(SHARED_API, {
    method: "PUT",
    headers: { "content-type": "application/json", "x-edit-code": editCode || "" },
    body: JSON.stringify({ doc }),
  });
  if (res.status === 401 || res.status === 403) return { ok: false, reason: "bad-code" };
  if (res.status === 501) return { ok: false, reason: "unconfigured" };
  if (!res.ok) return { ok: false, reason: "http-" + res.status };
  const data = await res.json().catch(() => ({}));
  return { ok: true, overrides: (data && data.overrides) || null, updatedAt: data && data.updatedAt };
}
function defaultSysFor(item) {
  return item && item.category === "system" ? "SAP" : "WMS";
}
function stepSys(step, item) {
  return (step && step.sys) || defaultSysFor(item);
}
function applyOverrides(items, overrides) {
  const map = overrides || {};
  const merged = items.map((x) => (map[x.code] ? { ...x, ...map[x.code] } : x));
  Object.keys(map).forEach((code) => {
    if (!items.some((x) => x.code === code) && map[code] && map[code].isNew) merged.push(map[code]);
  });
  return merged;
}
function cleanStep(s) {
  return {
    ko: (s.ko || "").trim(),
    zh: (s.zh || s.ko || "").trim(),
    dko: (s.dko || "").trim(),
    dzh: (s.dzh || s.dko || "").trim(),
    sys: (s.sys || "").trim(),
    caution: !!s.caution,
    exc: !!s.exc,
    excFor: s.exc && Number.isFinite(s.excFor) ? s.excFor : null,
    img: s.img || "",
    noteKo: (s.noteKo || "").trim(),
    noteZh: (s.noteZh || "").trim(),
    en: (s.en || "").trim(),
    den: (s.den || "").trim(),
    noteEn: (s.noteEn || "").trim(),
  };
}
function nextUserCode(allItems) {
  const codes = new Set((allItems || []).map((x) => x.code));
  let n = 1;
  while (codes.has("USR-" + String(n).padStart(2, "0"))) n++;
  return "USR-" + String(n).padStart(2, "0");
}
/* @[CODE] tokens in scope/purpose text are real links to that SOP's detail.
   New tokens are "@[CODE]" only; old tokens were "@[CODE] title" (title typed
   out as plain text). The parser accepts both: a trailing title that matches
   the target's own title is swallowed so it is not shown twice. Pure function
   (no JSX) so it can be unit-tested in node. */
function parseLinkedTokens(text, allItems) {
  const s = String(text || "");
  const re = /@\[([A-Z0-9-]+)\]/g;
  const out = [];
  const pushText = (t0) => {
    if (!t0) return;
    const lastP = out[out.length - 1];
    if (lastP && lastP.type === "text") lastP.text += t0;
    else out.push({ type: "text", text: t0 });
  };
  let last = 0;
  let m;
  while ((m = re.exec(s))) {
    if (m.index > last) pushText(s.slice(last, m.index));
    const target = (allItems || []).find((x) => x.code === m[1]);
    let end = re.lastIndex;
    if (target) {
      const rest = s.slice(end);
      const titles = [target.titleKo, target.titleZh].filter(Boolean);
      for (const tt of titles) {
        if (rest.startsWith(" " + tt)) {
          const after = rest[1 + tt.length];
          if (after === undefined || !/[A-Za-z0-9가-힣一-鿿]/.test(after)) {
            end += 1 + tt.length;
            break;
          }
        }
      }
      out.push({ type: "link", code: target.code, item: target });
    } else {
      pushText(m[0]);
    }
    last = end;
    re.lastIndex = end;
  }
  if (last < s.length) pushText(s.slice(last));
  return out;
}
/* Renders text with @[CODE] tokens as clickable chips. onOpen may be null
   (edit-mode preview) — then chips render as static labels, not buttons. */
function renderLinkedText(text, lang, allItems, onOpen) {
  return parseLinkedTokens(text, allItems).map((p, i) => {
    if (p.type !== "link") return <span key={i}>{p.text}</span>;
    const label = `[${p.code}] ${t(lang, p.item.titleZh, p.item.titleKo, p.item.titleEn || p.item.titleKo)}`;
    if (!onOpen) {
      return (
        <span key={i} className="mx-0.5 inline-flex items-center gap-1 rounded-full border border-orange-200 bg-orange-50 px-2 py-0.5 text-xs font-bold text-orange-600">
          <FileText size={11} />
          {label}
        </span>
      );
    }
    return (
      <button
        key={i}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onOpen(p.item);
        }}
        className="mx-0.5 inline-flex items-center gap-1 rounded-full border border-orange-200 bg-orange-50 px-2 py-0.5 text-xs font-bold text-orange-600 transition hover:bg-orange-100"
        title={label}
      >
        <FileText size={11} />
        {label}
      </button>
    );
  });
}
/* 텍스트로 절차 만들기: one line (or one ">" menu path) per step.
   Splits a paragraph into sentences on . 。 ! ? and on 다음 / 그 다음 / 그리고.
   Step titles come only from the typed text — nothing is invented. */
function parseFlowText(text, item) {
  const defSys = defaultSysFor(item);
  const sysOf = (seg, def) => {
    const m = /(WMS|WCS|RCP|SAP|MES)/i.exec(seg);
    if (m) return m[1].toUpperCase();
    if (/품질|质检|质量检验|冻结|동결/.test(seg)) return "품질검수";
    if (/현장|现场|装车|상차/.test(seg)) return "현장";
    if (/관리자/.test(seg)) return "관리자";
    return def;
  };
  const hasKo = (v) => /[가-힣]/.test(v);
  const hasZh = (v) => /[\u4e00-\u9fff]/.test(v);
  /* "中文 / 한국어" or "한국어 / 中文" inside one step stays one step. */
  const splitBi = (v) => {
    const parts = v.split(/\s*[/|]\s*/).map((p) => p.trim()).filter(Boolean);
    if (parts.length === 2 && hasZh(parts[0]) !== hasZh(parts[1]) && (hasKo(parts[0]) || hasKo(parts[1]))) {
      return hasZh(parts[0]) && !hasKo(parts[0])
        ? { zh: parts[0], ko: parts[1] }
        : { ko: parts[0], zh: parts[1] };
    }
    return hasKo(v) && !hasZh(v) ? { ko: v, zh: "" } : { zh: v, ko: "" };
  };
  const chunks = [];
  const pushChunk = (c, def) => {
    let v = c.trim()
      .replace(/^(STEP\s*)?\d+\s*[.)、:：-]\s*/i, "")
      .replace(/^[①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳]\s*/, "")
      .replace(/^(첫째|둘째|셋째|넷째|다섯째)[,，]?\s*/, "")
      .replace(/^[-*•]\s*/, "");
    if (!v) return;
    const sys = sysOf(v, def);
    v = v.replace(/^(WMS|WCS|RCP|SAP|MES)\s*[-–:]\s*/i, "").trim();
    if (v) chunks.push({ text: v, sys });
  };
  const lines = String(text || "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  /* First line is the title when more lines follow and it has no separator. */
  let title = null;
  if (lines.length > 1 && !/[>→]/.test(lines[0]) && !/^\d+[.)、]/.test(lines[0])) {
    title = splitBi(lines[0].replace(/^(제목|标题)\s*[:：]\s*/, ""));
    lines.shift();
  }
  lines.forEach((line) => {
    if (/[>→]/.test(line)) {
      const m = /^(WMS|WCS|RCP|SAP|MES)\s*[-–:]/i.exec(line);
      const lineDef = m ? m[1].toUpperCase() : defSys;
      line.split(/\s*(?:>|→|->)\s*/).forEach((seg) => pushChunk(seg, lineDef));
    } else {
      line
        .split(/(?<=[.。!?])\s+|\s+다음\s+|\s+그\s*다음\s+|\s+그리고\s+/)
        .map((p) => p.trim())
        .filter(Boolean)
        .forEach((p) => pushChunk(p, defSys));
    }
  });
  const steps = chunks.map(({ text: c, sys }) => {
    const bi = splitBi(c);
    const short = (v) => (v && v.length > 24 ? v.slice(0, 24) + "…" : v || "");
    return {
      ko: short(bi.ko) || short(bi.zh), zh: short(bi.zh) || short(bi.ko),
      dko: bi.ko || "", dzh: bi.zh || "", sys, caution: false, exc: false, excFor: null,
    };
  });
  return { title, steps };
}

/* Shared flowchart node (detail view + edit view). Caution = red + ⚠ (PR Desk),
   exception = amber dashed + 예외 chip, selected = dark border.
   num: display number (defaults to i+1); compact: full-width node for the
   exception column; excColumn: node already sits in the 예외 column, so the
   in-node 예외 chip is redundant and hidden. */
const SYS_COLORS = {
  SAP: "#2563EB", MES: "#7C3AED", WMS: "#16A34A", WCS: "#0891B2",
  "WMS/WCS": "#0D9488", "WMS→WCS": "#0D9488",
  "품질검수": "#EA580C", "현장": "#64748B", RCP: "#9333EA", "관리자": "#475569",
};
function sysColor(sys) { return SYS_COLORS[sys] || "#94A3B8"; }
function FlowStepNode({ lang, s, i, num, compact, excColumn, selected, item, onClick }) {
  const sys = stepSys(s, item);
  const accent = s.exc ? "#DC2626" : sysColor(sys);
  const style = s.caution
    ? "border-red-300 bg-red-50 shadow-sm"
    : s.exc
      ? "border-dashed border-red-300 bg-red-50/60"
      : selected
        ? "border-[#232C3D] bg-slate-50 shadow-sm"
        : "border-slate-200 bg-white hover:border-slate-300";
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative rounded-xl border-2 px-4 py-3 text-center transition ${compact ? "w-full" : "w-72"} ${style}`}
      style={{ boxShadow: `inset 4px 0 0 ${accent}` }}
    >
      {s.caution && (
        <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white">
          <AlertTriangle size={12} />
        </span>
      )}
      <p className="text-[11px] font-black" style={{ color: selected ? ORANGE : "#94A3B8" }}>
        {num || String(i + 1).padStart(2, "0")}
        {!excColumn && s.exc ? (
          <span className="ml-1 rounded bg-amber-100 px-1 py-0.5 text-[10px] font-black text-amber-700">
            {t(lang, "例外", "예외", "Exception")}
          </span>
        ) : null}
      </p>
      {biTitle(lang, s.zh, s.ko, s.en).map((line, li) => (
        <p key={li} className={`text-sm font-black text-slate-800 ${li === 0 ? "mt-0.5" : "text-xs text-slate-500"}`}>{line}</p>
      ))}
      <p className="mt-0.5 text-[11px] font-bold" style={{ color: accent }}>{sys}</p>
    </button>
  );
}
function FlowArrow() {
  return (
    <div className="flex flex-col items-center py-1 text-slate-300">
      <span className="h-4 w-px bg-slate-300" />
      <ChevronDown size={14} />
    </div>
  );
}

/* ---------------- SOP edit modal (PR Desk SOP 수정) ---------------- */
function SopEditModal({ lang, item, isNew, allItems, hasOverride, onClose, onSave, onReset, notify }) {
  const blank = {
    code: "",
    titleKo: "",
    titleZh: "",
    titleEn: "",
    category: "operation",
    centerKo: "미지정",
    centerZh: "未指定",
    docType: "SOP",
    importance: "Medium",
    prepKo: "",
    prepZh: "",
    scopeKo: "",
    scopeZh: "",
    descKo: "",
    descZh: "",
    cautionKo: "",
    cautionZh: "",
    tags: [],
    steps: [],
    relatedCodes: null,
  };
  const initDraft = (src) => ({
    code: src.code || "",
    titleKo: src.titleKo || "",
    titleZh: src.titleZh || "",
    titleEn: src.titleEn || "",
    category: src.category || "operation",
    centerKo: src.centerKo || "미지정",
    centerZh: src.centerZh || "未指定",
    docType: src.docType || "SOP",
    importance: src.importance || "Medium",
    prepKo: src.prepKo || "",
    prepZh: src.prepZh || "",
    scopeKo: src.scopeKo || "",
    scopeZh: src.scopeZh || "",
    descKo: src.descKo || "",
    descZh: src.descZh || "",
    cautionKo: src.cautionKo || "",
    cautionZh: src.cautionZh || "",
    tags: [...(src.tags || [])],
    steps: (src.steps || []).map(cleanStep),
    relatedCodes: src.relatedCodes ? [...src.relatedCodes] : null,
  });
  const [draft, setDraft] = useState(() => (isNew ? { ...blank, code: nextUserCode(allItems) } : initDraft(item)));
  const [tab, setTab] = useState("info");
  const [stepIdx, setStepIdx] = useState(0);
  const [flowText, setFlowText] = useState("");
  const [linkFor, setLinkFor] = useState(null);
  const [saveError, setSaveError] = useState("");
  const [saving, setSaving] = useState(false);
  const draftKey = DRAFT_KEY_PREFIX + (isNew ? "new" : (item && item.code) || "new");
  const [draftRestored, setDraftRestored] = useState(false);
  /* Restore an autosaved draft once, only with the user's OK. */
  useEffect(() => {
    const saved = loadLs(draftKey, null);
    if (saved && saved.draft && JSON.stringify(saved.draft) !== JSON.stringify(draft)) {
      if (window.confirm(t(lang, "发现未保存的草稿，是否恢复继续编辑？", "저장되지 않은 임시본이 있습니다. 복원하여 계속 편집하시겠습니까?", "An unsaved draft was found. Restore it?"))) {
        setDraft(saved.draft);
        setDraftRestored(true);
      } else {
        try { window.localStorage.removeItem(draftKey); } catch (e) {}
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  /* Autosave draft (local only) on every change. */
  useEffect(() => {
    const id = setTimeout(() => saveLs(draftKey, { draft, savedAt: Date.now() }), 600);
    return () => clearTimeout(id);
  }, [draft, draftKey]);
  const clearDraft = () => { try { window.localStorage.removeItem(draftKey); } catch (e) {} };
  const requestClose = () => {
    const dirty = JSON.stringify(draft) !== JSON.stringify(isNew ? { ...blank, code: draft.code } : initDraft(item));
    if (dirty && !window.confirm(t(lang, "有未保存的修改，确定放弃吗？（草稿已自动保存在本机）", "저장되지 않은 변경 사항이 있습니다. 포기하시겠습니까? (임시본은 이 기기에 자동 저장됨)", "Discard unsaved changes? (draft is autosaved on this device)"))) return;
    onClose();
  };
  const [relQuery, setRelQuery] = useState("");
  const set = (patch) => setDraft((d) => ({ ...d, ...patch }));
  const setStep = (i, patch) =>
    setDraft((d) => ({ ...d, steps: d.steps.map((s, j) => (j === i ? { ...s, ...patch } : s)) }));
  const cur = draft.steps[stepIdx];
  const mainSteps = draft.steps.map((s, i) => ({ s, i })).filter(({ s }) => !s.exc);
  const excSteps = draft.steps.map((s, i) => ({ s, i })).filter(({ s }) => s.exc);
  const relDefault = (allItems || [])
    .filter((x) => x.category === draft.category && x.code !== draft.code)
    .map((x) => x.code);
  const relCodes = draft.relatedCodes || relDefault;
  const editTabs = [
    { key: "info", ko: "기본 정보", zh: "基本信息", en: "Basic Info" },
    { key: "steps", ko: "작업 절차", zh: "操作流程", en: "Procedure" },
    { key: "caution", ko: "주의사항", zh: "注意事项", en: "Cautions" },
    { key: "related", ko: "관련 문서", zh: "相关文档", en: "Related" },
  ];
  const inputCls =
    "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-orange-300";
  const labelCls = "mb-1.5 block text-xs font-bold text-slate-500";

  const doGenerate = () => {
    const { title, steps } = parseFlowText(flowText, { category: draft.category });
    if (!steps.length) {
      setSaveError(t(lang, "请先在文本框里写一段流程描述", "절차 내용을 먼저 입력하세요", "Type the procedure first"));
      return;
    }
    if (draft.steps.length && !window.confirm(t(lang, "重新生成会覆盖现有步骤，确定吗？", "다시 생성하면 기존 단계를 덮어씁니다. 계속하시겠습니까?", "Regenerating overwrites existing steps. Continue?"))) return;
    const patch = { steps };
    if (title && (title.zh || title.ko)) {
      if (title.zh && !draft.titleZh) patch.titleZh = title.zh;
      if (title.ko && !draft.titleKo) patch.titleKo = title.ko;
    }
    set(patch);
    setStepIdx(0);
    setSaveError("");
    notify(t(lang, `已生成 ${steps.length} 个步骤`, `${steps.length}개의 단계가 생성되었습니다`, `${steps.length} steps generated`));
  };
  const addStep = (exc) => {
    const curMainNum = draft.steps.slice(0, stepIdx + 1).filter((x) => !x.exc).length;
    const s = { ko: "", zh: "", dko: "", dzh: "", sys: defaultSysFor({ category: draft.category }), caution: false, exc: !!exc, excFor: exc ? curMainNum || null : null };
    if (exc || !draft.steps.length) {
      set({ steps: [...draft.steps, s] });
      setStepIdx(draft.steps.length);
    } else {
      /* Insert right after the selected step. */
      const next = [...draft.steps];
      next.splice(stepIdx + 1, 0, s);
      set({ steps: next });
      setStepIdx(stepIdx + 1);
    }
  };
  const moveStep = (dir) => {
    const j = stepIdx + dir;
    if (j < 0 || j >= draft.steps.length) return;
    const next = [...draft.steps];
    [next[stepIdx], next[j]] = [next[j], next[stepIdx]];
    set({ steps: next });
    setStepIdx(j);
  };
  const delStep = () => {
    if (!cur) return;
    set({ steps: draft.steps.filter((_, j) => j !== stepIdx) });
    setStepIdx(Math.max(0, stepIdx - 1));
  };
  const doSave = async (mode) => {
    if (saving) return;
    if (!draft.titleKo.trim() && !draft.titleZh.trim()) {
      setSaveError(t(lang, "保存失败：请填写标题（中文或韩文至少一项）", "저장 실패: 제목을 입력하세요 (중국어 또는 한국어 중 하나)", "Save failed: enter a title (Chinese or Korean)"));
      setTab("info");
      return;
    }
    if (!draft.steps.length) {
      setSaveError(t(lang, "保存失败：至少需要一个步骤", "저장 실패: 단계를 최소 1개 추가하세요", "Save failed: add at least one step"));
      setTab("steps");
      return;
    }
    setSaving(true);
    setSaveError("");
    const out = {
      ...item,
      ...draft,
      titleKo: draft.titleKo.trim() || draft.titleZh.trim(),
      titleZh: draft.titleZh.trim() || draft.titleKo.trim(),
      titleEn: (draft.titleEn || "").trim(),
      tags: draft.tags.filter((tg) => tg.trim()),
      steps: draft.steps.map(cleanStep),
      isNew: !!isNew,
    };
    /* onSave returns false when the local write failed: keep the modal
       open with everything intact so the user can retry. */
    const ok = await onSave(out, mode || "local");
    setSaving(false);
    if (ok === false) {
      setSaveError(mode === "shared"
        ? t(lang, "共享发布失败（原因见上方提示）。内容已保留在本机草稿，可先本地保存后重试。", "공유 게시 실패 (위 안내 참조). 내용은 이 기기 임시본에 유지되며, 로컬 저장 후 재시도하세요.", "Shared publish failed (see notice). Content kept in local draft — save locally and retry.")
        : t(lang, "保存失败：浏览器本地存储写入失败（可能空间不足）。内容已保留，请导出 JSON 备份后重试。", "저장 실패: 브라우저 로컬 저장소 쓰기 실패 (용량 부족 가능). 내용은 유지되며, JSON 백업 후 다시 시도하세요.", "Save failed: local storage write failed. Your content is kept — export a JSON backup and retry."));
      return;
    }
    clearDraft();
    onClose();
  };
  const linkPicker = (field) => {
    if (linkFor !== field) return null;
    return (
      <div className="mt-1.5 max-h-44 overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-lg">
        {(allItems || []).map((x) => (
          <button
            key={x.code}
            type="button"
            onClick={() => {
              const token = ` @[${x.code}]`;
              set({ [field]: (draft[field] || "") + token });
              setLinkFor(null);
            }}
            className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs transition hover:bg-orange-50"
          >
            <FileText size={13} style={{ color: ORANGE }} />
            <span className="font-bold text-slate-700">[{x.code}]</span>
            <span className="truncate text-slate-500">{t(lang, x.titleZh, x.titleKo, x.titleEn || x.titleKo)}</span>
          </button>
        ))}
      </div>
    );
  };
  const linkBtn = (field) => (
    <button
      type="button"
      onClick={() => setLinkFor(linkFor === field ? null : field)}
      className={`mt-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold transition ${linkFor === field ? "border-orange-300 bg-orange-50 text-orange-600" : "border-slate-200 text-slate-500 hover:border-orange-200 hover:text-orange-600"}`}
    >
      @ {t(lang, "关联文档", "문서 연결", "Link doc")}
    </button>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-3 pb-16 md:p-6 md:pb-16"
      onClick={requestClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: 0.2 }}
        className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* header */}
        <div className="border-b border-slate-100 px-6 pt-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-xl font-black text-slate-900">
                {isNew ? t(lang, "登记文档", "문서 등록", "New Document") : t(lang, "编辑 SOP", "SOP 수정", "Edit SOP")}
                {!isNew && <span className="ml-2 text-sm font-bold text-slate-400">[{draft.code}]</span>}
                {isNew && <span className="ml-2 text-sm font-bold text-slate-400">[{draft.code}]</span>}
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                {t(lang, "「本地保存」只存当前浏览器；「共享发布」发布后其他人也能看到（需编辑码）。", "「로컬 저장」은 이 브라우저만, 「공유 게시」는 다른 사람도 볼 수 있습니다 (편집 코드 필요).", "\"Save Locally\" stays in this browser; \"Publish Shared\" is visible to others (edit code required).")}
              </p>
            </div>
            <button onClick={requestClose} className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-50">
              <X size={16} />
            </button>
          </div>
          <div className="mt-4 flex gap-5">
            {editTabs.map((tb) => (
              <button
                key={tb.key}
                type="button"
                onClick={() => setTab(tb.key)}
                className={`border-b-2 pb-2.5 text-sm font-bold transition ${tab === tb.key ? "border-slate-900 text-slate-900" : "border-transparent text-slate-400 hover:text-slate-600"}`}
              >
                {t(lang, tb.zh, tb.ko, tb.en)}
              </button>
            ))}
          </div>
        </div>

        {/* body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {tab === "info" && (
            <div className="mx-auto max-w-3xl space-y-5">
              <p className="text-xs font-bold text-slate-400">{t(lang, "韩文原文编辑", "한국어 원문 편집", "Edit Korean original")}</p>
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <label className={labelCls}>{t(lang, "文档类型", "문서 유형", "Doc Type")}</label>
                  <select value={draft.docType} onChange={(e) => set({ docType: e.target.value })} className={inputCls}>
                    {["SOP", "매뉴얼", "체크리스트", "가이드"].map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>{t(lang, "适用中心", "적용 센터", "Center")}</label>
                  <input value={draft.centerKo} onChange={(e) => set({ centerKo: e.target.value, centerZh: e.target.value })} className={inputCls} placeholder={t(lang, "未指定 / 通用 / 密阳中心等", "미지정 / 공통 / 밀양센터 등", "All / Common / Miryang Center")} />
                </div>
                <div>
                  <label className={labelCls}>{t(lang, "开始前准备（每行一项）", "시작 전 준비 (한 줄에 항목·내용)", "Before Start")}</label>
                  <textarea value={draft.prepKo} onChange={(e) => set({ prepKo: e.target.value })} className={inputCls} rows={2} placeholder={t(lang, "日程：出库日、进车时间\n物量：产品、数量", "일정: 출고일·입차 시간\n물량: 제품·수량", "Schedule: date / Volume: items")} />
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className={labelCls}>{t(lang, "所属分类", "소속 분류", "Category")}</label>
                  <select value={draft.category} onChange={(e) => set({ category: e.target.value })} className={inputCls}>
                    {categories.filter((c) => c.key !== "all").map((c) => (
                      <option key={c.key} value={c.key}>{t(lang, c.zh, c.ko, c.en)}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>{t(lang, "重要度", "중요도", "Importance")}</label>
                  <select value={draft.importance} onChange={(e) => set({ importance: e.target.value })} className={inputCls}>
                    <option value="High">{t(lang, "High - 高", "High - 높음", "High")}</option>
                    <option value="Medium">{t(lang, "Medium - 中", "Medium - 중간", "Medium")}</option>
                    <option value="Low">{t(lang, "Low - 低", "Low - 낮음", "Low")}</option>
                  </select>
                </div>
              </div>
              <div>
                <label className={labelCls}>{t(lang, "标题（韩文）", "제목", "Title (KO)")}</label>
                <input value={draft.titleKo} onChange={(e) => set({ titleKo: e.target.value })} className={inputCls} placeholder={item?.titleKo || ""} />
              </div>
              <div>
                <label className={labelCls}>{t(lang, "标题（中文）", "제목 (중국어)", "Title (ZH)")}</label>
                <input value={draft.titleZh} onChange={(e) => set({ titleZh: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>{t(lang, "标签（逗号分隔）", "태그", "Tags")}</label>
                <input
                  value={draft.tags.join(", ")}
                  onChange={(e) => set({ tags: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })}
                  className={inputCls}
                  placeholder={(item?.tags || []).join(", ")}
                />
              </div>
              <div>
                <label className={labelCls}>{t(lang, "适用范围", "적용 범위", "Scope")}</label>
                <input value={draft.scopeKo} onChange={(e) => set({ scopeKo: e.target.value })} className={inputCls} placeholder={t(lang, "输入内容 - @ 关联 SOP", "내용 입력 - @로 SOP 연결", "Type here - @ to link a SOP")} />
                {linkBtn("scopeKo")}
                {linkPicker("scopeKo")}
                {(draft.scopeKo || "").includes("@[") && (
                  <p className="mt-2 text-xs leading-6 text-slate-500">
                    {t(lang, "预览：", "미리보기: ", "Preview: ")}
                    {renderLinkedText(draft.scopeKo, lang, allItems, null)}
                  </p>
                )}
              </div>
              <div>
                <label className={labelCls}>{t(lang, "适用范围（中文）", "적용 범위 (중국어)", "Scope (ZH)")}</label>
                <input value={draft.scopeZh} onChange={(e) => set({ scopeZh: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>{t(lang, "目的", "목적", "Purpose")}</label>
                <textarea value={draft.descKo} onChange={(e) => set({ descKo: e.target.value })} className={inputCls} rows={3} placeholder={t(lang, "输入内容 - @ 关联 SOP", "내용 입력 - @로 SOP 연결", "Type here - @ to link a SOP")} />
                {linkBtn("descKo")}
                {linkPicker("descKo")}
                {(draft.descKo || "").includes("@[") && (
                  <p className="mt-2 text-xs leading-6 text-slate-500">
                    {t(lang, "预览：", "미리보기: ", "Preview: ")}
                    {renderLinkedText(draft.descKo, lang, allItems, null)}
                  </p>
                )}
              </div>
              <div>
                <label className={labelCls}>{t(lang, "目的（中文）", "목적 (중국어)", "Purpose (ZH)")}</label>
                <textarea value={draft.descZh} onChange={(e) => set({ descZh: e.target.value })} className={inputCls} rows={3} />
              </div>
            </div>
          )}

          {tab === "steps" && (
            <div>
              <p className="text-xs font-bold text-slate-400">- {t(lang, "用文字创建流程", "텍스트로 절차 만들기", "Build from Text")}</p>
              <p className="mt-2 text-sm font-black text-slate-800">
                {t(lang, "用文字写流程 - 口述即可整理，菜单路径按顺序生成。", "텍스트로 절차 작성 - 말로 쓰면 정리하고, 메뉴 경로는 순서대로 생성합니다.", "Write it in words — it will be tidied up, menu paths generated in order.")}
              </p>
              <div className="mt-3 flex gap-3">
                <textarea
                  value={flowText}
                  onChange={(e) => setFlowText(e.target.value)}
                  className={`${inputCls} flex-1`}
                  rows={3}
                  placeholder={t(lang, "例：第一行写标题，下一行写 WMS - 入库管理 > 入库预定 > 查询 > 保存。也可以直接口述流程。", "예: 첫 줄에 제목을 쓰고, 다음 줄에 WMS - 입고관리 > 입고예정 > 조회 > 저장 처럼 입력하세요. 또는 말로 흐름을 적어도 됩니다.", "E.g. first line the title, next line WMS - Inbound > Create ASN > Search > Save. Or just describe the flow in words.")}
                />
                <button
                  type="button"
                  onClick={doGenerate}
                  className="shrink-0 self-start rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-black text-white transition hover:bg-slate-700"
                >
                  {t(lang, "生成流程", "흐름 생성", "Generate Flow")}
                </button>
              </div>
              <p className="mt-2 text-xs font-bold text-orange-600">
                {t(lang, "简明表达标准：步骤名要短，让现场一眼看懂；只有出问题的情况才在右侧另列为例外。", "간단한 표현 기준: 현장 시나리오 바로 이해할 수 있게 단계명을 짧게 만들고, 문제가 생기는 경우만 오른쪽 공간에 예외로 분리합니다.", "Keep step names short so the floor can read them at a glance; only problem cases go to the right as exceptions.")}
              </p>
              <div className="mt-4 flex items-center gap-2">
                <button type="button" onClick={() => addStep(false)} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 transition hover:border-orange-200 hover:text-orange-600">
                  <Plus size={14} /> {t(lang, "添加步骤", "단계", "Add Step")}
                </button>
                <button type="button" onClick={() => addStep(true)} className="flex items-center gap-1.5 rounded-lg border border-amber-300 px-3 py-2 text-xs font-bold text-amber-700 transition hover:bg-amber-50">
                  <Plus size={14} /> {t(lang, "添加例外", "예외", "Add Exception")}
                </button>
                <button type="button" onClick={delStep} disabled={!cur} className="flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-2 text-xs font-bold text-red-500 transition enabled:hover:bg-red-50 disabled:opacity-40">
                  <Trash2 size={14} /> {t(lang, "删除", "삭제", "Delete")}
                </button>
                <button type="button" onClick={() => moveStep(-1)} disabled={!cur || stepIdx === 0} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 transition enabled:hover:border-orange-200 enabled:hover:text-orange-600 disabled:opacity-40">
                  ↑ {t(lang, "上移", "위로", "Up")}
                </button>
                <button type="button" onClick={() => moveStep(1)} disabled={!cur || stepIdx >= draft.steps.length - 1} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 transition enabled:hover:border-orange-200 enabled:hover:text-orange-600 disabled:opacity-40">
                  ↓ {t(lang, "下移", "아래로", "Down")}
                </button>
                <span className="ml-auto text-xs text-slate-400">{t(lang, "点选步骤，在右侧编辑", "단계를 선택해 오른쪽에서 수정하세요", "Select a step to edit it on the right")}</span>
              </div>
              <div className="mt-4 grid gap-8 md:grid-cols-[1fr_320px]">
                <div className={excSteps.length ? "grid items-start gap-6 md:grid-cols-[1fr_220px]" : "flex flex-col items-center"}>
                  <div className="flex flex-col items-center">
                    <div className="rounded-full bg-[#232C3D] px-10 py-2.5 text-sm font-black text-white">
                      {t(lang, "开始", "시작", "Start")}
                    </div>
                    {mainSteps.map(({ s, i }, j) => (
                      <React.Fragment key={i}>
                        <FlowArrow />
                        <FlowStepNode lang={lang} s={s} i={i} num={String(j + 1).padStart(2, "0")} selected={i === stepIdx} item={{ category: draft.category }} onClick={() => setStepIdx(i)} />
                      </React.Fragment>
                    ))}
                    {draft.steps.length === 0 && (
                      <p className="mt-6 text-sm text-slate-400">{t(lang, "还没有步骤：先在上面写一段话并点「生成流程」，或点「添加步骤」。", "아직 단계가 없습니다. 위에서 말로 적고 흐름 생성을 누르거나 단계를 추가하세요.", "No steps yet — describe the flow above and generate, or add a step.")}</p>
                    )}
                  </div>
                  {excSteps.length > 0 && (
                    <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4">
                      <p className="text-center text-xs font-black text-amber-700">{t(lang, "例外情况", "예외", "Exceptions")}</p>
                      <p className="mt-1 text-center text-[11px] leading-4 text-amber-600/80">
                        {t(lang, "出问题时才走的分支，不占主流程编号。", "문제가 생겼을 때만 진행하는 분기로, 주 흐름 번호를 차지하지 않습니다.", "Branches taken only when something goes wrong — they don't take main-flow numbers.")}
                      </p>
                      <div className="mt-3 flex flex-col items-center">
                        {excSteps.map(({ s, i }, j) => (
                          <React.Fragment key={i}>
                            {j > 0 && <FlowArrow />}
                            <FlowStepNode lang={lang} s={s} i={i} num={t(lang, `例外 ${String(j + 1).padStart(2, "0")}`, `예외 ${String(j + 1).padStart(2, "0")}`, `Exception ${String(j + 1).padStart(2, "0")}`)} compact excColumn selected={i === stepIdx} item={{ category: draft.category }} onClick={() => setStepIdx(i)} />
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <div className="border-l border-slate-100 pl-6">
                  {cur ? (
                    <div>
                      <p className="text-xs font-bold text-slate-400">{t(lang, "步骤编辑", "단계 편집", "Edit Step")}</p>
                      <label className="mt-4 flex items-start gap-2 text-sm text-slate-700">
                        <input
                          type="checkbox"
                          checked={!!cur.caution}
                          onChange={(e) => setStep(stepIdx, { caution: e.target.checked })}
                          className="mt-0.5 h-4 w-4 accent-red-500"
                        />
                        <span>
                          <span className="font-bold">{t(lang, "标为注意步骤", "주의 단계로 표시", "Mark as caution step")}</span>
                          <span className="block text-xs text-slate-400">{t(lang, "图形用黄色/淡红色背景", "도형의 노란색·연한 빨간색 배경", "Yellow / light-red shape background")}</span>
                        </span>
                      </label>
                      <label className="mt-3 flex items-start gap-2 text-sm text-slate-700">
                        <input
                          type="checkbox"
                          checked={!!cur.exc}
                          onChange={(e) => setStep(stepIdx, { exc: e.target.checked })}
                          className="mt-0.5 h-4 w-4 accent-amber-500"
                        />
                        <span className="font-bold">{t(lang, "标为例外步骤", "예외 단계로 표시", "Mark as exception step")}</span>
                      </label>
                      {cur.exc && (
                        <div className="mt-3">
                          <label className={labelCls}>{t(lang, "关联主流程步骤", "연결 주 단계", "Linked main step")}</label>
                          <select
                            value={cur.excFor || ""}
                            onChange={(e) => setStep(stepIdx, { excFor: e.target.value ? Number(e.target.value) : null })}
                            className={inputCls}
                          >
                            <option value="">{t(lang, "未关联", "연결 없음", "None")}</option>
                            {mainSteps.map(({ s: ms }, j) => (
                              <option key={j} value={j + 1}>{String(j + 1).padStart(2, "0")} · {t(lang, ms.zh || ms.ko, ms.ko, ms.ko)}</option>
                            ))}
                          </select>
                        </div>
                      )}
                      <div className="mt-4">
                        <label className={labelCls}>{t(lang, "标题（韩文）", "제목", "Title (KO)")}</label>
                        <input value={cur.ko} onChange={(e) => setStep(stepIdx, { ko: e.target.value })} className={inputCls} />
                      </div>
                      <div className="mt-3">
                        <label className={labelCls}>{t(lang, "标题（中文）", "제목 (중국어)", "Title (ZH)")}</label>
                        <input value={cur.zh} onChange={(e) => setStep(stepIdx, { zh: e.target.value })} className={inputCls} />
                      </div>
                      <div className="mt-3">
                        <label className={labelCls}>{t(lang, "负责系统 / 条件", "담당 시스템 / 조건", "System / Condition")}</label>
                        <input value={cur.sys} onChange={(e) => setStep(stepIdx, { sys: e.target.value })} className={inputCls} placeholder="SAP" />
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {SYS_CHIPS.map((c) => (
                            <button
                              key={c}
                              type="button"
                              onClick={() => setStep(stepIdx, { sys: c })}
                              className={`rounded-full border px-2.5 py-1 text-[11px] font-bold transition ${cur.sys === c ? "border-orange-300 bg-orange-50 text-orange-600" : "border-slate-200 text-slate-500 hover:border-orange-200 hover:text-orange-600"}`}
                            >
                              {c}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="mt-3">
                        <label className={labelCls}>{t(lang, "说明（韩文）", "설명", "Description (KO)")}</label>
                        <textarea value={cur.dko} onChange={(e) => setStep(stepIdx, { dko: e.target.value })} className={inputCls} rows={3} placeholder={t(lang, "输入处理内容。", "처리 내용을 입력하세요.", "Describe what to do.")}
                        />
                      </div>
                      <div className="mt-3">
                        <label className={labelCls}>{t(lang, "说明（中文）", "설명 (중국어)", "Description (ZH)")}</label>
                        <textarea value={cur.dzh} onChange={(e) => setStep(stepIdx, { dzh: e.target.value })} className={inputCls} rows={3} />
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-slate-400">{t(lang, "还没有可编辑的步骤。", "수정할 단계가 없습니다.", "No step to edit yet.")}</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {tab === "caution" && (
            <div className="mx-auto max-w-2xl space-y-4">
              <p className="text-xs leading-5 text-slate-400">
                {t(lang, "这里的文字显示在详情页「注意事项」标签下。标为注意的步骤会另外列在下面。", "이 내용은 상세 보기 주의사항 탭에 표시됩니다. 주의 단계로 표시된 단계는 아래에 따로 모입니다.", "This text shows on the detail view's Cautions tab. Steps marked as caution are listed below.")}
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className={labelCls}>{t(lang, "注意事项（韩文）", "주의사항", "Cautions (KO)")}</label>
                  <textarea value={draft.cautionKo} onChange={(e) => set({ cautionKo: e.target.value })} className={inputCls} rows={4} />
                </div>
                <div>
                  <label className={labelCls}>{t(lang, "注意事项（中文）", "주의사항 (중국어)", "Cautions (ZH)")}</label>
                  <textarea value={draft.cautionZh} onChange={(e) => set({ cautionZh: e.target.value })} className={inputCls} rows={4} />
                </div>
              </div>
              {draft.steps.some((s) => s.caution) ? (
                <div>
                  <p className="text-sm font-black text-slate-800">
                    {t(lang, "注意步骤", "주의 단계", "Caution Steps")} · {draft.steps.filter((s) => s.caution).length}
                  </p>
                  <div className="mt-2 space-y-2">
                    {draft.steps.map((s, i) =>
                      s.caution ? (
                        <div
                          key={i}
                          className="flex w-full items-center gap-2.5 rounded-xl border border-red-200 bg-red-50/60 px-4 py-2.5"
                        >
                          <AlertTriangle size={14} className="shrink-0 text-red-500" />
                          <span className="text-xs font-black text-red-500">{String(i + 1).padStart(2, "0")}</span>
                          <span className="flex-1 truncate text-sm font-bold text-slate-700">{t(lang, s.zh || s.ko, s.ko, s.ko)}</span>
                          <span className="text-xs text-slate-400">{stepSys(s, { category: draft.category })}</span>
                        </div>
                      ) : null
                    )}
                  </div>
                  <p className="mt-2 text-xs text-slate-400">
                    {t(lang, "在「操作流程」里点步骤，勾选「标为注意步骤」即可增减。", "작업 절차 탭에서 단계를 선택하고 주의 단계로 표시를 켜거나 꺼서 추가·제거할 수 있습니다.", "Toggle 'Mark as caution step' on a step in the Procedure tab to add or remove it here.")}
                  </p>
                </div>
              ) : (
                <p className="text-sm text-slate-400">
                  {t(lang, "目前没有标为注意的步骤。在「操作流程」里点步骤，勾选「标为注意步骤」即可添加。", "주의 단계로 표시된 단계가 없습니다. 작업 절차 탭에서 단계를 선택하고 주의 단계로 표시를 켜면 여기에 표시됩니다.", "No caution steps yet. Select a step in the Procedure tab and tick 'Mark as caution step' to add one.")}
                </p>
              )}
              <div className="rounded-xl bg-slate-50 p-5">
                <p className="text-sm font-black text-slate-800">{t(lang, "现场优先原则", "현장 우선 원칙", "Field-First Principle")}</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {t(lang, "先确认实物，再处理系统。所有异常都要留下原因、处理步骤和结果确认。", "실물을 먼저 확인하고 시스템을 처리합니다. 모든 오류는 원인, 조치, 결과를 기록합니다.", "Check the physical goods first, then the system. Record cause, action and result for every error.")}
                </p>
              </div>
            </div>
          )}

          {tab === "related" && (
            <div className="mx-auto max-w-2xl">
              <p className="text-sm text-slate-500">
                {t(lang, "勾选要关联到这篇文档的 SOP，关联的文档会显示在详情页「相关文档」里，点一下就能打开。默认关联同分类的全部文档。", "이 문서에 연결할 SOP를 선택하세요. 연결된 문서는 상세 보기 관련 문서 탭에 표시되며, 클릭하면 열립니다. 기본값은 같은 분류의 모든 문서입니다.", "Tick the SOPs to link — they show on the detail view's Related tab, click to open. By default, all SOPs in the same category are linked.")}
              </p>
              <div className="mt-4 flex items-center gap-2">
                <div className="relative flex-1">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    value={relQuery}
                    onChange={(e) => setRelQuery(e.target.value)}
                    className={`${inputCls} pl-9`}
                    placeholder={t(lang, "搜索编号或标题…", "코드나 제목 검색…", "Search code or title…")}
                  />
                </div>
                <span className="shrink-0 text-xs font-bold text-slate-500">
                  {t(lang, `已关联 ${relCodes.length} 篇`, `연결됨 ${relCodes.length}개`, `${relCodes.length} linked`)}
                </span>
                {draft.relatedCodes && (
                  <button
                    type="button"
                    onClick={() => set({ relatedCodes: null })}
                    className="shrink-0 rounded-lg border border-slate-200 px-2.5 py-2 text-[11px] font-bold text-slate-500 transition hover:border-orange-200 hover:text-orange-600"
                  >
                    {t(lang, "恢复默认", "기본값으로", "Reset to default")}
                  </button>
                )}
              </div>
              <div className="mt-4 space-y-5">
                {categories
                  .filter((c) => c.key !== "all")
                  .map((cat) => {
                    const q = relQuery.trim().toLowerCase();
                    const list = (allItems || []).filter(
                      (x) =>
                        x.code !== draft.code &&
                        x.category === cat.key &&
                        (!q || [x.code, x.titleKo, x.titleZh].join(" ").toLowerCase().includes(q))
                    );
                    if (!list.length) return null;
                    const linkedCount = list.filter((x) => relCodes.includes(x.code)).length;
                    return (
                      <div key={cat.key}>
                        <p className="mb-2 text-xs font-black text-slate-500">
                          {t(lang, cat.zh, cat.ko, cat.en)} · {linkedCount}/{list.length}
                        </p>
                        <div className="space-y-2">
                          {list.map((x) => {
                            const checked = relCodes.includes(x.code);
                            return (
                              <label key={x.code} className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-100 px-4 py-3 transition hover:border-orange-200">
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => {
                                    const next = checked ? relCodes.filter((c) => c !== x.code) : [...relCodes, x.code];
                                    set({ relatedCodes: next });
                                  }}
                                  className="h-4 w-4 shrink-0 accent-orange-500"
                                />
                                <FileText size={15} className="shrink-0" style={{ color: ORANGE }} />
                                <span className="text-sm font-bold text-slate-700">[{x.code}] {t(lang, x.titleZh, x.titleKo, x.titleEn || x.titleKo)}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                {!(allItems || []).some((x) => {
                  const q = relQuery.trim().toLowerCase();
                  return x.code !== draft.code && (!q || [x.code, x.titleKo, x.titleZh].join(" ").toLowerCase().includes(q));
                }) && <p className="text-sm text-slate-400">{t(lang, "没有找到匹配的文档。", "일치하는 문서가 없습니다.", "No matching documents.")}</p>}
              </div>
            </div>
          )}
        </div>

        {/* footer: sticky, with right/bottom safe spacing so the Netlify
            "Powered by" badge (fixed bottom-right) cannot cover the buttons */}
        <div className="shrink-0 border-t border-slate-100 px-6 pb-5 pt-3.5">
          {saveError && (
            <p className="mb-3 flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs font-bold text-red-600">
              <AlertCircle size={14} className="shrink-0" /> {saveError}
            </p>
          )}
          <div className="flex items-center justify-between gap-3 pr-28 sm:pr-36">
            <div className="flex items-center gap-3">
              {hasOverride && !isNew && (
                <button type="button" onClick={() => onReset(draft.code)} className="text-xs font-bold text-slate-400 underline underline-offset-4 transition hover:text-red-500">
                  {t(lang, "恢复为原始版本", "원본으로 되돌리기", "Revert to original")}
                </button>
              )}
              <span className="hidden text-[11px] text-slate-400 sm:inline">
                {draftRestored
                  ? t(lang, "已恢复草稿 · 本地保存", "임시본 복원됨 · 로컬 저장", "Draft restored · local save")
                  : t(lang, "草稿自动保存在本机 · 本地保存", "임시본 자동 저장 (이 기기) · 로컬 저장", "Draft autosaved on this device · local save")}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={requestClose} className="rounded-lg bg-slate-100 px-4 py-2.5 text-xs font-bold text-slate-600 transition hover:bg-slate-200">
                {t(lang, "取消", "취소", "Cancel")}
              </button>
              <button type="button" onClick={() => doSave("local")} disabled={saving} className="flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-black text-white transition hover:bg-slate-700 disabled:opacity-50">
                <Save size={14} /> {saving ? t(lang, "保存中…", "저장 중…", "Saving…") : t(lang, "本地保存", "로컬 저장", "Save Locally")}
              </button>
              <button type="button" onClick={() => doSave("shared")} disabled={saving} title={t(lang, "发布到共享空间，其他人打开网站也能看到（需编辑码）", "공유 공간에 게시 — 다른 사람도 볼 수 있음 (편집 코드 필요)", "Publish to shared space so others can see it (edit code required)")} className="flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-black text-white transition hover:opacity-90 disabled:opacity-50" style={{ background: ORANGE }}>
                <Globe2 size={14} /> {t(lang, "共享发布", "공유 게시", "Publish Shared")}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ---------------- SOP detail modal (PR Desk detail view) ---------------- */
/* A4 one-page print sheet: compact 3-column flow so an 18-step process
   plus exception summary fits a single landscape A4 page. Screen-hidden. */
function PrintSheet({ lang, item }) {
  const steps = item.steps || [];
  const main = steps.filter((x) => !x.exc);
  const exc = steps.filter((x) => x.exc);
  const L = (zh, ko, en) => t(lang, zh, ko, en);
  return (
    <div className="sop-print-sheet" style={{ display: "none" }}>
      <div style={{ borderBottom: "2px solid #232C3D", paddingBottom: 4, marginBottom: 6, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <div style={{ fontSize: 15, fontWeight: 900 }}>[{item.code}] {pick(lang, item, "title")}</div>
        <div style={{ fontSize: 8, color: "#64748B" }}>{pick(lang, item, "center")} · {L("修订", "개정", "Rev.")} {item.revised} · Miryang AutoOps Portal</div>
      </div>
      <div style={{ fontSize: 8.5, color: "#475569", marginBottom: 6 }}>{pick(lang, item, "desc")}</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "4px 14px" }}>
        {main.map((st, j) => (
          <div key={j} style={{ border: "1px solid #E2E8F0", borderLeft: `3px solid ${sysColor(stepSys(st, item))}`, borderRadius: 4, padding: "3px 6px", breakInside: "avoid" }}>
            <div style={{ fontSize: 9, fontWeight: 900 }}>
              <span style={{ color: "#F26522" }}>{String(j + 1).padStart(2, "0")}</span> {stepTitle(lang, st)}
              <span style={{ float: "right", fontSize: 7.5, color: sysColor(stepSys(st, item)), fontWeight: 800 }}>{stepSys(st, item)}</span>
            </div>
            <div style={{ fontSize: 7.8, lineHeight: 1.35, color: "#475569" }}>{stepDesc(lang, st)}</div>
            {stepNote(lang, st) && <div style={{ fontSize: 7.3, lineHeight: 1.3, color: "#B45309" }}>※ {stepNote(lang, st)}</div>}
          </div>
        ))}
      </div>
      {exc.length > 0 && (
        <div style={{ marginTop: 6, border: "1px dashed #FCA5A5", background: "#FEF2F2", borderRadius: 4, padding: "4px 8px" }}>
          <span style={{ fontSize: 8.5, fontWeight: 900, color: "#DC2626" }}>{L("异常分支", "예외 분기", "Exceptions")}：</span>
          <span style={{ fontSize: 7.8, color: "#7F1D1D" }}>
            {exc.map((st) => `${st.excFor ? L("步骤", "단계", "Step") + st.excFor + " " : ""}${stepTitle(lang, st)} — ${stepDesc(lang, st)}`).join(" ｜ ")}
          </span>
        </div>
      )}
      <div style={{ display: "flex", gap: 14, marginTop: 6, fontSize: 7.8, color: "#475569" }}>
        {item.qcTimeline && (
          <div style={{ flex: 1 }}>
            <b style={{ color: "#9A3412" }}>{L("质检时间轴（示例）", "품질검수 타임라인 (예시)", "QC Timeline (example)")}</b>
            {" "}{item.qcTimeline.map((r) => `${r.date} ${r.day} ${L(r.zh, r.ko, r.en || r.ko)}`).join(" → ")}
          </div>
        )}
        {(item.stateChainZh || item.stateChainKo) && (
          <div style={{ flex: 1 }}>
            <b>{L("库存状态", "재고 상태", "Stock States")}</b>
            {" "}{L(item.stateChainZh, item.stateChainKo, item.stateChainEn || item.stateChainKo)}
          </div>
        )}
      </div>
      {item.fieldNotes && item.fieldNotes.length > 0 && (
        <div style={{ marginTop: 4, fontSize: 7.8, color: "#475569" }}>
          <b>{L("现场学习笔记", "현장 학습 노트", "Field Notes")}：</b>
          {item.fieldNotes.map((n) => L(n.titleZh, n.titleKo, n.titleEn)).join(" · ")}
          <span style={{ color: "#94A3B8" }}>（{L("详情见网站", "상세는 웹사이트 참조", "see website for details")}）</span>
        </div>
      )}
      <div style={{ marginTop: 4, fontSize: 7.5, color: "#B45309" }}>⚠ {pick(lang, item, "caution")}</div>
    </div>
  );
}

function SopDetailModal({ lang, item, allItems, favs, onToggleFav, onEdit, isEdited, onClose, onOpenSimulator, onSwitchItem, notify }) {
  const [tab, setTab] = useState("steps");
  const [stepIdx, setStepIdx] = useState(0);
  const steps = item.steps || [];
  const cur = steps[stepIdx] || { ko: "", zh: "", dko: "", dzh: "" };
  const mainSteps = steps.map((s, i) => ({ s, i })).filter(({ s }) => !s.exc);
  const excSteps = steps.map((s, i) => ({ s, i })).filter(({ s }) => s.exc);
  const cat = categories.find((c) => c.key === item.category);
  const related = item.relatedCodes
    ? (allItems || []).filter((x) => item.relatedCodes.includes(x.code))
    : (allItems || []).filter((x) => x.category === item.category && x.code !== item.code);
  const isFav = (favs || []).includes(item.code);

  const tabs = [
    { key: "steps", ko: "작업 절차", zh: "操作流程", en: "Procedure" },
    { key: "caution", ko: "주의사항", zh: "注意事项", en: "Cautions" },
    { key: "history", ko: "수정 이력", zh: "修订记录", en: "History" },
    { key: "related", ko: "관련 문서", zh: "相关文档", en: "Related" },
  ];

  return (
    <>
      <style>{`@media print {
  @page { size: A4 landscape; margin: 8mm; }
  body * { visibility: hidden !important; }
  .sop-print-sheet, .sop-print-sheet * { visibility: visible !important; }
  .sop-print-sheet { display: block !important; position: absolute !important; left: 0 !important; top: 0 !important; width: 100% !important; }
}`}</style>
      <PrintSheet lang={lang} item={item} />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 md:p-6"
        onClick={onClose}
      >
        <motion.div
          id="sop-print-area"
          initial={{ opacity: 0, y: 16, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.2 }}
          className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* header */}
          <div className="border-b border-slate-100 px-6 pt-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-slate-400">
                  {t(lang, cat?.zh, cat?.ko, cat?.en)} · {t(lang, "修订", "개정", "Rev.")} {item.revised}
                  {isEdited ? ` · ${t(lang, "已在当前浏览器修改", "이 브라우저에서 수정됨", "Edited in this browser")}` : ""}
                </p>
                <h3 className="mt-1 text-2xl font-black text-slate-900">
                  [{item.code}] {t(lang, item.titleZh, item.titleKo, item.titleEn || item.titleKo)}
                </h3>
              </div>
              <div className="flex items-center gap-2 print:hidden">
                <button
                  onClick={() => onToggleFav(item.code)}
                  className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition ${isFav ? "border-orange-300 bg-orange-50 text-orange-600" : "border-slate-200 text-slate-600 hover:border-orange-200 hover:text-orange-600"}`}
                >
                  <Bookmark size={14} fill={isFav ? "currentColor" : "none"} /> {t(lang, "收藏", "즐겨찾기", "Bookmark")}
                </button>
                <button onClick={onEdit} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 transition hover:border-orange-200 hover:text-orange-600">
                  <Pencil size={14} /> {t(lang, "编辑", "편집", "Edit")}
                </button>
                <button onClick={() => window.print()} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 transition hover:border-orange-200 hover:text-orange-600">
                  <Printer size={14} /> {t(lang, "打印", "인쇄", "Print")}
                </button>
                <button onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-50">
                  <X size={16} />
                </button>
              </div>
            </div>
            <div className="mt-4 flex gap-5 print:hidden">
              {tabs.map((tb) => (
                <button
                  key={tb.key}
                  onClick={() => setTab(tb.key)}
                  className={`border-b-2 pb-2.5 text-sm font-bold transition ${tab === tb.key ? "border-slate-900 text-slate-900" : "border-transparent text-slate-400 hover:text-slate-600"}`}
                >
                  {t(lang, tb.zh, tb.ko, tb.en)}
                </button>
              ))}
            </div>
          </div>

          {/* body */}
          <div className="flex-1 overflow-y-auto px-6 py-6">
            {tab === "steps" && (
              <div className="grid gap-8 md:grid-cols-[1fr_320px]">
                {/* flowchart: main flow + exceptions in their own right column (PR Desk) */}
                <div className={excSteps.length ? "grid items-start gap-6 md:grid-cols-[1fr_220px]" : "flex flex-col items-center"}>
                  <div className="flex flex-col items-center">
                    <div className="rounded-full bg-[#232C3D] px-10 py-2.5 text-sm font-black text-white">
                      {t(lang, "开始", "시작", "Start")}
                    </div>
                    {mainSteps.map(({ s, i }, j) => (
                      <React.Fragment key={i}>
                        <FlowArrow />
                        <FlowStepNode lang={lang} s={s} i={i} num={String(j + 1).padStart(2, "0")} selected={i === stepIdx} item={item} onClick={() => setStepIdx(i)} />
                      </React.Fragment>
                    ))}
                  </div>
                  {excSteps.length > 0 && (
                    <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4">
                      <p className="text-center text-xs font-black text-amber-700">{t(lang, "例外情况", "예외", "Exceptions")}</p>
                      <p className="mt-1 text-center text-[11px] leading-4 text-amber-600/80">
                        {t(lang, "出问题时才走的分支，不占主流程编号。", "문제가 생겼을 때만 진행하는 분기로, 주 흐름 번호를 차지하지 않습니다.", "Branches taken only when something goes wrong — they don't take main-flow numbers.")}
                      </p>
                      <div className="mt-3 flex flex-col items-center">
                        {excSteps.map(({ s, i }, j) => (
                          <React.Fragment key={i}>
                            {j > 0 && <FlowArrow />}
                            <FlowStepNode lang={lang} s={s} i={i} num={t(lang, `例外 ${String(j + 1).padStart(2, "0")}${s.excFor ? ` · 关联步骤 ${String(s.excFor).padStart(2, "0")}` : ""}`, `예외 ${String(j + 1).padStart(2, "0")}${s.excFor ? ` · 연결 단계 ${String(s.excFor).padStart(2, "0")}` : ""}`, `Exception ${String(j + 1).padStart(2, "0")}`)} compact excColumn selected={i === stepIdx} item={item} onClick={() => setStepIdx(i)} />
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                {/* step description */}
                <div className="border-l border-slate-100 pl-6">
                  <p className="text-xs leading-5 text-slate-400">
                    {t(lang, "适用范围", "적용 범위", "Scope")} · {renderLinkedText(t(lang, item.scopeZh, item.scopeKo, item.scopeEn || item.scopeKo), lang, allItems, onSwitchItem)}
                  </p>
                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <p className="text-xs font-bold text-slate-400">{t(lang, "步骤说明", "단계 설명", "Step Description")}</p>
                    {biTitle(lang, cur.zh, cur.ko, cur.en).map((line, li) => (
                      <p key={li} className={li === 0 ? "mt-2 text-base font-black text-slate-900" : "text-sm font-bold text-slate-500"}>{line}</p>
                    ))}
                    <p className="mt-1 text-xs font-bold" style={{ color: sysColor(stepSys(cur, item)) }}>{stepSys(cur, item)}</p>
                    {lang === "both" ? (
                      <>
                        {cur.dzh && <p className="mt-3 text-sm leading-6 text-slate-600">{cur.dzh}</p>}
                        {cur.dko && <p className="mt-2 text-sm leading-6 text-slate-500">{cur.dko}</p>}
                      </>
                    ) : (
                      <p className="mt-3 text-sm leading-6 text-slate-600">{stepDesc(lang, cur)}</p>
                    )}
                    {stepNote(lang, cur) && (
                      <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs font-bold leading-5 text-amber-700">※ {stepNote(lang, cur)}</p>
                    )}
                    {cur.img && <img src={cur.img} alt="" className="mt-3 w-full rounded-xl border border-slate-100" />}
                    {cur.caution && (
                      <p className="mt-3 flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-2 text-xs font-bold text-red-600">
                        <AlertTriangle size={13} /> {t(lang, "注意步骤：操作前请再次确认。", "주의 단계입니다. 처리 전에 다시 확인하세요.", "Caution step — double-check before acting.")}
                      </p>
                    )}
                  </div>
                  {item.hasSimulator && (
                    <button
                      onClick={() => onOpenSimulator(item)}
                      className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-black text-white transition hover:opacity-90"
                      style={{ background: ORANGE }}
                    >
                      <Play size={16} />
                      {t(lang, "打开练习模拟器", "연습 시뮬레이터 열기", "Open Practice Simulator")}
                    </button>
                  )}
                </div>
              </div>
            )}

            {tab === "steps" && item.qcTimeline && (
              <div className="mx-auto mt-8 max-w-3xl">
                <p className="text-sm font-black text-slate-800">{t(lang, "质量检验时间轴（以 2026-12-21 首次生产为例）", "품질검수 타임라인 (2026-12-21 첫 생산 예시)", "QC Timeline (example: first production 2026-12-21)")}</p>
                <div className="mt-3 overflow-hidden rounded-xl border border-orange-100">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-orange-50 text-left text-xs font-black text-orange-700">
                        <th className="px-4 py-2.5">{t(lang, "日期", "일자", "Date")}</th>
                        <th className="px-4 py-2.5">{t(lang, "阶段", "단계", "Stage")}</th>
                        <th className="px-4 py-2.5">{t(lang, "中文", "중국어", "Chinese")}</th>
                        <th className="px-4 py-2.5">{t(lang, "韩语", "한국어", "Korean")}</th>
                        {lang === "en" && <th className="px-4 py-2.5">English</th>}
                      </tr>
                    </thead>
                    <tbody>
                      {item.qcTimeline.map((r, ri) => (
                        <tr key={ri} className="border-t border-orange-50">
                          <td className="px-4 py-2.5 font-bold text-slate-700">{r.date}</td>
                          <td className="px-4 py-2.5 font-black text-orange-600">{r.day}</td>
                          <td className="px-4 py-2.5 text-slate-600">{r.zh}</td>
                          <td className="px-4 py-2.5 text-slate-600">{r.ko}</td>
                          {lang === "en" && <td className="px-4 py-2.5 text-slate-600">{r.en || ""}</td>}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-2 text-xs leading-5 text-slate-400">
                  {t(lang, "以上为时间示例，不代表所有库存均在 D+3 自动解冻，实际放行以质量检验结果为准。", "위 일정은 예시이며, 모든 재고가 D+3에 자동 해제되는 것은 아님. 실제 출고 가능 시점은 품질검수 결과에 따름.", "Example only — stock is not auto-released on D+3; release follows QC results.")}
                </p>
                {(item.stateChainZh || item.stateChainKo) && (
                  <div className="mt-4 rounded-xl bg-slate-50 p-4">
                    <p className="text-xs font-black text-slate-500">{t(lang, "库存状态变化", "재고 상태 변화", "Inventory State Chain")}</p>
                    {(lang === "zh" || lang === "both") && item.stateChainZh && <p className="mt-1.5 text-sm font-bold leading-6 text-slate-700">{item.stateChainZh}</p>}
                    {(lang === "ko" || lang === "both") && item.stateChainKo && <p className="mt-1 text-sm font-bold leading-6 text-slate-500">{item.stateChainKo}</p>}
                    {lang === "en" && <p className="mt-1.5 text-sm font-bold leading-6 text-slate-700">{item.stateChainEn || item.stateChainKo}</p>}
                  </div>
                )}
              </div>
            )}

            {tab === "steps" && item.fieldNotes && item.fieldNotes.length > 0 && (
              <div className="mx-auto mt-8 max-w-3xl">
                <p className="text-sm font-black text-slate-800">{t(lang, "现场学习笔记（嘉兴）", "현장 학습 노트 (자싱)", "Field Learning Notes (Jiaxing)")}</p>
                <p className="mt-1 text-xs leading-5 text-slate-400">{t(lang, "现场确认中内容，可编辑；未确认规则不作为已验证规则。", "현장 확인 중 내용, 편집 가능. 미확인 규칙은 검증된 규칙이 아님.", "Being confirmed on site and editable; unconfirmed rules are not verified rules.")}</p>
                <div className="mt-3 grid gap-3 md:grid-cols-2">
                  {item.fieldNotes.map((n, ni) => (
                    <div key={ni} className="rounded-xl border border-slate-100 bg-slate-50/60 p-4">
                      <p className="text-sm font-black text-slate-800">{t(lang, n.titleZh, n.titleKo, n.titleEn)}</p>
                      <ul className="mt-2 space-y-1.5">
                        {n.lines.map((ln, li) => (
                          <li key={li} className="text-[13px] leading-5 text-slate-600">· {t(lang, ln.zh, ln.ko, ln.en)}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "caution" && (
              <div className="mx-auto max-w-2xl">
                <div className="rounded-xl bg-amber-50 p-5">
                  <p className="text-sm font-black text-amber-800">{t(lang, "请确认", "확인하세요", "Please Check")}</p>
                  <p className="mt-2 text-sm leading-7 text-amber-700">{t(lang, item.cautionZh, item.cautionKo, item.cautionEn || item.cautionKo)}</p>
                </div>
                <div className="mt-4 rounded-xl bg-slate-50 p-5">
                  <p className="text-sm font-black text-slate-800">{t(lang, "现场优先原则", "현장 우선 원칙", "Field-First Principle")}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {t(lang, "先确认实物，再处理系统。所有异常都要留下原因、处理步骤和结果确认。", "실물을 먼저 확인하고 시스템을 처리합니다. 모든 오류는 원인, 조치, 결과를 기록합니다.", "Check the physical goods first, then the system. Record cause, action and result for every error.")}
                  </p>
                </div>
              </div>
            )}

            {tab === "history" && (
              <div className="mx-auto max-w-2xl space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3">
                  <span className="text-sm font-bold text-slate-700">{t(lang, "修订", "개정", "Revision")}</span>
                  <span className="text-sm text-slate-400">{item.revised} · {t(lang, "管理员", "관리자", "Admin")}</span>
                </div>
                {isEdited && (
                  <div className="flex items-center justify-between rounded-xl border border-orange-200 bg-orange-50/60 px-4 py-3">
                    <span className="text-sm font-bold text-orange-700">{t(lang, "本地修改", "로컬 수정", "Local edit")}</span>
                    <span className="text-sm text-orange-500">{t(lang, "仅保存在当前浏览器", "이 브라우저에만 저장됨", "Saved in this browser only")}</span>
                  </div>
                )}
                <p className="text-sm text-slate-400">{t(lang, "暂无更多修订记录。", "추가 수정 이력이 없습니다.", "No further revisions.")}</p>
              </div>
            )}

            {tab === "related" && (
              <div className="mx-auto max-w-2xl space-y-2">
                {related.length === 0 && (
                  <p className="text-sm text-slate-400">{t(lang, "暂无相关文档。", "관련 문서가 없습니다.", "No related documents.")}</p>
                )}
                {related.map((r) => (
                  <button
                    key={r.code}
                    onClick={() => onSwitchItem(r)}
                    className="flex w-full items-center gap-3 rounded-xl border border-slate-100 px-4 py-3 text-left transition hover:border-orange-200 hover:bg-orange-50/40"
                  >
                    <FileText size={16} style={{ color: ORANGE }} />
                    <span className="flex-1 text-sm font-bold text-slate-700">[{r.code}] {t(lang, r.titleZh, r.titleKo, r.titleEn || r.titleKo)}</span>
                    <ChevronRight size={15} className="text-slate-300" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* footer */}
          <div className="flex items-center justify-between border-t border-slate-100 px-6 py-3.5 print:hidden">
            <span className="text-xs text-slate-400">{t(lang, "更多", "더보기", "More")}</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setStepIdx((v) => Math.max(0, v - 1))}
                disabled={stepIdx === 0}
                className="rounded-lg bg-slate-100 px-3.5 py-2 text-xs font-bold text-slate-600 transition enabled:hover:bg-slate-200 disabled:opacity-40"
              >
                {t(lang, "上一步", "이전 단계", "Prev")}
              </button>
              <span className="px-1 text-xs font-bold text-slate-500">{steps.length ? stepIdx + 1 : 0} / {steps.length}</span>
              <button
                onClick={() => setStepIdx((v) => Math.min(steps.length - 1, v + 1))}
                disabled={stepIdx === steps.length - 1}
                className="rounded-lg bg-slate-100 px-3.5 py-2 text-xs font-bold text-slate-600 transition enabled:hover:bg-slate-200 disabled:opacity-40"
              >
                {t(lang, "下一步", "다음 단계", "Next")}
              </button>
            </div>
            <button onClick={onClose} className="rounded-lg bg-slate-100 px-3.5 py-2 text-xs font-bold text-slate-600 transition hover:bg-slate-200">
              {t(lang, "返回列表", "목록으로", "Back to List")}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}

/* ---------------- WMS simulator: [WDL07] 출고완료 ---------------- */
function menuCodeOf(label) {
  const m = /\[([A-Z0-9-]+)\]/.exec(label || "");
  return m ? m[1] : null;
}
function menuHasCode(node, code) {
  if (!code) return false;
  if (menuCodeOf(node.label) === code) return true;
  return (node.children || []).some((c) => menuHasCode(c, code));
}

function WmsMenuTree({ nodes, depth = 0, targetCode, selectedCode, onSelect }) {
  const [open, setOpen] = useState(() => {
    const init = {};
    nodes.forEach((n) => {
      if (n.children) init[n.label] = !!n.open || menuHasCode(n, targetCode);
    });
    return init;
  });
  const [removedFav, setRemovedFav] = useState([]);
  const visible = nodes.filter((n) => !removedFav.includes(n.label));
  return (
    <ul className={depth === 0 ? "space-y-0.5" : "ml-3 space-y-0.5 border-l border-white/10 pl-2"}>
      {visible.map((n, i) => {
        const code = menuCodeOf(n.label);
        const isTarget = !!code && code === targetCode;
        const isSelected = !!code && code === selectedCode;
        if (n.children) {
          const isOpen = !!open[n.label];
          return (
            <li key={i}>
              <div
                onClick={() => setOpen((prev) => ({ ...prev, [n.label]: !prev[n.label] }))}
                className="flex cursor-pointer items-center gap-1 rounded px-2 py-1 text-[12px] font-bold leading-5 text-slate-200 transition hover:bg-white/10"
              >
                {isOpen ? <ChevronDown size={12} className="shrink-0 text-slate-400" /> : <ChevronRight size={12} className="shrink-0 text-slate-400" />}
                <span>{n.label}</span>
              </div>
              {isOpen && <WmsMenuTree nodes={n.children} depth={depth + 1} targetCode={targetCode} selectedCode={selectedCode} onSelect={onSelect} />}
            </li>
          );
        }
        return (
          <li key={i}>
            <div
              onClick={onSelect ? () => onSelect(code, n.label) : undefined}
              className={`flex items-center justify-between gap-1 rounded px-2 py-1 text-[12px] leading-5 ${isTarget || isSelected ? "font-black" : "text-slate-400"} ${onSelect ? "cursor-pointer transition hover:bg-white/10" : ""}`}
              style={isTarget || isSelected ? { color: ORANGE, background: "rgba(242,101,34,0.12)" } : {}}
            >
              <span>{n.label}</span>
              {n.fav && (
                <button
                  onClick={(e) => { e.stopPropagation(); setRemovedFav((prev) => [...prev, n.label]); }}
                  title="즐겨찾기에서 제거"
                  className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white/10 text-[11px] leading-none text-slate-400 transition hover:bg-white/20 hover:text-white"
                >
                  −
                </button>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/* ---------------- generic practice simulator v2 (2026-11-25) ---------------- */
/* Screen layouts observed read-only from WMS (round-2 learning pass, 조회 only);
   all data below is dummy practice data. 24 WMS screens use the shared WMS shell
   (GridSimulator); SAP/RPK/WCS/ASEA/ETC/ERR/OP items use StepPractice. */
// Simulator configs for 13 OUTBOUND WMS screens (structure only; dummy values generated elsewhere).
// Known gap: WDL98's 송/수신 정보 sub-tabs (작업지시서 / 배차지시서) are NOT modeled here.
const simCfgOutbound = {
  WDL00: {
    screen: "[WDL00] 출고오더 조회",
    menuPath: ["출고관리(물류)", "출고오더", "[WDL00] 출고오더 조회"],
    tabs: ["출고예정 헤더", "출고예정 아이템"],
    fieldGroups: [
      { group: "문서정보", fields: [
        { label: "물류센터", type: "static", def: "[WH01]삼양식품 밀양센터" },
        { label: "오더타입", type: "text", ph: "All" },
        { label: "문서상태", type: "radio", options: ["전체", "미작업", "WAVE생성", "부분할당", "할당완료", "부분피킹", "피킹완료", "검수완료", "출고완료"], def: "전체" },
        { label: "오더일자", type: "daterange", def: "month" },
        { label: "오더번호", type: "text" },
        { label: "목표출고일자", type: "date" },
        { label: "배차계획번호", type: "text" },
        { label: "배차요청일자", type: "date" },
        { label: "배차계획번호생성여부", type: "radio", options: ["전체", "Y", "N"], def: "전체" },
        { label: "D/N번호", type: "text" },
        { label: "WAVE번호", type: "text" },
        { label: "영업그룹코드", type: "text" },
        { label: "출고완료 숨김", type: "checkbox", def: true }
      ]},
      { group: "품목정보", fields: [{ label: "자재번호", type: "text" }, { label: "자재명", type: "text" }] },
      { group: "LOT정보", fields: [{ label: "배치코드", type: "text" }] },
      { group: "거래처정보", fields: [{ label: "납품처", type: "text" }, { label: "납품처명", type: "text" }] }
    ],
    extra: null,
    buttons: ["조회", "0출고완료", "저장(비고)"],
    primary: "저장(비고)", primaryZh: "保存（备注）",
    columns: ["번호", "거래선/차수", "비고", "배차요청일자", "배치코드", "목표출고일자", "DOCK번호", "차량번호", "주문유형", "WAVE번호", "오더일자", "납품처명", "오더번호", "출고상태", "기본수량"],
    detailColumns: ["번호", "오더번호", "오더순번", "자재번호", "자재명", "기본수량", "요청수량", "할당수량", "검수수량", "출고수량", "잔여수량", "배치코드"],
    detailButtons: ["0출고완료", "삭제"],
    totalRows: 533, detailRows: 1,
    qtyCheck: null, rowSelects: null, requires: null
  },
  WDL01: {
    screen: "[WDL01] 배차 계획",
    menuPath: ["출고관리(물류)", "배차", "[WDL01] 배차 계획"],
    tabs: ["리스트", "상세리스트"],
    fieldGroups: [
      { group: "문서정보", fields: [
        { label: "물류센터", type: "static", def: "[WH01]삼양식품 밀양센터" },
        { label: "오더타입", type: "text", ph: "All" },
        { label: "오더일자", type: "daterange", def: "day" },
        { label: "오더번호", type: "text" },
        { label: "오더카테고리", type: "text" },
        { label: "목표출고일자", type: "date" },
        { label: "배차요청일자", type: "date" },
        { label: "배차계획번호", type: "text" },
        { label: "D/N번호", type: "text" }
      ]},
      { group: "품목정보", fields: [{ label: "자재번호", type: "text" }, { label: "자재명", type: "text" }] },
      { group: "거래처정보", fields: [{ label: "납품처", type: "text" }, { label: "납품처명", type: "text" }] }
    ],
    extra: [{ kind: "dispatch", button: "반영", fields: [
      { label: "운송사", type: "text" },
      { label: "배차요청일자", type: "date" },
      { label: "차량유형", type: "select", options: ["[01]용차(5톤)", "[02]용차(8톤)", "[03]용차(11톤)", "[04]직영(5톤)", "[05]직영(8톤)", "[06]직영(11톤)", "[07]컨테이너(20FT)", "[08]컨테이너(40FT)", "[09]컨테이너(20FT Reefer)", "[10]컨테이너(40FT Reefer)", "[11]컨테이너(20FT Reefer(전원))", "[12]컨테이너(40FT Reefer(전원))", "[13]용차(2.5톤)", "[14]용차(1톤)", "[15]용차(15톤)", "[16]용차(25톤)", "[17]직영(15톤)", "[18]직영(2.5톤)", "[19]직영(1톤)", "[20]직영(25톤)", "[21]컨테이너(40FT Reefer)"], def: "[01]용차(5톤)" },
      { label: "DOCK번호", type: "select", options: ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "A", "B", "C", "D", "E", "S_SB", "SB"] },
      { label: "비고", type: "text" }
    ]}],
    buttons: ["조회", "일괄배차", "합배차", "번호해제"],
    primary: "일괄배차", primaryZh: "批量配车",
    columns: ["번호", "거래선/차수", "배치코드", "오더수량", "비고", "오더번호", "D/N번호", "납품처명", "배차계획번호", "운송사", "배차요청일자", "DOCK번호", "차량번호", "차량기사", "오더일자"],
    detailColumns: ["번호", "오더번호", "오더순번", "D/N번호", "자재번호", "자재명", "기본수량", "오더수량", "팔레트수량", "박스수", "CBM", "배치코드"],
    detailButtons: [],
    totalRows: 73, detailRows: 1,
    qtyCheck: null, rowSelects: null,
    requires: [
      { field: "차량유형", msgKo: "차량유형을 선택하세요", msgZh: "请先选择车辆类型" },
      { field: "DOCK번호", msgKo: "DOCK번호를 선택하세요", msgZh: "请先选择DOCK编号" }
    ]
  },
  WDL02: {
    screen: "[WDL02] 배차 등록",
    menuPath: ["출고관리(물류)", "배차", "[WDL02] 배차 등록"],
    tabs: ["출고예정 헤더", "아이템 리스트"],
    fieldGroups: [
      { group: "문서정보", fields: [
        { label: "물류센터", type: "static", def: "[WH01]삼양식품 밀양센터" },
        { label: "오더타입", type: "text", ph: "All" },
        { label: "오더일자", type: "date" },
        { label: "오더번호", type: "text" },
        { label: "배차요청일자", type: "date" },
        { label: "배차계획번호", type: "text" },
        { label: "운송사", type: "text" },
        { label: "D/N번호", type: "text" }
      ]},
      { group: "품목정보", fields: [{ label: "자재번호", type: "text" }, { label: "자재명", type: "text" }] },
      { group: "거래처정보", fields: [{ label: "납품처", type: "text" }, { label: "납품처명", type: "text" }] }
    ],
    extra: [
      { kind: "vehicle", button: "반영", fields: [{ label: "차량번호", type: "text" }, { label: "차량기사", type: "text" }, { label: "연락처", type: "text" }] },
      { kind: "checks", options: ["고객용", "인수용", "운임청구용"], def: true }
    ],
    buttons: ["조회", "저장", "초기화", "거래명세서(발송처용)", "거래명세서"],
    primary: "저장", primaryZh: "保存",
    columns: ["번호", "배차요청일자", "납품처명", "오더일자", "배차계획번호", "출고센터", "차량번호", "비고", "운송경로", "연락처", "차량기사", "물류센터", "문서상태명", "납품처"],
    detailColumns: ["번호", "물류센터", "오더일자", "배차요청일자", "납품처명", "오더번호", "차량번호", "차량기사", "연락처", "팔레트수량", "총중량"],
    detailButtons: [],
    totalRows: 14, detailRows: 2,
    qtyCheck: null, rowSelects: null,
    requires: [
      { field: "차량번호", msgKo: "차량번호를 입력하세요", msgZh: "请先输入车牌号" },
      { field: "차량기사", msgKo: "차량기사를 입력하세요", msgZh: "请先输入司机姓名" }
    ]
  },
  WDL04: {
    screen: "[WDL04] WAVE 생성",
    menuPath: ["출고관리(물류)", "웨이브", "[WDL04] WAVE 생성"],
    tabs: ["리스트"],
    fieldGroups: [
      { group: "문서정보", fields: [
        { label: "물류센터", type: "static", def: "[WH01]삼양식품 밀양센터" },
        { label: "오더타입", type: "text", ph: "All" },
        { label: "오더일자", type: "date" },
        { label: "오더번호", type: "text" },
        { label: "배차요청일자", type: "date" },
        { label: "배차계획번호", type: "text" },
        { label: "D/N번호", type: "text" },
        { label: "WAVE번호", type: "text" },
        { label: "WAVE생성여부", type: "radio", options: ["전체", "Y", "N"], def: "전체" }
      ]},
      { group: "품목정보", fields: [{ label: "자재번호", type: "text" }, { label: "자재명", type: "text" }] },
      { group: "거래처정보", fields: [{ label: "판매처", type: "text" }, { label: "납품처", type: "text" }, { label: "납품처명", type: "text" }] }
    ],
    extra: [{ kind: "dock", label: "DOCK번호", options: ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "A", "B", "C", "D", "E", "S_SB", "SB"], button: "반영" }],
    buttons: ["조회", "WAVE생성", "WAVE삭제"],
    primary: "WAVE생성", primaryZh: "生成WAVE",
    columns: ["번호", "DOCK번호", "거래선/차수", "D/N번호", "배치코드", "비고", "출고센터", "자재번호", "오더수량", "WAVE번호", "기본수량", "자재명", "차량번호", "오더일자", "배차요청일자"],
    detailColumns: [],
    detailButtons: [],
    totalRows: 108, detailRows: null,
    qtyCheck: null, rowSelects: null,
    requires: [{ field: "DOCK번호", msgKo: "DOCK번호를 선택하세요", msgZh: "请先选择DOCK编号" }]
  },
  WDL05: {
    screen: "[WDL05] 할당관리",
    menuPath: ["출고관리(물류)", "할당", "[WDL05] 할당관리"],
    tabs: ["리스트", "상세리스트"],
    fieldGroups: [
      { group: "문서정보", fields: [
        { label: "물류센터", type: "static", def: "[WH01]삼양식품 밀양센터" },
        { label: "오더타입", type: "text", ph: "All" },
        { label: "오더번호", type: "text" },
        { label: "배차요청일자", type: "date" },
        { label: "출고상태", type: "text", ph: "All" },
        { label: "배차계획번호", type: "text" },
        { label: "D/N번호", type: "text" },
        { label: "WAVE번호", type: "text" }
      ]},
      { group: "품목정보", fields: [{ label: "자재번호", type: "text" }, { label: "자재명", type: "text" }] },
      { group: "거래처정보", fields: [{ label: "판매처", type: "text" }, { label: "납품처", type: "text" }, { label: "납품처명", type: "text" }] }
    ],
    extra: [{ kind: "select", label: "타센터 포함여부", options: ["포함", "미포함"], def: "포함" }],
    buttons: ["조회", "할당", "할당취소"],
    primary: "할당", primaryZh: "分配",
    columns: ["번호", "DOCK번호", "거래선/차수", "배치코드", "오더수량", "출고센터", "상태", "차량번호", "WAVE번호", "납품처명", "배차계획번호", "2센터 할당수량", "1센터 할당수량", "물류센터", "화주"],
    detailColumns: ["번호", "출고대번호", "자재번호", "자재명", "WAVE번호", "오더순번", "상태명", "미할당수량", "할당수량", "오더단위", "오더수량", "오더번호"],
    detailButtons: ["부분할당", "부분할당취소", "저장", "반영"],
    totalRows: 22, detailRows: 2,
    qtyCheck: null,
    rowSelects: { "출고센터": ["[P1]1센터", "[P2]2센터"] },
    requires: [{ field: "출고센터", scope: "row", msgKo: "선택한 행의 출고센터를 지정하세요", msgZh: "请先为选中的行指定出库中心" }]
  },
  WDL09: {
    screen: "[WDL09] 출고내역조회",
    menuPath: ["출고관리(물류)", "출고이력", "[WDL09] 출고내역조회"],
    tabs: ["문서정보", "아이템 리스트"],
    fieldGroups: [
      { group: "문서정보", fields: [
        { label: "물류센터", type: "static", def: "[WH01]삼양식품 밀양센터" },
        { label: "출고센터", type: "center", options: ["전체", "[P1]1센터", "[P2]2센터"], def: "전체" },
        { label: "출고유형", type: "text", ph: "All" },
        { label: "배차요청일자", type: "date" },
        { label: "출고문서번호", type: "text" },
        { label: "출고일자", type: "date" },
        { label: "전기일자", type: "daterange", def: "startOnly" },
        { label: "오더번호", type: "text" },
        { label: "D/N번호", type: "text" },
        { label: "배차계획번호", type: "text" },
        { label: "WAVE번호", type: "text" }
      ]},
      { group: "품목정보", fields: [{ label: "자재번호", type: "text" }, { label: "자재명", type: "text" }, { label: "자재유형", type: "text" }] },
      { group: "LOT정보", fields: [{ label: "배치코드", type: "text" }] },
      { group: "거래처정보", fields: [{ label: "납품처", type: "text" }, { label: "납품처명", type: "text" }, { label: "판매처", type: "text" }, { label: "판매처명", type: "text" }] }
    ],
    extra: [{ kind: "checks", options: ["고객용", "인수용", "운임청구용"], def: true }],
    buttons: ["조회", "미리보기", "사진추가", "거래명세서(발송처용)", "거래명세서"],
    primary: "미리보기", primaryZh: "预览",
    columns: ["번호", "출고센터", "거래선/차수", "배차계획번호", "차량번호", "차량기사", "WAVE번호", "오더번호", "문서상태", "배차요청일자", "출고일자", "전기일자", "납품처명", "원오더수량", "출고수량"],
    detailColumns: ["번호", "배차계획번호", "차량번호", "WAVE번호", "출고문서번호", "오더번호", "자재번호", "자재명", "원오더수량", "할당수량", "피킹수량", "검수수량", "출고수량"],
    detailButtons: [],
    totalRows: 0, detailRows: 0,
    qtyCheck: null, rowSelects: null, requires: null
  },
  WDL16: {
    screen: "[WDL16] 피킹관리",
    menuPath: ["출고관리(물류)", "피킹", "[WDL16] 피킹관리"],
    tabs: ["리스트", "상세리스트"],
    fieldGroups: [
      { group: "문서정보", fields: [
        { label: "물류센터", type: "static", def: "[WH01]삼양식품 밀양센터" },
        { label: "From 로케이션", type: "text" },
        { label: "출고유형", type: "text", ph: "All" },
        { label: "문서상태", type: "radio", options: ["전체", "미작업", "부분피킹", "피킹완료"], def: "전체" },
        { label: "배차요청일자", type: "date" },
        { label: "출고문서번호", type: "text" },
        { label: "출고상태", type: "text", ph: "All" },
        { label: "작업지시번호", type: "text" },
        { label: "오더번호", type: "text" },
        { label: "D/N번호", type: "text" },
        { label: "배차계획번호", type: "text" },
        { label: "WAVE번호", type: "text" },
        { label: "출고완료여부", type: "checkbox", def: false }
      ]},
      { group: "품목정보", fields: [{ label: "자재번호", type: "text" }, { label: "자재명", type: "text" }, { label: "팔레트ID", type: "text" }] },
      { group: "LOT정보", fields: [{ label: "배치코드", type: "text" }] },
      { group: "거래처정보", fields: [{ label: "배송처코드", type: "text" }, { label: "배송처명", type: "text" }] }
    ],
    extra: null,
    buttons: ["조회", "피킹완료", "피킹취소", "피킹지시서", "수출출고피킹지시서"],
    primary: "피킹완료", primaryZh: "拣货完成",
    columns: ["번호", "물류센터", "WAVE번호", "작업문서번호", "배차요청일자", "출고유형", "출고상태", "출고지시수량", "완료수량", "검수수량", "배차계획번호", "거래선/차수", "납품처명", "차량번호", "DOCK번호"],
    detailColumns: ["번호", "From 로케이션", "To 로케이션", "WCS작업요청일자", "자재번호", "자재명", "출고지시수량", "출고상태", "팔레트ID", "완료수량", "검수수량", "배치코드"],
    detailButtons: ["예약전송", "부분피킹완료", "부분피킹취소", "WCS작업지시", "WCS지시취소", "반영"],
    totalRows: 21, detailRows: 16,
    qtyCheck: { order: "출고지시수량", check: "완료수량" },
    rowSelects: null, requires: null
  },
  WDL19: {
    screen: "[WDL19] 출고이력 상세조회",
    menuPath: ["출고관리(물류)", "출고이력", "[WDL19] 출고이력 상세조회"],
    tabs: ["문서정보"],
    fieldGroups: [
      { group: "문서정보", fields: [
        { label: "물류센터", type: "static", def: "[WH01]삼양식품 밀양센터" },
        { label: "출고센터", type: "center", options: ["전체", "[P1]1센터", "[P2]2센터"], def: "전체" },
        { label: "출고유형", type: "text", ph: "All" },
        { label: "배차요청일자", type: "date" },
        { label: "출고문서번호", type: "text" },
        { label: "출고일자", type: "date" },
        { label: "출고시간", type: "text", ph: "HH:MM" },
        { label: "전기일자", type: "daterange", def: "startOnly" },
        { label: "오더번호", type: "text" },
        { label: "D/N번호", type: "text" },
        { label: "배차계획번호", type: "text" },
        { label: "WAVE번호", type: "text" }
      ]},
      { group: "품목정보", fields: [{ label: "자재번호", type: "text" }, { label: "자재명", type: "text" }, { label: "자재유형", type: "text" }, { label: "제품유형", type: "text" }] },
      { group: "LOT정보", fields: [{ label: "배치코드", type: "text" }, { label: "제조일자", type: "date" }] },
      { group: "거래처정보", fields: [{ label: "납품처", type: "text" }, { label: "납품처명", type: "text" }, { label: "판매처", type: "text" }, { label: "판매처명", type: "text" }] }
    ],
    extra: null,
    buttons: ["조회"],
    primary: "상세 확인", primaryZh: "查看详情",
    columns: ["번호", "출고센터", "차량번호", "WAVE번호", "출고문서번호", "오더번호", "납품처명", "출고일자", "자재번호", "자재명", "원오더수량", "할당수량", "피킹수량", "검수수량", "출고수량"],
    detailColumns: [],
    detailButtons: [],
    totalRows: 0, detailRows: null,
    qtyCheck: null, rowSelects: null, requires: null
  },
  WDL26: {
    screen: "[WDL26] 자동창고 피킹관리",
    menuPath: ["출고관리(물류)", "피킹", "[WDL26] 자동창고 피킹관리"],
    tabs: ["리스트"],
    fieldGroups: [
      { group: "문서정보", fields: [
        { label: "물류센터", type: "static", def: "[WH01]삼양식품 밀양센터" },
        { label: "센터", type: "center", options: ["전체", "1센터", "2센터"], def: "전체" },
        { label: "영역", type: "text" },
        { label: "구역", type: "text" },
        { label: "From 로케이션", type: "text" },
        { label: "출고유형", type: "text", ph: "All" },
        { label: "배차요청일자", type: "date" },
        { label: "출고문서번호", type: "text" },
        { label: "작업지시번호", type: "text" },
        { label: "오더번호", type: "text" },
        { label: "D/N번호", type: "text" },
        { label: "WAVE번호", type: "text" },
        { label: "WCS 예약여부", type: "radio", options: ["전체", "예약전", "예약완료"], def: "전체" },
        { label: "WCS 전송여부", type: "radio", options: ["전체", "미전송", "전송완료"], def: "전체" }
      ]},
      { group: "품목정보", fields: [{ label: "자재번호", type: "text" }, { label: "자재명", type: "text" }, { label: "팔레트ID", type: "text" }] },
      { group: "거래처정보", fields: [{ label: "배송처코드", type: "text" }, { label: "배송처명", type: "text" }] }
    ],
    extra: [
      { kind: "dock", label: "DOCK번호", options: ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "A", "B", "C", "D", "E", "S_SB", "SB"], button: "반영" },
      { kind: "wcs", button: "반영", fields: [{ label: "WCS작업요청일자", type: "date" }, { label: "WCS작업요청시간", type: "text", ph: "HH:MM" }] }
    ],
    buttons: ["조회", "예약전송", "예약취소", "WCS작업지시", "WCS지시취소"],
    primary: "WCS작업지시", primaryZh: "下达WCS作业指示",
    columns: ["번호", "자재번호", "자재명", "출고지시수량", "From 로케이션", "To 로케이션", "출고대번호", "WCS 예약여부", "WCS작업요청일자", "WCS 전송여부", "WAVE번호", "DOCK번호", "팔레트ID", "센터", "작업문서번호"],
    detailColumns: [],
    detailButtons: [],
    totalRows: 233, detailRows: null,
    qtyCheck: null, rowSelects: null,
    requires: [{ field: "WCS작업요청일자", msgKo: "WCS작업요청일자를 입력하세요", msgZh: "请先输入WCS作业请求日期" }]
  },
  WDL66: {
    screen: "[WDL66] MES 생산지시 조회",
    menuPath: ["출고관리(물류)", "생산계획", "[WDL66] MES 생산지시 조회"],
    tabs: ["리스트"],
    fieldGroups: [
      { group: "문서정보", fields: [
        { label: "물류센터", type: "static", def: "[WH01]삼양식품 밀양센터" },
        { label: "지시일자", type: "date" },
        { label: "라인코드", type: "text" }
      ]},
      { group: "품목정보", fields: [{ label: "자재번호", type: "text" }, { label: "자재명", type: "text" }] }
    ],
    extra: null,
    buttons: ["조회"],
    primary: "상세 확인", primaryZh: "查看详情",
    columns: ["번호", "생산지시번호", "지시일자", "일련번호", "시리얼번호", "상태", "라인코드", "라인명", "품번", "품번명", "지시수량", "양품수량", "불량수량", "잔량"],
    detailColumns: [],
    detailButtons: [],
    totalRows: 175, detailRows: null,
    qtyCheck: null, rowSelects: null, requires: null
  },
  WDL67: {
    screen: "[WDL67] MES 작업지시 현황",
    menuPath: ["출고관리(물류)", "생산계획", "[WDL67] MES 작업지시 현황"],
    tabs: ["문서정보", "아이템 리스트"],
    fieldGroups: [
      { group: "문서정보", fields: [
        { label: "물류센터", type: "static", def: "[WH01]삼양식품 밀양센터" },
        { label: "작업일자", type: "daterange", def: "startOnly" },
        { label: "라인코드", type: "text" }
      ]},
      { group: "품목정보", fields: [{ label: "품번", type: "text" }] }
    ],
    extra: null,
    buttons: ["조회"],
    primary: "상세 확인", primaryZh: "查看详情",
    columns: ["번호", "작업지시번호", "작업일자", "우선순위", "상태", "라인코드", "라인명", "품번", "품번명", "단위", "지시수량", "양품수량", "불량수량"],
    detailColumns: ["번호", "작업지시번호", "생산지시번호", "지시일자", "시리얼번호", "일련번호", "품번", "품번명", "단위", "지시수량", "양품수량", "실적수량", "잔량"],
    detailButtons: [],
    totalRows: 101, detailRows: 13,
    qtyCheck: null, rowSelects: null, requires: null
  },
  WDL77: {
    screen: "[WDL77] 피킹검수",
    menuPath: ["출고관리(물류)", "피킹", "[WDL77] 피킹검수"],
    tabs: ["리스트", "상세리스트"],
    fieldGroups: [
      { group: "문서정보", fields: [
        { label: "물류센터", type: "static", def: "[WH01]삼양식품 밀양센터" },
        { label: "From 로케이션", type: "text" },
        { label: "출고유형", type: "text", ph: "All" },
        { label: "배차요청일자", type: "date" },
        { label: "출고문서번호", type: "text" },
        { label: "출고상태", type: "text", ph: "All" },
        { label: "작업지시번호", type: "text" },
        { label: "오더번호", type: "text" },
        { label: "D/N번호", type: "text" },
        { label: "배차계획번호", type: "text" },
        { label: "WAVE번호", type: "text" },
        { label: "WAVE유형", type: "radio", options: ["오더별", "총량"], def: "오더별" }
      ]},
      { group: "품목정보", fields: [{ label: "자재번호", type: "text" }, { label: "자재명", type: "text" }] },
      { group: "LOT정보", fields: [{ label: "배치코드", type: "text" }] },
      { group: "거래처정보", fields: [{ label: "배송처코드", type: "text" }, { label: "배송처명", type: "text" }] }
    ],
    extra: null,
    buttons: ["조회", "피킹지시서"],
    primary: "저장", primaryZh: "保存",
    columns: ["번호", "검수수량", "거래선/차수", "DOCK번호", "물류센터", "WAVE번호", "작업문서번호", "배차계획번호", "차량번호", "배차요청일자", "출고유형", "출고상태", "납품처명", "출고지시수량", "완료수량"],
    detailColumns: ["번호", "제조일자", "유통기한", "From 로케이션", "To 로케이션", "할당수량", "완료수량", "검수수량", "배차계획번호", "차량번호", "자재번호", "자재명", "검수자"],
    detailButtons: ["저장", "초기화"],
    totalRows: 16, detailRows: 13,
    qtyCheck: { order: "완료수량", check: "검수수량" },
    rowSelects: null, requires: null
  },
  WDL98: {
    screen: "[WDL98] 배차등록(수출)",
    menuPath: ["출고관리(물류)", "배차", "[WDL98] 배차등록(수출)"],
    tabs: ["수출 배차등록"],
    fieldGroups: [
      { group: "문서정보", fields: [
        { label: "물류센터", type: "static", def: "[WH01]삼양식품 밀양센터" },
        { label: "오더타입", type: "text", ph: "수출 출고" },
        { label: "문서상태", type: "radio", options: ["전체", "배차확정"], def: "배차확정" },
        { label: "오더일자", type: "date" },
        { label: "오더번호", type: "text" },
        { label: "배차요청일자", type: "date" },
        { label: "운송사", type: "text" },
        { label: "영업그룹코드", type: "text" }
      ]},
      { group: "거래처정보", fields: [{ label: "납품처", type: "text" }, { label: "납품처명", type: "text" }] }
    ],
    extra: [{ kind: "checks", options: ["고객용", "인수용", "운임청구용"], def: true }],
    buttons: ["조회", "저장", "거래명세서(발송처용)", "거래명세서"],
    primary: "저장", primaryZh: "保存",
    columns: ["번호", "컨테이너 규격", "비고", "오더수량", "도크번호", "배치코드", "거래선/차수", "오더번호", "출고센터", "주문등록일자", "목표출고일자", "출하가능일자", "배차번호", "납품처명", "중량(KG)"],
    detailColumns: [],
    detailButtons: [],
    totalRows: null, detailRows: null,
    qtyCheck: null, rowSelects: null, requires: null
  }
};

const simCfgInbound = {
  AS01: {
    screen: "[AS01] 입고예정 생성(완제품)",
    menuPath: ["입고관리(물류)", "입고예정", "[AS01] 입고예정 생성(완제품)"],
    tabs: ["문서정보", "아이템 리스트", "Dock 스케줄"],
    // Dock 스케줄 tab was NOT expanded in the report — shell shows it as a placeholder tab.
    // Per-row 입고센터 dropdown ([P1]1센터/[P2]2센터) also exists in the main grid; the search-level choice above is the optional one (default blank).
    fieldGroups: [
      { group: "문서정보", fields: [
        { label: "물류센터", type: "static", def: "[WH01]삼양식품 밀양센터" },
        { label: "입고센터", type: "center", options: ["", "[P1]1센터", "[P2]2센터"], def: "" },
        { label: "입고유형", type: "text", ph: "All" },
        { label: "문서상태", type: "radio", options: ["전체", "미작업", "분할입고", "입고완료"], def: "전체" },
        { label: "오더일자", type: "daterange", def: "month" },
        { label: "오더번호", type: "text" },
        { label: "입고예정일자", type: "date" }
      ]},
      { group: "품목정보", fields: [{ label: "자재번호", type: "text" }, { label: "자재명", type: "text" }] },
      { group: "LOT정보", fields: [{ label: "플랜트", type: "text" }, { label: "저장위치", type: "text" }] },
      { group: "거래처정보", fields: [{ label: "공급사코드", type: "text" }, { label: "공급사명", type: "text" }] }
    ],
    extra: [
      { kind: "inputs", button: "반영", fields: [{ label: "입고예정일자", type: "date" }, { label: "제조일자", type: "date" }, { label: "유통기한", type: "date" }, { label: "차량번호", type: "text" }, { label: "차량기사", type: "text" }, { label: "기사연락처", type: "text" }] }
    ],
    buttons: ["조회", "저장", "잔여 오더수량 생성", "입고예정리스트 출력"],
    primary: "저장", primaryZh: "保存",
    columns: ["번호", "물류센터", "입고유형", "문서상태명", "오더번호", "오더일자", "입고센터", "공급사명", "오더수량", "입고예정수량", "잔량"],
    detailColumns: ["번호", "차량기사", "차량번호", "입고예정일자", "자재번호", "자재명", "팔레트바코드", "오더번호", "오더수량", "입고예정수량", "기입고수량", "제조일자"],
    detailButtons: ["팔레트라벨 생성", "팔레트라벨 출력", "A4출력", "반영"],
    totalRows: 55, detailRows: 18,
    qtyCheck: null, rowSelects: null, requires: null
  },
  AS02: {
    screen: "[AS02] 입고예정 삭제",
    menuPath: ["입고관리(물류)", "입고예정", "[AS02] 입고예정 삭제"],
    tabs: ["문서정보", "아이템 리스트"],
    // Ambiguity: report gives no default for 오더일자 here; assumed 당월 daterange like AS01.
    fieldGroups: [
      { group: "문서정보", fields: [
        { label: "물류센터", type: "static", def: "[WH01]삼양식품 밀양센터" },
        { label: "입고유형", type: "text", ph: "All" },
        { label: "입고상태", type: "select", options: ["All", "[00]미작업", "[10]분할입고", "[20]입고완료"], def: "All" },
        { label: "오더일자", type: "daterange", def: "month" },
        { label: "오더번호", type: "text" },
        { label: "입고예정일자", type: "daterange", def: "startOnly" },
        { label: "입고예정번호", type: "text" }
      ]},
      { group: "품목정보", fields: [{ label: "자재번호", type: "text" }, { label: "자재명", type: "text" }] },
      { group: "거래처정보", fields: [{ label: "공급사코드", type: "text" }, { label: "공급사명", type: "text" }] }
    ],
    extra: null,
    buttons: ["조회", "삭제", "입고예정리스트 출력"],
    primary: "삭제", primaryZh: "删除",
    columns: ["번호", "물류센터", "입고예정번호", "오더번호", "오더일자", "입고예정일자", "입고유형", "입고상태", "공급사코드", "공급사명", "생성일자"],
    detailColumns: ["번호", "입고예정번호", "오더번호", "자재번호", "자재명", "오더수량", "입고예정수량", "검수수량", "입고수량", "제조일자", "팔레트바코드", "차량번호"],
    detailButtons: ["삭제", "팔레트라벨 출력", "팔레트라벨(6분할) 출력"],
    totalRows: 57, detailRows: 1,
    qtyCheck: null, rowSelects: null, requires: null
  },
  AS03: {
    screen: "[AS03] 입고검수 입력",
    menuPath: ["입고관리(물류)", "입고검수", "[AS03] 입고검수 입력"],
    tabs: ["문서정보", "아이템 리스트"],
    // Ambiguity: report gives no default for 오더일자 here; assumed 당월 daterange like AS01.
    fieldGroups: [
      { group: "문서정보", fields: [
        { label: "물류센터", type: "static", def: "[WH01]삼양식품 밀양센터" },
        { label: "입고센터", type: "center", options: ["전체", "[P1]1센터", "[P2]2센터"], def: "전체" },
        { label: "입고유형", type: "text", ph: "All" },
        { label: "검수상태", type: "radio", options: ["전체", "미검수", "검수중", "검수완료"], def: "전체" },
        { label: "오더일자", type: "daterange", def: "month" },
        { label: "오더번호", type: "text" },
        { label: "입고예정일자", type: "daterange", def: "startOnly" },
        { label: "입고예정번호", type: "text" }
      ]},
      { group: "품목정보", fields: [{ label: "자재번호", type: "text" }, { label: "자재명", type: "text" }, { label: "자재유형", type: "text" }] },
      { group: "거래처정보", fields: [{ label: "공급사코드", type: "text" }, { label: "공급사명", type: "text" }] }
    ],
    extra: null,
    buttons: ["조회", "검수"],
    primary: "검수", primaryZh: "检收",
    columns: ["번호", "입고센터", "입고예정번호", "오더번호", "물류센터", "오더일자", "입고예정일자", "검수상태", "입고일자", "입고유형", "공급사코드", "공급사명"],
    detailColumns: ["번호", "입고예정번호", "오더번호", "자재번호", "자재명", "검수상태", "오더수량", "입고예정수량", "검수수량", "제조일자", "팔레트바코드", "차량번호"],
    detailButtons: [],
    totalRows: 57, detailRows: 1,
    qtyCheck: { order: "입고예정수량", check: "검수수량" }, rowSelects: null, requires: null
  },
  AS11: {
    screen: "[AS11] 입고예정 생성(부자재)",
    menuPath: ["입고관리(물류)", "입고예정", "[AS11] 입고예정 생성(부자재)"],
    tabs: ["문서정보", "아이템 리스트", "Dock 스케줄"],
    // Dock 스케줄 tab was NOT expanded in the report — shell shows it as a placeholder tab.
    // Per-row 입고센터 dropdown ([P1]1센터/[P2]2센터) also exists in the main grid; the search-level choice above is the optional one (default blank).
    // Detail grid differs from AS01: no 유통기한 column, 배치코드 appears later in the column order.
    fieldGroups: [
      { group: "문서정보", fields: [
        { label: "물류센터", type: "static", def: "[WH01]삼양식품 밀양센터" },
        { label: "입고센터", type: "center", options: ["", "[P1]1센터", "[P2]2센터"], def: "" },
        { label: "입고유형", type: "text", ph: "All" },
        { label: "문서상태", type: "radio", options: ["전체", "미작업", "분할입고", "입고완료"], def: "전체" },
        { label: "오더일자", type: "daterange", def: "month" },
        { label: "오더번호", type: "text" },
        { label: "입고예정일자", type: "date" }
      ]},
      { group: "품목정보", fields: [{ label: "자재번호", type: "text" }, { label: "자재명", type: "text" }] },
      { group: "LOT정보", fields: [{ label: "플랜트", type: "text" }, { label: "저장위치", type: "text" }] },
      { group: "거래처정보", fields: [{ label: "공급사코드", type: "text" }, { label: "공급사명", type: "text" }] }
    ],
    extra: [
      { kind: "inputs", button: "반영", fields: [{ label: "입고예정일자", type: "date" }, { label: "제조일자", type: "date" }, { label: "유통기한", type: "date" }, { label: "차량번호", type: "text" }, { label: "차량기사", type: "text" }, { label: "기사연락처", type: "text" }] }
    ],
    buttons: ["조회", "저장", "잔여 오더수량 생성", "입고예정리스트 출력"],
    primary: "저장", primaryZh: "保存",
    columns: ["번호", "물류센터", "입고유형", "문서상태명", "오더번호", "오더일자", "입고센터", "공급사명", "오더수량", "입고예정수량", "잔량"],
    detailColumns: ["번호", "차량번호", "차량기사", "기사연락처", "자재번호", "자재명", "제조일자", "팔레트바코드", "오더번호", "오더수량", "입고예정수량", "기입고수량"],
    detailButtons: ["팔레트라벨 생성", "팔레트라벨 출력", "A4출력", "반영"],
    totalRows: 165, detailRows: 1,
    qtyCheck: null, rowSelects: null, requires: null
  },
  GR01: {
    screen: "[GR01] 입고 확정",
    menuPath: ["입고관리(물류)", "입고확정", "[GR01] 입고 확정"],
    tabs: ["문서정보", "아이템 리스트"],
    // Ambiguity: report gives no default for 오더일자 here; assumed 당월 daterange like AS01.
    fieldGroups: [
      { group: "문서정보", fields: [
        { label: "물류센터", type: "static", def: "[WH01]삼양식품 밀양센터" },
        { label: "입고센터", type: "center", options: ["전체", "[P1]1센터", "[P2]2센터"], def: "전체" },
        { label: "입고유형", type: "text", ph: "All" },
        { label: "검수상태", type: "radio", options: ["전체", "미검수", "검수중", "검수완료"], def: "전체" },
        { label: "오더일자", type: "daterange", def: "month" },
        { label: "오더번호", type: "text" },
        { label: "입고예정일자", type: "daterange", def: "startOnly" },
        { label: "입고예정번호", type: "text" }
      ]},
      { group: "품목정보", fields: [{ label: "자재번호", type: "text" }, { label: "자재명", type: "text" }, { label: "자재유형", type: "text" }] },
      { group: "거래처정보", fields: [{ label: "공급사코드", type: "text" }, { label: "공급사명", type: "text" }] }
    ],
    extra: null,
    buttons: ["조회", "입고확정"],
    primary: "입고확정", primaryZh: "入库确认",
    columns: ["번호", "입고센터", "입고문서번호", "오더번호", "물류센터", "오더일자", "입고예정일자", "검수상태", "전기일자", "입고일자", "입고유형", "공급사코드", "공급사명"],
    detailColumns: ["번호", "입고문서번호", "입고예정번호", "오더번호", "자재번호", "자재명", "검수상태", "오더수량", "입고예정수량", "검수수량", "입고수량", "제조일자"],
    detailButtons: [],
    totalRows: 57, detailRows: 1,
    qtyCheck: { order: "검수수량", check: "입고수량" }, rowSelects: null, requires: null
  },
  GR09: {
    screen: "[GR09] 입고이력 조회",
    menuPath: ["입고관리(물류)", "입고이력", "[GR09] 입고이력 조회"],
    tabs: ["문서정보", "아이템 리스트"],
    // Row counts unknown in the report (browser lost control after 조회) — totalRows/detailRows null.
    // Ambiguity: report gives no default for 오더일자 here; assumed 당월 daterange like AS01.
    fieldGroups: [
      { group: "문서정보", fields: [
        { label: "물류센터", type: "static", def: "[WH01]삼양식품 밀양센터" },
        { label: "입고센터", type: "center", options: ["전체", "[P1]1센터", "[P2]2센터"], def: "전체" },
        { label: "입고유형", type: "text", ph: "All" },
        { label: "오더일자", type: "daterange", def: "month" },
        { label: "오더번호", type: "text" },
        { label: "전기일자", type: "daterange", def: "startOnly" },
        { label: "입고일자", type: "daterange", def: "startOnly" },
        { label: "입고문서번호", type: "text" }
      ]},
      { group: "품목정보", fields: [{ label: "자재번호", type: "text" }, { label: "자재명", type: "text" }] },
      { group: "LOT정보", fields: [{ label: "일부인", type: "text" }] },
      { group: "거래처정보", fields: [{ label: "공급사코드", type: "text" }, { label: "공급사명", type: "text" }] }
    ],
    extra: null,
    buttons: ["조회", "입고리스트"],
    primary: "입고리스트", primaryZh: "入库列表",
    columns: ["번호", "입고센터", "입고문서번호", "오더번호", "물류센터", "전기일자", "입고일자", "입고유형", "공급사코드", "공급사명", "생성일자"],
    detailColumns: ["번호", "차량번호", "입고문서번호", "오더번호", "자재번호", "자재명", "오더수량", "입고예정수량", "검수수량", "입고수량", "제조일자", "입고일자"],
    detailButtons: [],
    totalRows: null, detailRows: null,
    qtyCheck: null, rowSelects: null, requires: null
  },
  GR12: {
    screen: "[GR12] WCS생산입고실적 조정",
    menuPath: ["입고관리(물류)", "입고이력", "[GR12] WCS생산입고실적 조정"],
    tabs: ["리스트"],
    fieldGroups: [
      { group: "문서정보", fields: [
        { label: "물류센터", type: "static", def: "[WH01]삼양식품 밀양센터" },
        { label: "입고센터", type: "center", options: ["전체", "[P1]1센터", "[P2]2센터"], def: "전체" },
        { label: "입고일자", type: "daterange", def: "10days" }
      ]},
      { group: "품목정보", fields: [{ label: "자재번호", type: "text" }, { label: "자재명", type: "text" }, { label: "팔레트ID", type: "text" }] },
      { group: "거래처정보", fields: [{ label: "공급사코드", type: "text" }, { label: "공급처명", type: "text" }] }
    ],
    extra: null,
    buttons: ["조회", "변경 완료"],
    primary: "변경 완료", primaryZh: "变更完成",
    columns: ["번호", "입고센터", "오더번호", "배치코드", "입고일자", "입고유형", "공급사코드", "공급사명", "자재번호", "자재명", "오더수량", "입고예정수량", "입고수량", "재고조정수량(+)", "재고조정수량(-)"],
    detailColumns: [],
    detailButtons: [],
    totalRows: 18833, detailRows: null,
    qtyCheck: null, rowSelects: null, requires: null
  },
  SD01: {
    screen: "[SD01] 재고 현황",
    menuPath: ["재고관리", "재고조회", "[SD01] 재고 현황"],
    tabs: ["제품별"],
    // The other 9 구분자 tabs (영역별/로케이션별/단순로케이션별/제품LOT별/재고키별/제조일자별/배치코드별/워크오더별/제조일자별(물류)) were NOT expanded in the report — only 제품별 was observed.
    // Ambiguity: LOT정보 date fields (제조일자/유통기한/입고일자) have no recorded default; typed as date with no def.
    fieldGroups: [
      { group: "위치정보", fields: [
        { label: "물류센터", type: "static", def: "[WH01]삼양식품 밀양센터" },
        { label: "영역", type: "text" },
        { label: "구역", type: "text" },
        { label: "로케이션", type: "text" },
        { label: "센터", type: "center", options: ["", "[P1]1센터", "[P2]2센터"], def: "" }
      ]},
      { group: "품목정보", fields: [{ label: "팔레트ID", type: "text" }, { label: "자재번호", type: "text" }, { label: "자재명", type: "text" }, { label: "자재유형", type: "text" }, { label: "내수/수출유형", type: "text" }, { label: "보관조건", type: "text" }, { label: "자재그룹명", type: "text" }, { label: "제품유형내역", type: "text" }] },
      { group: "LOT정보", fields: [{ label: "배치코드", type: "text" }, { label: "저장위치", type: "text" }, { label: "제조일자", type: "date" }, { label: "유통기한", type: "date" }, { label: "입고일자", type: "date" }, { label: "WCS 스태커 번호", type: "text" }] },
      { group: "거래처정보", fields: [{ label: "공급사코드", type: "text" }] }
    ],
    extra: null,
    buttons: ["조회"],
    primary: "상세 확인", primaryZh: "查看详情",
    columns: ["번호", "센터", "물류센터", "자재번호", "자재명", "가용수량", "재고수량", "자재유형명", "단위", "할당수량", "마지막 입고일자", "마지막 출고일자", "보류수량", "품질수량"],
    detailColumns: [],
    detailButtons: [],
    totalRows: 1205, detailRows: null,
    qtyCheck: null, rowSelects: null, requires: null
  },
  SD55: {
    screen: "[SD55] 재고 조회(ALL)",
    menuPath: ["재고관리", "재고조회", "[SD55] 재고 조회(ALL)"],
    tabs: ["제품별"],
    // The other 4 tabs (제조일자별/배치코드별/채화재고별/제품LOT별) were NOT expanded in the report — only 제품별 was observed.
    fieldGroups: [
      { group: "문서정보", fields: [
        { label: "물류센터", type: "select", options: ["All"], def: "All" },
        { label: "재고상태", type: "select", options: ["All", "[00]정상", "[10]보류", "[20]품질"], def: "All" }
      ]},
      { group: "품목정보", fields: [{ label: "자재번호", type: "text" }, { label: "자재명", type: "text" }] }
    ],
    extra: [{ kind: "note", text: "*모든 센터 선택 후 조회 시 데이터양으로 인해 로딩 속도가 느릴 수 있습니다." }],
    buttons: ["조회"],
    primary: "상세 확인", primaryZh: "查看详情",
    columns: ["번호", "물류센터", "센터", "자재번호", "자재명", "자재유형명", "재고상태", "단위", "재고수량", "가용수량", "할당수량", "마지막 입고일자", "마지막 출고일자"],
    detailColumns: [],
    detailButtons: [],
    totalRows: 1310, detailRows: null,
    qtyCheck: null, rowSelects: { "센터": ["[P1]1센터", "[P2]2센터"] }, requires: null
  },
  OM01: {
    screen: "[OM01] 입고오더 생성",
    menuPath: ["입고관리(물류)", "입고오더", "[OM01] 입고오더 생성"],
    tabs: ["문서정보", "아이템 리스트"],
    // Row counts unknown in the report (browser lost control after 조회) — totalRows/detailRows null.
    // Ambiguity: 입고유형 is a dropdown whose only recorded option is its default "(물) 기타입고[WMS완]"; full option list not in the report.
    // Note: the report records a 삭제 button both in the 아이템 리스트 area and in the table footer — detailButtons collapses the duplication to ["추가", "삭제"].
    fieldGroups: [
      { group: "문서정보", fields: [
        { label: "물류센터", type: "static", def: "[WH01]삼양식품 밀양센터" },
        { label: "입고유형", type: "select", options: ["(물) 기타입고[WMS완]"], def: "(물) 기타입고[WMS완]" },
        { label: "입고상태", type: "radio", options: ["전체", "입고", "미입고"], def: "전체" },
        { label: "오더일자", type: "daterange", def: "startOnly" },
        { label: "오더번호", type: "text" }
      ]},
      { group: "품목정보", fields: [{ label: "자재번호", type: "text" }, { label: "자재명", type: "text" }] },
      { group: "거래처정보", fields: [{ label: "공급사코드", type: "text" }, { label: "공급사명", type: "text" }] }
    ],
    extra: null,
    buttons: ["조회", "생성", "삭제"],
    primary: "생성", primaryZh: "生成",
    columns: ["번호", "물류센터", "입고유형", "오더번호", "오더일자", "공급사코드", "공급사명", "ASN생성여부", "생성일자", "생성자ID"],
    detailColumns: ["번호", "오더번호", "화주", "자재번호", "자재명", "오더수량", "오더단위", "플랜트", "저장위치", "배치코드", "팔레트ID", "제조일자"],
    detailButtons: ["추가", "삭제"],
    totalRows: null, detailRows: null,
    qtyCheck: null, rowSelects: null, requires: null
  },
  OM03: {
    screen: "[OM03] 출고오더등록(WMS)",
    menuPath: ["출고관리(물류)", "출고오더", "[OM03] 출고오더등록(WMS)"],
    tabs: ["문서정보", "아이템 리스트"],
    // Ambiguity: 출고유형 is a dropdown whose only recorded option is its default "[205](물) 기타출고[완]"; full option list not in the report.
    fieldGroups: [
      { group: "문서정보", fields: [
        { label: "물류센터", type: "static", def: "[WH01]삼양식품 밀양센터" },
        { label: "출고유형", type: "select", options: ["[205](물) 기타출고[완]"], def: "[205](물) 기타출고[완]" },
        { label: "오더일자", type: "daterange", def: "startOnly" },
        { label: "오더번호", type: "text" }
      ]},
      { group: "품목정보", fields: [{ label: "자재번호", type: "text" }, { label: "자재명", type: "text" }] },
      { group: "거래처정보", fields: [{ label: "납품처", type: "text" }, { label: "납품처명", type: "text" }] }
    ],
    extra: null,
    buttons: ["조회", "생성", "삭제"],
    primary: "생성", primaryZh: "生成",
    columns: ["번호", "물류센터", "출고유형", "오더번호", "오더일자", "납품처", "납품처명", "배치코드", "거래선/차수", "플랜트", "저장위치", "생성일자"],
    detailColumns: ["번호", "오더번호", "화주", "자재번호", "자재명", "오더수량", "오더단위", "생성일자", "생성자ID"],
    detailButtons: ["추가", "삭제"],
    totalRows: 0, detailRows: 0,
    qtyCheck: null, rowSelects: null, requires: null
  }
};

const simConfigs = { ...simCfgOutbound, ...simCfgInbound };

/* ---------------- simulator v2 shell (2026-11-25) ---------------- */
/* Shared WMS-style shell: scrollable real menu tree, guide-driven navigation,
   grouped search fields, main + detail grids, footer. All data is dummy. */

function simPad2(n) { return String(n).padStart(2, "0"); }
function simToday() { const d = new Date(); return d.getFullYear() + "." + simPad2(d.getMonth() + 1) + "." + simPad2(d.getDate()); }
function simMonthStart() { const d = new Date(); return d.getFullYear() + "." + simPad2(d.getMonth() + 1) + ".01"; }
function simDaysAgo(n) { const d = new Date(Date.now() - n * 86400000); return d.getFullYear() + "." + simPad2(d.getMonth() + 1) + "." + simPad2(d.getDate()); }

function simFieldInit(f) {
  if (f.type === "static") return f.def || "";
  if (f.type === "checkbox") return !!f.def;
  if (f.type === "radio" || f.type === "select" || f.type === "center") return f.def != null ? f.def : (f.options && f.options.length ? f.options[0] : "");
  if (f.type === "date") return simToday();
  if (f.type === "daterange") {
    if (f.def === "month") return [simMonthStart(), simToday()];
    if (f.def === "day") return [simToday(), simToday()];
    if (f.def === "10days") return [simDaysAgo(10), simToday()];
    if (f.def === "startOnly") return [simToday(), ""];
    return [simToday(), simToday()];
  }
  return "";
}
function simInitVals(cfg) {
  const vals = {};
  (cfg.fieldGroups || []).forEach((g) => (g.fields || []).forEach((f) => { vals[f.label] = simFieldInit(f); }));
  (cfg.extra || []).forEach((ex) => (ex.fields || []).forEach((f) => { if (!(f.label in vals)) vals[f.label] = simFieldInit(f); }));
  return vals;
}

/* Dummy cell values — clearly fake practice data (연습/테스트). */
const SIM_QTY = [2030, 1660, 2100, 5400, 3320, 1450];
function simDummyValue(col, i) {
  if (col === "번호") return String(i + 1);
  if (col === "물류센터" || col === "물류센터명") return "[WH01]";
  if (col === "센터" || col === "입고센터" || col === "출고센터") return i % 2 === 0 ? "[P1]1센터" : "[P2]2센터";
  if (col.includes("수량")) return SIM_QTY[i % 6].toLocaleString("ko-KR");
  if (col === "CBM" || col.includes("CBM")) return "12.50";
  if (col.includes("중량")) return "1,200";
  if (col.includes("일자") || col.includes("날짜") || col === "DOOR DATE" || col === "ETD" || col === "ETA" || col === "CUT OFF DATE") return "2026.11.23";
  if (col.includes("시간") || col === "CUT OFF TIME") return "09:00:00";
  if (col === "자재명" || col === "품번명" || col === "제품명") return ["연습자재 A", "연습자재 B", "연습자재 C", "연습자재 A", "연습자재 B", "연습자재 C"][i % 6];
  if (col === "자재번호" || col === "품번" || col === "SKU") return "31360" + (i + 1);
  if (col === "오더번호") return "10020165" + (10 + i);
  if (col === "D/N번호") return "DN2611230" + (i + 1);
  if (col === "WAVE번호") return "20261123-00" + (i + 1);
  if (col === "배차계획번호" || col === "배차번호") return "261123000" + (i + 1);
  if (col === "출고문서번호" || col === "입고문서번호" || col === "입고예정번호") return "200012930" + (i + 1);
  if (col === "오더순번" || col === "출고문서순번" || col === "입고예정순번" || col === "입고문서순번" || col === "D/N순번" || col === "주문순번") return "000010";
  if (col === "생산지시번호" || col === "작업지시번호" || col === "작업문서번호" || col === "MES작업지시번호" || col === "MES작업지시번호(TO)") return "WO26112300" + (i + 1);
  if (col === "일련번호" || col === "시리얼번호") return "SN26112300" + (i + 1);
  if (col === "차량번호") return "연습99가000" + (i + 1);
  if (col === "차량기사") return "연습기사" + (i + 1);
  if (col === "연락처" || col === "기사연락처") return "010-0000-000" + (i + 1);
  if (col === "거래선/차수") return "연습상사 26-1차";
  if (col === "납품처명" || col === "판매처명" || col === "공급사명" || col === "거래처명" || col === "운송사명" || col === "화주") return ["연습상사", "테스트물산", "연습상사", "테스트물산", "연습상사", "테스트물산"][i % 6];
  if (col === "납품처" || col === "판매처" || col === "공급사코드" || col === "운송사" || col === "배송처코드") return "10020165" + (10 + i);
  if (col === "DOCK번호" || col === "DOCK" || col === "도크번호") return "0" + ((i % 9) + 1);
  if (col === "출고대번호") return "GATE-0" + (i + 1);
  if (col === "From 로케이션" || col === "To 로케이션" || col.includes("로케이션")) return "A-0" + (i + 1) + "-01";
  if (col === "팔레트ID" || col === "팔레트바코드") return "PLT26112300" + (i + 1);
  if (col === "배치코드") return "BATCH261123";
  if (col === "플랜트" || col === "플랜트코드") return "P1";
  if (col === "저장위치" || col === "SAP저장위치") return "WH01";
  if (col === "영역") return "A구역";
  if (col === "ZONE" || col === "구역") return "Z0" + (i + 1);
  if (col === "단위" || col === "오더단위" || col === "기본단위" || col === "요청단위") return "BOX";
  if (col === "문서상태" || col === "문서상태명") return ["미작업", "부분할당", "할당완료", "피킹완료", "검수완료", "출고완료"][i % 6];
  if (col === "검수상태") return ["미검수", "검수중", "검수완료", "미검수", "검수중", "검수완료"][i % 6];
  if (col === "입고상태") return ["미작업", "분할입고", "입고완료", "미작업", "분할입고", "입고완료"][i % 6];
  if (col === "출고상태" || col === "출고상태명") return ["미작업", "부분피킹", "피킹완료", "미작업", "부분피킹", "피킹완료"][i % 6];
  if (col === "상태" || col === "상태명") return ["미작업", "할당완료", "피킹완료", "검수완료", "출고완료", "미작업"][i % 6];
  if (col === "재고상태") return ["정상", "보류", "품질", "정상", "보류", "품질"][i % 6];
  if (col === "아이템상태" || col === "아이템상태명") return "미작업";
  if (col === "WCS 예약여부") return ["예약전", "예약완료", "예약전", "예약완료", "예약전", "예약완료"][i % 6];
  if (col === "WCS 전송여부" || col === "WCS작업지시여부") return ["미전송", "전송완료", "미전송", "전송완료", "미전송", "전송완료"][i % 6];
  if (col === "입고취소여부" || col === "취소가능여부" || col === "ASN생성여부" || col === "이미지 등록여부" || col === "유통기한 관리여부" || col === "품질검사 대상여부" || col === "출고완료여부") return i % 2 === 0 ? "Y" : "N";
  if (col === "출고유형" || col === "입고유형" || col === "출고타입" || col === "입고유형명" || col === "출고유형명" || col === "주문유형" || col === "주문유형명" || col === "출고타입명" || col === "입고유형명") return "연습유형";
  if (col === "자재유형" || col === "자재유형명" || col === "내수/수출유형" || col === "내수/수출유형명" || col === "보관조건" || col === "보관조건명" || col === "자재그룹명" || col === "제품유형내역") return "연습유형";
  if (col === "라인코드") return "L0" + (i + 1);
  if (col === "라인명") return "연습라인 " + (i + 1);
  if (col === "우선순위") return String((i % 3) + 1);
  if (col === "지시수량" || col === "양품수량" || col === "불량수량" || col === "잔량" || col === "실적수량" || col === "미할당수량" || col === "출고지시수량" || col === "완료수량" || col === "할당수량" || col === "잔여수량" || col === "기입고수량" || col === "오더수량" || col === "입고예정수량" || col === "검수수량" || col === "입고수량" || col === "출고수량" || col === "기본수량" || col === "요청수량" || col === "피킹수량" || col === "가용수량" || col === "재고수량" || col === "할당수량" || col === "이동OUT" || col === "이동IN" || col === "보류수량" || col === "품질수량" || col === "PLT A" || col === "Capa수량(BOX)" || col === "Capa수량(PLT)" || col === "팔레트당 적재수량" || col === "1공장 팔레트당 적재수량" || col === "2공장 팔레트당 적재수량" || col === "1센터 할당수량" || col === "2센터 할당수량" || col === "재고조정수량(+)" || col === "재고조정수량(-)" || col === "출하가능수량" || col === "출하PLT" || col === "출하BOX" || col === "팔레트수량" || col === "박스수" || col === "총박스수" || col === "총중량") return SIM_QTY[i % 6].toLocaleString("ko-KR");
  if (col === "WCS 스태커 번호") return "STK-0" + (i + 1);
  if (col === "컨테이너 규격") return "40FT";
  if (col === "컨테이너번호") return "CONT2611230" + (i + 1);
  if (col === "컨테이너유형") return "DRY";
  if (col === "생성자" || col === "수정자" || col === "생성자명" || col === "수정자명" || col === "생성자ID" || col === "수정자ID" || col === "검수자" || col === "검수자명" || col === "작업자1" || col === "작업자2") return "연습생";
  if (col === "이미지 파일명") return "practice_" + (i + 1) + ".jpg";
  if (col === "바코드") return "88000000000" + (i + 1);
  if (col === "비고" || col === "메모" || col === "특이사항" || col === "비고(RECV)" || col === "비고(ASN)") return "연습 비고";
  if (col === "납품처 국가명" || col === "판매처 국가명" || col === "수출국가명") return ["China", "USA", "China", "USA", "China", "USA"][i % 6];
  if (col === "주문카테고리" || col === "납품처타입" || col === "판매처타입" || col === "운송사타입" || col === "출하유형" || col === "출하유형명" || col === "영업그룹코드" || col === "영업그룹명" || col === "영업부서" || col === "영업사원" || col === "유통채널계약" || col === "문서카테고리" || col === "문서카테고리명" || col === "문서유형" || col === "문서유형명" || col === "전기일자") return col === "전기일자" ? "2026.11.23" : "연습";
  if (col === "제조일자" || col === "소비기한" || col === "유통기한" || col === "입고일자" || col === "출고일자" || col === "생성일자" || col === "수정일자" || col === "입고예정일자" || col === "배차요청일자" || col === "목표출고일자" || col === "오더일자" || col === "작업일자" || col === "지시일자" || col === "마지막 입고일자" || col === "마지막 출고일자" || col === "출하가능일자" || col === "주문등록일자") return "2026.11.23";
  if (col === "생성시간" || col === "수정시간" || col === "출고시간") return "09:00:00";
  if (col === "규격") return "연습규격";
  if (col === "초과입고허용률(%)") return "0";
  if (col === "보관조건" || col === "입고저장위치(비고)" || col === "입고예정유형") return "연습";
  if (col === "파일업로드") return "-";
  if (col === "작업여건" || col === "운송경로") return "연습경로";
  if (col === "출고문서순번" || col === "입고문서순번") return "000010";
  if (col === "할당 우선순위") return "[01]거래처코드";
  if (col === "할당전략키") return "STR-01";
  if (col === "워크오더번호") return "WO26112300" + (i + 1);
  if (col === "일부인") return "N";
  if (col === "불량 사유") return "-";
  if (col === "출고완료 숨김") return "Y";
  return "연습" + (i + 1);
}

function simQtyPair(i) {
  const order = SIM_QTY[i % 6];
  const check = i % 3 === 0 ? order - 86 : i % 3 === 1 ? 0 : order;
  return { order, check };
}
function buildSimRows(cfg) {
  return [0, 1, 2, 3, 4, 5].map((i) => {
    const q = cfg.qtyCheck ? simQtyPair(i) : null;
    const cells = {};
    cfg.columns.forEach((c) => {
      if (q && c === cfg.qtyCheck.order) cells[c] = q.order.toLocaleString("ko-KR");
      else if (q && c === cfg.qtyCheck.check) cells[c] = q.check.toLocaleString("ko-KR");
      else cells[c] = simDummyValue(c, i);
    });
    return { id: i + 1, cells, qtyOrder: q ? q.order : null, qtyCheck: q ? q.check : null };
  });
}
function buildDetailRows(cfg, mainId) {
  const n = 2;
  return Array.from({ length: n }, (_, j) => {
    const i = (mainId - 1 + j) % 6;
    const q = cfg.qtyCheck && cfg.detailColumns.includes(cfg.qtyCheck.order) && cfg.detailColumns.includes(cfg.qtyCheck.check) ? simQtyPair(i) : null;
    const cells = {};
    cfg.detailColumns.forEach((c) => {
      if (q && c === cfg.qtyCheck.order) cells[c] = q.order.toLocaleString("ko-KR");
      else if (q && c === cfg.qtyCheck.check) cells[c] = q.check.toLocaleString("ko-KR");
      else cells[c] = simDummyValue(c, i);
    });
    return { id: mainId * 10 + j + 1, cells, qtyOrder: q ? q.order : null, qtyCheck: q ? q.check : null };
  });
}
/* qtyCheck lives in the main grid when both qty columns are main columns,
   otherwise in the detail grid when both are detail columns. */
function simQtyGrid(cfg) {
  if (!cfg.qtyCheck) return null;
  if (cfg.columns.includes(cfg.qtyCheck.order) && cfg.columns.includes(cfg.qtyCheck.check)) return "main";
  if (cfg.detailColumns.includes(cfg.qtyCheck.order) && cfg.detailColumns.includes(cfg.qtyCheck.check)) return "detail";
  return null;
}

function FieldControl({ f, val, onChange }) {
  const inputCls = "w-36 rounded border border-slate-300 px-2 py-1.5 text-xs";
  if (f.type === "static") return <input className={inputCls + " bg-slate-100 text-slate-500"} value={val || f.def || ""} readOnly />;
  if (f.type === "text") return <input className={inputCls} value={val || ""} placeholder={f.ph || ""} onChange={(e) => onChange(e.target.value)} />;
  if (f.type === "date") return <input className={inputCls} value={val || ""} onChange={(e) => onChange(e.target.value)} />;
  if (f.type === "daterange") {
    const v = Array.isArray(val) ? val : [simToday(), simToday()];
    return (
      <span className="flex items-center gap-1">
        <input className="w-[104px] rounded border border-slate-300 px-2 py-1.5 text-xs" value={v[0] || ""} onChange={(e) => onChange([e.target.value, v[1]])} />
        <span className="text-slate-400">~</span>
        <input className="w-[104px] rounded border border-slate-300 px-2 py-1.5 text-xs" value={v[1] || ""} onChange={(e) => onChange([v[0], e.target.value])} />
      </span>
    );
  }
  if (f.type === "select" || f.type === "center") {
    return (
      <select className={inputCls} value={val == null ? "" : val} onChange={(e) => onChange(e.target.value)}>
        {(f.options || []).map((o) => <option key={o} value={o}>{o === "" ? "(미선택)" : o}</option>)}
      </select>
    );
  }
  if (f.type === "radio") {
    return (
      <span className="flex max-w-[520px] flex-wrap items-center gap-x-3 gap-y-1 rounded border border-slate-200 bg-slate-50 px-2 py-1.5">
        {(f.options || []).map((o) => (
          <label key={o} className="flex cursor-pointer items-center gap-1 text-xs font-normal text-slate-600">
            <input type="radio" checked={val === o} onChange={() => onChange(o)} className="h-3.5 w-3.5 accent-[#F26522]" /> {o}
          </label>
        ))}
      </span>
    );
  }
  if (f.type === "checkbox") {
    return <input type="checkbox" checked={!!val} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 accent-[#F26522]" />;
  }
  return <input className={inputCls} value={val || ""} onChange={(e) => onChange(e.target.value)} />;
}

function ExtraPanel({ ex, vals, onField, notify, lang }) {
  const unsupported = () => notify(t(lang, "练习模式下不支持此功能。", "연습 모드에서는 지원하지 않습니다.", "Not supported in practice mode."));
  if (ex.kind === "note") return <p className="mt-2 text-xs font-bold text-red-500">{ex.text}</p>;
  if (ex.kind === "checks") {
    return (
      <span className="flex items-center gap-3 text-xs text-slate-600">
        {(ex.options || []).map((c) => (
          <label key={c} className="flex items-center gap-1">
            <input type="checkbox" defaultChecked={ex.def !== false} className="h-3.5 w-3.5 accent-[#F26522]" /> {c}
          </label>
        ))}
      </span>
    );
  }
  if (ex.kind === "buttons") {
    return (
      <span className="flex flex-wrap gap-1.5">
        {(ex.buttons || []).map((b) => (
          <button key={b} onClick={unsupported} className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 transition hover:bg-slate-50">{b}</button>
        ))}
      </span>
    );
  }
  if (ex.kind === "select") {
    return (
      <label className="flex items-center gap-2 text-[11px] font-bold text-slate-500">
        {ex.label}
        <select className="rounded border border-slate-300 px-2 py-1.5 text-xs" value={vals[ex.label] || ex.def || ""} onChange={(e) => onField(ex.label, e.target.value)}>
          {(ex.options || []).map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </label>
    );
  }
  /* dock / dispatch / vehicle / wcs / inputs — field row(s) + 반영 button */
  const applyBtn = ex.button || "반영";
  return (
    <div className="flex flex-wrap items-end gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5">
      {(ex.fields || []).map((f) => (
        <label key={f.label} className="flex flex-col gap-1 text-[11px] font-bold text-slate-500">
          {f.label}
          <FieldControl f={f} val={vals[f.label]} onChange={(v) => onField(f.label, v)} />
        </label>
      ))}
      {ex.kind === "dock" && (
        <label className="flex flex-col gap-1 text-[11px] font-bold text-slate-500">
          {ex.label}
          <select className="w-36 rounded border border-slate-300 px-2 py-1.5 text-xs" value={vals[ex.label] || ""} onChange={(e) => onField(ex.label, e.target.value)}>
            <option value="">{t(lang, "(未选择)", "(미선택)", "(none)")}</option>
            {(ex.options || []).map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </label>
      )}
      <button onClick={() => notify(t(lang, "已应用（练习）。", "반영되었습니다. (연습)", "Applied. (Practice)"))} className="rounded-lg px-3.5 py-2 text-xs font-black text-white transition hover:opacity-90" style={{ background: "#3A4356" }}>
        {applyBtn}
      </button>
    </div>
  );
}

function GridSimulator({ lang, item, cfg, onBack, notify }) {
  const qtyGrid = simQtyGrid(cfg);
  const [arrived, setArrived] = useState(false);
  const [guideOpen, setGuideOpen] = useState(true);
  const [menuOpen, setMenuOpen] = useState(true);
  const [vals, setVals] = useState(() => {
    const v = simInitVals(cfg);
    (cfg.requires || []).forEach((req) => { if (req.scope !== "row") v[req.field] = ""; });
    return v;
  });
  const [loaded, setLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checked, setChecked] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [completed, setCompleted] = useState([]);
  const [popup, setPopup] = useState(null);
  const [acted, setActed] = useState(false);
  const [qtyVals, setQtyVals] = useState({});
  const [rowSelVals, setRowSelVals] = useState({});
  const [formOpen, setFormOpen] = useState(true);

  const rows = buildSimRows(cfg);
  const selectedRow = rows.find((r) => r.id === selectedId);
  const detailRows = selectedRow && cfg.detailColumns.length > 0 ? buildDetailRows(cfg, selectedRow.id) : [];
  const mainTotal = cfg.totalRows == null ? rows.length : cfg.totalRows === 0 ? rows.length : cfg.totalRows;
  const mainNote = cfg.totalRows === 0
    ? t(lang, "默认查询条件结果为 0 条 — 用练习数据显示。", "기본 조회 조건 결과는 0건입니다 — 연습 데이터로 진행합니다.", "0 rows under default conditions — showing practice data.")
    : cfg.totalRows != null && cfg.totalRows > rows.length
      ? t(lang, `练习数据 ${rows.length} 条（共 ${cfg.totalRows.toLocaleString()} 条）。`, `연습 데이터 ${rows.length}건 표시 (전체 ${cfg.totalRows.toLocaleString()}건).`, `Showing ${rows.length} practice rows (of ${cfg.totalRows.toLocaleString()}).`)
      : null;

  const portalCodes = Object.keys(simConfigs).concat(["WDL07"]);
  const handleMenuClick = (code, label) => {
    if (!code) { notify(t(lang, "该画面暂无练习模拟器。", "해당 화면의 연습은 준비 중입니다.", "No practice simulator for this screen yet.")); return; }
    if (code === item.code) { setArrived(true); setGuideOpen(false); return; }
    if (portalCodes.includes(code)) {
      notify(t(lang, `本次练习的目标是 ${cfg.screen}，请在左侧菜单选择 ${cfg.screen}。`, `이번 연습 목표는 ${cfg.screen} 화면입니다. 왼쪽 메뉴에서 ${cfg.screen}을(를) 선택해 주세요.`, `This practice targets ${cfg.screen}. Please select it from the left menu.`));
      return;
    }
    notify(t(lang, "该画面暂无练习模拟器。", "해당 화면의 연습은 준비 중입니다.", "No practice simulator for this screen yet."));
  };

  const mission = [
    { ko: `왼쪽 메뉴에서 ${cfg.screen} 화면을 여세요`, zh: `在左侧菜单打开 ${cfg.screen}`, done: arrived },
    { ko: "조회 버튼을 눌러 목록을 불러오세요", zh: "点击查询按钮加载列表", en: "Press 조회 (Search) to load the list", done: loaded },
    { ko: qtyGrid === "detail" ? "행을 선택하고 상세 수량을 확인하세요" : qtyGrid === "main" ? "수량이 일치하는 행을 체크하세요" : "연습할 행을 체크하세요", zh: qtyGrid === "detail" ? "选择一行并核对明细数量" : qtyGrid === "main" ? "勾选数量一致的行" : "勾选要练习的行", en: qtyGrid === "detail" ? "Select a row and check detail quantities" : qtyGrid === "main" ? "Check a row whose quantities match" : "Check a row to practice on", done: checked.length > 0 || completed.length > 0 },
    { ko: `${cfg.primary} 버튼을 누르세요`, zh: `点击${cfg.primaryZh}按钮`, done: acted || completed.length > 0 },
    { ko: "확인 팝업에서 \"예\"를 누르세요", zh: "在确认弹窗点击\"예\"", en: "Press \"예\" (Yes) in the confirm popup", done: completed.length > 0 },
  ];
  const allDone = mission.every((m) => m.done);

  const doSearch = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setLoaded(true); setFormOpen(false); if (!selectedId) setSelectedId(rows[0].id); }, 450);
  };
  const toggleCheck = (id) => {
    if (completed.includes(id)) return;
    setChecked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };
  const onField = (label, v) => setVals((prev) => ({ ...prev, [label]: v }));
  const unsupported = () => notify(t(lang, "练习模式下不支持此功能。", "연습 모드에서는 지원하지 않습니다.", "Not supported in practice mode."));
  const qtyWarn = () => setPopup({ type: "warn", msg: t(lang, "数量不一致，无法处理。请把数量减到与订单数量一致后再试。", "수량이 일치하지 않아 처리할 수 없습니다. 수량을 줄여(감수) 일치시킨 뒤 다시 시도하세요.", "Quantities do not match. Reduce the quantity to match the order, then try again.") });

  const doPrimary = () => {
    if (!arrived) { setPopup({ type: "warn", msg: t(lang, "请先在左侧菜单打开目标画面。", "먼저 왼쪽 메뉴에서 목표 화면을 열어주세요.", "Open the target screen from the left menu first.") }); return; }
    if (!loaded) { setPopup({ type: "warn", msg: t(lang, "先点击查询加载列表。", "먼저 조회 버튼을 눌러 목록을 불러오세요.", "Press 조회 first.") }); return; }
    const active = checked.filter((id) => !completed.includes(id));
    if (active.length === 0) { setPopup({ type: "warn", msg: t(lang, "没有选中的行。", "선택된 행이 없습니다.", "No row selected.") }); return; }
    if (cfg.requires) {
      for (const req of cfg.requires) {
        if (req.scope === "row") {
          const missing = active.some((id) => !(rowSelVals[id] && rowSelVals[id][req.field]));
          if (missing) { setPopup({ type: "warn", msg: t(lang, req.msgZh, req.msgKo, req.msgKo) }); return; }
        } else {
          const v = vals[req.field];
          const empty = v == null || v === "" || (Array.isArray(v) && v.every((x) => !x));
          if (empty) { setPopup({ type: "warn", msg: t(lang, req.msgZh, req.msgKo, req.msgKo) }); return; }
        }
      }
    }
    if (cfg.qtyCheck && qtyGrid === "main") {
      const bad = active.some((id) => {
        const r = rows.find((x) => x.id === id);
        const cur = qtyVals["m" + id] != null ? qtyVals["m" + id] : r.qtyCheck;
        return cur !== r.qtyOrder;
      });
      if (bad) { qtyWarn(); return; }
    }
    if (cfg.qtyCheck && qtyGrid === "detail") {
      if (!selectedId) { setPopup({ type: "warn", msg: t(lang, "请先在主表选择一行。", "먼저 목록에서 행을 선택하세요.", "Select a row in the main list first.") }); return; }
      const bad = detailRows.some((d) => {
        if (d.qtyOrder == null) return false;
        const cur = qtyVals["d" + d.id] != null ? qtyVals["d" + d.id] : d.qtyCheck;
        return cur !== d.qtyOrder;
      });
      if (bad) { qtyWarn(); return; }
    }
    setActed(true);
    setPopup({ type: "confirm", msg: t(lang, `要对选中的件执行「${cfg.primaryZh}」吗？`, `선택한 건을 ${cfg.primary} 처리하시겠습니까?`, `Run ${cfg.primary} on the selected rows?`) });
  };
  const confirmPrimary = () => {
    const active = checked.filter((id) => !completed.includes(id));
    setCompleted((prev) => [...prev, ...active]);
    setChecked([]);
    setPopup(null);
    notify(t(lang, "练习处理完成。", "연습 처리가 완료되었습니다.", "Practice done."));
  };
  const reset = () => { setLoaded(false); setChecked([]); setSelectedId(null); setCompleted([]); setActed(false); setQtyVals({}); setRowSelVals({}); setPopup(null); setFormOpen(true); };

  const gridHead = "border border-slate-300 bg-[#3A4356] px-2 py-1.5 text-left text-[11px] font-bold text-white whitespace-nowrap";
  const gridCell = "border border-slate-200 px-2 py-1.5 text-[12px] whitespace-nowrap";
  const rightCol = (c) => /수량|CBM|중량/.test(c);

  const renderMainCell = (r, c) => {
    if (cfg.rowSelects && cfg.rowSelects[c]) {
      const v = (rowSelVals[r.id] && rowSelVals[r.id][c]) || "";
      return (
        <select value={v} disabled={completed.includes(r.id)} onChange={(e) => setRowSelVals((prev) => ({ ...prev, [r.id]: { ...(prev[r.id] || {}), [c]: e.target.value } }))} className="rounded border border-slate-300 px-1 py-0.5 text-xs" onClick={(e) => e.stopPropagation()}>
          <option value="">{t(lang, "(未选择)", "(미선택)", "(none)")}</option>
          {cfg.rowSelects[c].map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      );
    }
    if (qtyGrid === "main" && cfg.qtyCheck && c === cfg.qtyCheck.check) {
      const v = qtyVals["m" + r.id] != null ? qtyVals["m" + r.id] : r.qtyCheck;
      const bad = v !== r.qtyOrder;
      return (
        <input
          type="number" value={v} disabled={completed.includes(r.id)}
          onChange={(e) => setQtyVals((prev) => ({ ...prev, ["m" + r.id]: Number(e.target.value) }))}
          onClick={(e) => e.stopPropagation()}
          className={`w-20 rounded border px-1 py-0.5 text-right text-xs font-bold ${bad ? "border-red-400 bg-red-50 text-red-600" : "border-emerald-300 bg-emerald-50 text-emerald-700"}`}
        />
      );
    }
    return <span className={cfg.qtyCheck && c === cfg.qtyCheck.check && r.qtyCheck !== r.qtyOrder ? "font-bold text-red-500" : ""}>{r.cells[c]}</span>;
  };
  const renderDetailCell = (d, c) => {
    if (qtyGrid === "detail" && cfg.qtyCheck && c === cfg.qtyCheck.check) {
      const v = qtyVals["d" + d.id] != null ? qtyVals["d" + d.id] : d.qtyCheck;
      const bad = d.qtyOrder != null && v !== d.qtyOrder;
      return (
        <input
          type="number" value={v}
          onChange={(e) => setQtyVals((prev) => ({ ...prev, ["d" + d.id]: Number(e.target.value) }))}
          className={`w-20 rounded border px-1 py-0.5 text-right text-xs font-bold ${bad ? "border-red-400 bg-red-50 text-red-600" : "border-emerald-300 bg-emerald-50 text-emerald-700"}`}
        />
      );
    }
    return <span className={cfg.qtyCheck && c === cfg.qtyCheck.check && d.qtyOrder != null && d.qtyCheck !== d.qtyOrder ? "font-bold text-red-500" : ""}>{d.cells[c]}</span>;
  };
  const gridFooter = (total, shown) => (
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 px-3 py-1.5 text-[11px] text-slate-400">
      <span className="flex flex-wrap gap-1">
        {["찾기", "정렬초기화", "레이아웃", "합계", "엑셀다운로드"].map((b) => (
          <button key={b} onClick={unsupported} className="rounded px-1.5 py-0.5 font-bold text-slate-500 transition hover:bg-slate-100 hover:text-slate-700">{b}</button>
        ))}
      </span>
      <span>(1/1) · {loaded ? `${total.toLocaleString()} Record` : "0 Record"}{loaded && shown != null && total > shown ? ` · 연습 ${shown}건` : ""}</span>
    </div>
  );

  return (
    <div className="flex h-[100dvh] flex-col overflow-hidden bg-[#EEF1F5]">
      <div className="flex shrink-0 items-center gap-3 bg-white px-4 py-2.5 shadow-sm">
        <button onClick={onBack} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 transition hover:border-orange-200 hover:text-orange-600">
          <ArrowLeft size={14} /> {t(lang, "返回门户", "포털로 돌아가기", "Back to Portal")}
        </button>
        <span className="text-xs font-bold text-slate-500">{cfg.screen} — {t(lang, "练习模拟器", "연습 시뮬레이터", "Practice Simulator")}</span>
        <button onClick={reset} className="ml-auto flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 transition hover:border-orange-200 hover:text-orange-600">
          <RotateCcw size={13} /> {t(lang, "重置", "초기화", "Reset")}
        </button>
      </div>

      <div className="shrink-0 bg-[#232C3D] text-white">
        <div className="flex items-center gap-4 px-4 pt-2.5">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded text-white" style={{ background: ORANGE }}><Monitor size={15} /></span>
            <span className="text-base font-black tracking-wide">WMS</span>
          </div>
          <div className="ml-auto flex items-center gap-2 text-xs">
            <span className="rounded border border-white/25 px-2 py-1">[WH01]{t(lang, "三养食品密阳中心", "삼양식품 밀양센터", "Samyang Foods Miryang Center")}</span>
            <span className="flex items-center gap-1.5"><User size={13} /> {t(lang, "练习生", "연습생", "Trainee")}</span>
            <button onClick={() => notify(t(lang, "当前打开的画面：", "열린 화면: ", "Open screen: ") + cfg.screen)} className="rounded border border-white/25 px-2 py-1 font-bold text-slate-200 transition hover:bg-white/10">List</button>
            <button onClick={onBack} className="rounded border border-white/25 px-2 py-1 font-bold text-slate-200 transition hover:bg-white/10">X</button>
          </div>
        </div>
        <div className="mt-2 flex gap-1 overflow-x-auto px-4">
          <span className="whitespace-nowrap rounded-t-md bg-[#EEF1F5] px-3.5 py-1.5 text-xs font-bold text-slate-800">{cfg.screen}</span>
        </div>
      </div>

      <div className="flex min-h-0 flex-1">
        {menuOpen ? (
          <aside className="hidden w-60 shrink-0 overflow-y-auto bg-[#2B3440] px-2 py-3 md:block">
            <button onClick={() => setMenuOpen(false)} className="mb-2 flex w-full items-center justify-between rounded px-2 py-1 text-[11px] font-bold text-slate-400 transition hover:bg-white/10 hover:text-white">
              <span>LNB Close</span><span>◀</span>
            </button>
            <WmsMenuTree nodes={wmsMenu} targetCode={item.code} selectedCode={arrived ? item.code : null} onSelect={handleMenuClick} />
          </aside>
        ) : (
          <button onClick={() => setMenuOpen(true)} className="hidden shrink-0 items-start bg-[#2B3440] px-2 py-3 text-[11px] font-bold text-slate-300 transition hover:text-white md:block">
            ▶<span className="mt-2 block [writing-mode:vertical-rl]">{t(lang, "打开菜单", "메뉴 열기", "Open menu")}</span>
          </button>
        )}

        <main className="flex min-w-0 flex-1 flex-col gap-3 overflow-hidden px-3 py-3 md:px-4">
          <div className="flex shrink-0 items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-800">
            <AlertCircle size={14} />
            {t(lang, "练习用模拟器 — 不是真实 WMS 数据", "연습용 시뮬레이터 — 실제 WMS 데이터가 아닙니다", "Practice simulator — not real WMS data")}
          </div>

          {guideOpen ? (
            <div className="min-h-0 flex-1 overflow-y-auto">
              <div className="rounded-xl border border-orange-200 bg-orange-50 p-4 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-sm font-black text-slate-800">{t(lang, "练习指引", "연습 안내", "Practice Guide")}</h3>
                    <p className="mt-1 text-[13px] leading-6 text-slate-600">
                      {t(lang, "先在左侧菜单按以下路径找到目标画面：", "왼쪽 메뉴에서 아래 경로대로 목표 화면을 찾으세요:", "Find the target screen in the left menu:")}
                      <span className="font-black text-slate-800"> {cfg.menuPath.join(" > ")} </span>
                    </p>
                    <p className="text-[13px] leading-6 text-slate-600">{t(lang, "打开画面后按查询、勾选、执行按钮的顺序练习，和真实 WMS 的查询流程一样。", "화면을 연 뒤 조회 → 행 선택 → 실행 버튼 순서로 연습하세요. 실제 WMS 조회 절차와 같습니다.", "After opening the screen, practice in order: 조회 → select rows → run the action, just like querying in the real WMS.")}</p>
                    <ol className="mt-2 space-y-1">
                      {item.steps.map((s, i) => (
                        <li key={i} className="text-xs text-slate-600"><span className="font-black" style={{ color: ORANGE }}>{String(i + 1).padStart(2, "0")}</span> {stepTitle(lang, s)}</li>
                      ))}
                    </ol>
                  </div>
                  <button onClick={() => { setArrived(true); setGuideOpen(false); }} className="shrink-0 rounded-lg px-3.5 py-2 text-xs font-black text-white transition hover:opacity-90" style={{ background: ORANGE }}>
                    {t(lang, "打开画面", "화면 열기", "Open Screen")}
                  </button>
                </div>
              </div>
            </div>
          ) : !arrived ? (
            <div className="min-h-0 flex-1 overflow-y-auto">
              <div className="rounded-xl bg-white p-8 text-center shadow-sm">
                <p className="text-sm font-black text-slate-700">{t(lang, "请先在左侧菜单打开目标画面", "왼쪽 메뉴에서 목표 화면을 먼저 열어주세요", "Open the target screen from the left menu first")}</p>
                <p className="mt-2 text-[13px] leading-6 text-slate-500">
                  {t(lang, "目标画面在菜单中以橙色标出：", "목표 화면은 메뉴에서 주황색으로 표시되어 있습니다:", "The target screen is highlighted in orange in the menu:")}
                  <span className="font-black" style={{ color: ORANGE }}> {cfg.screen}</span>
                </p>
                <button onClick={() => { setArrived(true); setGuideOpen(false); }} className="mt-4 rounded-lg px-4 py-2 text-xs font-black text-white transition hover:opacity-90" style={{ background: ORANGE }}>
                  {t(lang, "直接打开画面", "화면 바로 열기", "Open Screen Directly")}
                </button>
              </div>
            </div>
          ) : (
            <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden">
              <div className="shrink-0 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  <span className="text-sm font-black text-slate-800">{t(lang, "练习任务", "연습 미션", "Practice Mission")}</span>
                  {mission.map((m, i) => (
                    <span key={i} className={`flex items-center gap-1.5 text-xs font-bold ${m.done ? "text-emerald-600" : "text-slate-400"}`}>
                      {m.done ? <CheckCircle2 size={14} /> : <span className="flex h-4 w-4 items-center justify-center rounded-full border border-slate-300 text-[10px]">{i + 1}</span>}
                      {t(lang, m.zh, m.ko, m.en || m.ko)}
                    </span>
                  ))}
                  <button onClick={() => setGuideOpen(true)} className="text-xs font-bold text-orange-600 hover:underline">
                    {cfg.menuPath.join(" > ")} · {t(lang, "查看指引", "안내 보기", "Show guide")}
                  </button>
                  {allDone && (
                    <button onClick={reset} className="ml-auto flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-black text-white transition hover:opacity-90" style={{ background: ORANGE }}>
                      <RotateCcw size={13} /> {t(lang, "再次练习", "다시 연습", "Practice Again")}
                    </button>
                  )}
                </div>
              </div>

              <div className="shrink-0 rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center justify-between px-4 pt-3">
                  <span className="text-xs font-black text-slate-700">{t(lang, "查询条件", "조회조건", "Search Conditions")}</span>
                  <button onClick={() => setFormOpen(!formOpen)} className="text-xs font-bold text-orange-600 hover:underline">
                    {formOpen ? t(lang, "收起", "접기", "Collapse") : t(lang, "展开", "펼치기", "Expand")}
                  </button>
                </div>
                {formOpen && (
                  <div className="p-4 pt-2">
                    {(cfg.fieldGroups || []).map((g) => (
                      <div key={g.group} className="mb-3 border-b border-slate-100 pb-3 last:mb-0 last:border-0 last:pb-0">
                        <p className="mb-2 text-[11px] font-black tracking-wide text-slate-400">{g.group}</p>
                        <div className="flex flex-wrap items-end gap-x-4 gap-y-3">
                          {g.fields.map((f) => (
                            <label key={f.label} className="flex flex-col gap-1 text-[11px] font-bold text-slate-500">
                              {f.label}
                              <FieldControl f={f} val={vals[f.label]} onChange={(v) => onField(f.label, v)} />
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}
                    {(cfg.extra || []).map((ex, i) => (
                      <div key={i} className="mt-3">
                        <ExtraPanel ex={ex} vals={vals} onField={onField} notify={notify} lang={lang} />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex shrink-0 flex-wrap gap-2">
                {cfg.buttons.map((b) => (
                  <button key={b} onClick={b === "조회" ? doSearch : b === cfg.primary ? doPrimary : unsupported} className="rounded-lg px-3.5 py-2 text-xs font-black text-white transition hover:opacity-90" style={{ background: b === cfg.primary ? ORANGE : b === "조회" ? "#3A4356" : "#94A3B8" }}>
                    {b === "조회" && loading ? t(lang, "查询中...", "조회 중...", "Loading...") : b}
                  </button>
                ))}
              </div>

              <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border border-slate-300 bg-white shadow-sm">
                <div className="shrink-0 border-b border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-black text-slate-700">{cfg.tabs[0]}</div>
                <div className="min-h-0 flex-1 overflow-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr>
                        <th className={gridHead}></th>
                        {cfg.columns.map((c) => <th key={c} className={gridHead}>{c}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {!loaded && (
                        <tr><td colSpan={cfg.columns.length + 1} className="px-3 py-8 text-center text-sm text-slate-400">{loading ? t(lang, "加载中…", "불러오는 중…", "Loading…") : t(lang, "点击查询后显示练习数据。", "조회를 누르면 연습 데이터가 표시됩니다.", "Press 조회 to load practice data.")}</td></tr>
                      )}
                      {loaded && rows.map((r) => {
                        const isDone = completed.includes(r.id);
                        const isSel = selectedId === r.id;
                        return (
                          <tr key={r.id} onClick={() => setSelectedId(r.id)} className={`cursor-pointer ${isDone ? "bg-emerald-50 text-slate-400" : isSel ? "bg-yellow-100" : "hover:bg-slate-50"}`}>
                            <td className={gridCell} onClick={(e) => e.stopPropagation()}>
                              <input type="checkbox" checked={checked.includes(r.id)} disabled={isDone} onChange={() => toggleCheck(r.id)} className="h-3.5 w-3.5 accent-[#F26522]" />
                            </td>
                            {cfg.columns.map((c) => (
                              <td key={c} className={`${gridCell} ${rightCol(c) ? "text-right" : ""}`}>{renderMainCell(r, c)}</td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <div className="shrink-0">{gridFooter(mainTotal, rows.length)}</div>
                {mainNote && loaded && <p className="shrink-0 border-t border-slate-100 px-3 py-1.5 text-[11px] text-slate-400">{mainNote}</p>}
                <p className="shrink-0 border-t border-slate-100 px-3 py-1.5 text-right text-[11px] text-slate-400">{t(lang, "完成", "완료", "Done")} {completed.length} / {rows.length}</p>
              </div>

              {cfg.detailColumns.length > 0 && (
                <div className="flex h-[34%] shrink-0 flex-col overflow-hidden rounded-lg border border-slate-300 bg-white shadow-sm">
                  <div className="flex shrink-0 items-center justify-between border-b border-slate-200 bg-slate-50 px-3 py-1.5">
                    <span className="text-xs font-black text-slate-700">{cfg.tabs[1] || "아이템 리스트"}</span>
                    <span className="flex gap-1.5">
                      {(cfg.detailButtons || []).map((b) => (
                        <button key={b} onClick={b === cfg.primary ? doPrimary : b === "반영" ? () => notify(t(lang, "已应用（练习）。", "반영되었습니다. (연습)", "Applied. (Practice)")) : unsupported} className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-600 transition hover:bg-slate-50" style={b === cfg.primary ? { background: ORANGE, borderColor: "transparent", color: "#fff" } : {}}>{b}</button>
                      ))}
                    </span>
                  </div>
                  <div className="min-h-0 flex-1 overflow-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr>
                          <th className={gridHead}></th>
                          {cfg.detailColumns.map((c) => <th key={c} className={gridHead}>{c}</th>)}
                        </tr>
                      </thead>
                      <tbody>
                        {!loaded && (
                          <tr><td colSpan={cfg.detailColumns.length + 1} className="px-3 py-8 text-center text-sm text-slate-400">{t(lang, "点击查询后显示练习数据。", "조회를 누르면 연습 데이터가 표시됩니다.", "Press 조회 to load practice data.")}</td></tr>
                        )}
                        {loaded && !selectedRow && (
                          <tr><td colSpan={cfg.detailColumns.length + 1} className="px-3 py-8 text-center text-sm text-slate-400">{t(lang, "在主表选择一行查看明细。", "목록에서 행을 선택하면 상세 내용이 표시됩니다.", "Select a row in the main list to see its details.")}</td></tr>
                        )}
                        {loaded && selectedRow && detailRows.map((d) => (
                          <tr key={d.id} className="hover:bg-slate-50">
                            <td className={gridCell}></td>
                            {cfg.detailColumns.map((c) => (
                              <td key={c} className={`${gridCell} ${rightCol(c) ? "text-right" : ""}`}>{renderDetailCell(d, c)}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="shrink-0">{gridFooter(cfg.detailRows == null ? detailRows.length : cfg.detailRows, detailRows.length)}</div>
                </div>
              )}

              {cfg.tabs.length > 2 && (
                <div className="shrink-0 rounded-lg border border-dashed border-slate-300 bg-white px-4 py-3 text-[13px] text-slate-400 shadow-sm">
                  {cfg.tabs[2]} — {t(lang, "该标签页在本次学习中未展开，模拟器准备中。", "이 탭은 이번 학습에서 확인하지 못했습니다. 준비 중입니다.", "This tab was not covered in the learning pass — in preparation.")}
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {popup && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-2xl">
            <div className="flex items-start gap-3">
              <AlertCircle size={20} className={popup.type === "warn" ? "text-amber-500" : "text-orange-500"} />
              <p className="text-sm font-bold leading-6 text-slate-700">{popup.msg}</p>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              {popup.type === "confirm" ? (
                <>
                  <button onClick={() => setPopup(null)} className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600">{t(lang, "否", "아니오", "No")}</button>
                  <button onClick={confirmPrimary} className="rounded-lg px-4 py-2 text-xs font-black text-white" style={{ background: ORANGE }}>{t(lang, "是", "예", "Yes")}</button>
                </>
              ) : (
                <button onClick={() => setPopup(null)} className="rounded-lg px-4 py-2 text-xs font-black text-white" style={{ background: ORANGE }}>{t(lang, "确认", "확인", "OK")}</button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


function GenericSimulator({ lang, item, onBack, notify }) {
  if (!item) return null;
  return simConfigs[item.code]
    ? <GridSimulator lang={lang} item={item} cfg={simConfigs[item.code]} onBack={onBack} notify={notify} />
    : <StepPractice lang={lang} item={item} onBack={onBack} notify={notify} />;
}

function StepPractice({ lang, item, onBack, notify }) {
  const [doneCount, setDoneCount] = useState(0);
  const total = item.steps.length;
  const allDone = doneCount >= total;
  const clickStep = (i) => {
    if (i === doneCount) setDoneCount(doneCount + 1);
    else if (i > doneCount) notify(t(lang, "请按顺序点击下一步。", "순서대로 다음 단계를 눌러주세요.", "Please click the next step in order."));
  };
  return (
    <div className="flex min-h-screen flex-col bg-[#EEF1F5]">
      <div className="flex items-center gap-3 bg-white px-4 py-2.5 shadow-sm">
        <button onClick={onBack} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 transition hover:border-orange-200 hover:text-orange-600">
          <ArrowLeft size={14} /> {t(lang, "返回门户", "포털로 돌아가기", "Back to Portal")}
        </button>
        <span className="text-xs font-bold text-slate-500">[{item.code}] {t(lang, item.titleZh, item.titleKo, item.titleEn || item.titleKo)} — {t(lang, "流程顺序练习", "절차 순서 연습", "Step Practice")}</span>
        <button onClick={() => setDoneCount(0)} className="ml-auto flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 transition hover:border-orange-200 hover:text-orange-600">
          <RotateCcw size={13} /> {t(lang, "重置", "초기화", "Reset")}
        </button>
      </div>
      <div className="mx-auto w-full max-w-3xl flex-1 px-4 py-6">
        <div className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-[13px] font-bold text-amber-700">
          {t(lang, "本条目为流程顺序练习，按顺序点击每一步。", "이 항목은 절차 순서 연습입니다. 순서대로 각 단계를 눌러보세요.", "Step-order practice. Click each step in order.")}
        </div>
        <div className="mt-4 rounded-xl bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-black text-slate-800">{t(lang, "按顺序完成流程", "순서대로 절차 완료하기", "Complete the steps in order")}</h3>
            <span className="text-xs font-black text-slate-400">{doneCount} / {total}</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full transition-all" style={{ width: `${total ? (doneCount / total) * 100 : 0}%`, background: ORANGE }} />
          </div>
          <ol className="mt-5 space-y-2.5">
            {item.steps.map((s, i) => {
              const done = i < doneCount;
              const next = i === doneCount;
              return (
                <li key={i}>
                  <button onClick={() => clickStep(i)} className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left transition ${done ? "border-emerald-200 bg-emerald-50" : next ? "border-orange-300 bg-orange-50 hover:bg-orange-100" : "border-slate-200 bg-white"}`}>
                    {done ? <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-500" /> : <span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full text-[10px] font-black text-white" style={{ background: next ? ORANGE : "#CBD5E1" }}>{i + 1}</span>}
                    <span>
                      <span className={`block text-sm font-black ${done ? "text-slate-400 line-through" : "text-slate-800"}`}>{stepTitle(lang, s)}</span>
                      <span className="mt-0.5 block text-xs leading-5 text-slate-500">{stepDesc(lang, s)}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
          {allDone && <p className="mt-5 rounded-lg bg-emerald-50 px-3 py-2.5 text-center text-sm font-black text-emerald-600">{t(lang, "练习完成！", "연습 완료!", "Practice complete!")}</p>}
        </div>
      </div>
    </div>
  );
}
function Simulator({ lang, onBack, notify }) {
  const [loaded, setLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checked, setChecked] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [completed, setCompleted] = useState([]);
  const [popup, setPopup] = useState(null); // {type:'warn'|'confirm', msg}
  const [mission3, setMission3] = useState(false);

  const selectedRow = simRows.find((r) => r.id === selectedId);
  const matchedChecked = checked.some((id) => {
    const r = simRows.find((x) => x.id === id);
    return r && r.inspect === r.order && !completed.includes(id);
  });
  const mission = [
    { ko: "조회 버튼을 눌러 목록을 불러오세요", zh: "点击查询按钮加载列表", en: "Press 조회 (Search) to load the list", done: loaded },
    { ko: "검수수량이 오더수량과 일치하는 행을 체크하세요", zh: "勾选检收数量与订单数量一致的行", en: "Check a row whose inspected qty matches the order qty", done: matchedChecked || completed.length > 0 },
    { ko: "출고완료 버튼을 누르세요", zh: "点击出库完成按钮", en: "Press the 출고완료 (Shipment Complete) button", done: mission3 || completed.length > 0 },
    { ko: "확인 팝업에서 \"예\"를 누르세요", zh: "在确认弹窗点击\"예\"", en: "Press \"예\" (Yes) in the confirm popup", done: completed.length > 0 },
  ];
  const allDone = mission.every((m) => m.done);

  const doSearch = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setLoaded(true);
      if (!selectedId) setSelectedId(simRows[0].id);
    }, 450);
  };

  const toggleCheck = (id) => {
    if (completed.includes(id)) return;
    setChecked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const doComplete = () => {
    if (!loaded) {
      setPopup({ type: "warn", msg: t(lang, "先点击查询加载列表。", "먼저 조회 버튼을 눌러 목록을 불러오세요.", "Press 조회 first to load the list.") });
      return;
    }
    const activeChecked = checked.filter((id) => !completed.includes(id));
    if (activeChecked.length === 0) {
      setPopup({ type: "warn", msg: t(lang, "没有选中的行。", "선택된 행이 없습니다.", "No row selected.") });
      return;
    }
    const bad = activeChecked.some((id) => {
      const r = simRows.find((x) => x.id === id);
      return r.inspect !== r.order;
    });
    if (bad) {
      setPopup({ type: "warn", msg: t(lang, "检收数量与订单数量不一致。请确认后重试。", "검수수량이 오더수량과 일치하지 않습니다. 확인 후 다시 시도하세요.", "Inspected quantity does not match the order quantity. Please check and try again.") });
      return;
    }
    setMission3(true);
    setPopup({ type: "confirm", msg: t(lang, "要将选中的件处理为出库完成吗？", "선택한 건을 출고완료 처리하시겠습니까?", "Mark the selected rows as shipment-complete?") });
  };

  const confirmComplete = () => {
    const activeChecked = checked.filter((id) => !completed.includes(id));
    setCompleted((prev) => [...prev, ...activeChecked]);
    setChecked([]);
    setPopup(null);
    notify(t(lang, "出库完成处理成功。", "출고완료 처리되었습니다.", "Shipment completed."));
  };

  const reset = () => {
    setLoaded(false);
    setChecked([]);
    setSelectedId(null);
    setCompleted([]);
    setMission3(false);
    setPopup(null);
  };

  const unsupported = () => notify(t(lang, "练习模式下不支持此功能。", "연습 모드에서는 지원하지 않습니다.", "Not supported in practice mode."));

  const gridHead = "border border-slate-300 bg-[#3A4356] px-2 py-1.5 text-left text-[11px] font-bold text-white whitespace-nowrap";
  const gridCell = "border border-slate-200 px-2 py-1.5 text-[12px] whitespace-nowrap";

  return (
    <div className="flex min-h-screen flex-col bg-[#EEF1F5]">
      {/* portal back bar */}
      <div className="flex items-center gap-3 bg-white px-4 py-2.5 shadow-sm">
        <button onClick={onBack} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 transition hover:border-orange-200 hover:text-orange-600">
          <ArrowLeft size={14} /> {t(lang, "返回门户", "포털로 돌아가기", "Back to Portal")}
        </button>
        <span className="text-xs font-bold text-slate-500">
          {t(lang, "出库管理", "출고관리", "Outbound")} &gt; [WDL07] {t(lang, "出库完成", "출고완료", "Shipment Complete")} — {t(lang, "练习模拟器", "연습 시뮬레이터", "Practice Simulator")}
        </span>
      </div>

      {/* WMS top bar */}
      <div className="bg-[#232C3D] text-white">
        <div className="flex items-center gap-4 px-4 pt-2.5">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded text-white" style={{ background: ORANGE }}>
              <Monitor size={15} />
            </span>
            <span className="text-base font-black tracking-wide">WMS</span>
          </div>
          <div className="ml-auto flex items-center gap-3 text-xs">
            <span className="rounded border border-white/25 px-2 py-1">[WH01]{t(lang, "练习中心", "연습센터", "Practice Center")}</span>
            <span className="flex items-center gap-1.5"><User size={13} /> {t(lang, "练习生", "연습생", "Trainee")}</span>
          </div>
        </div>
        <div className="mt-2 flex gap-1 overflow-x-auto px-4">
          {["[WDL16] 피킹관리", "[WDL04] WAVE 생성", "[WDL98] 배차등록(수출)", "[SD01] 재고 현황", "[WDL07] 출고완료"].map((tab, i) => (
            <span
              key={tab}
              className={`whitespace-nowrap rounded-t-md px-3.5 py-1.5 text-xs font-bold ${i === 4 ? "bg-[#EEF1F5] text-slate-800" : "bg-white/10 text-slate-300"}`}
            >
              {tab}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-1">
        {/* WMS side menu */}
        <aside className="hidden w-52 shrink-0 overflow-y-auto bg-[#2B3440] px-2 py-3 md:block">
          <WmsMenuTree nodes={wmsMenu} targetCode="WDL07" />
        </aside>

        {/* main */}
        <main className="min-w-0 flex-1 px-3 py-3 md:px-4">
          <div className="mb-3 flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-800">
            <AlertCircle size={14} />
            {t(lang, "练习用模拟器 — 不是真实 WMS 数据", "연습용 시뮬레이터 — 실제 WMS 데이터가 아닙니다", "Practice simulator — not real WMS data")}
          </div>

          {/* mission */}
          <div className="mb-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="text-sm font-black text-slate-800">{t(lang, "练习任务", "연습 미션", "Practice Mission")}</span>
              {mission.map((m, i) => (
                <span key={i} className={`flex items-center gap-1.5 text-xs font-bold ${m.done ? "text-emerald-600" : "text-slate-400"}`}>
                  {m.done ? <CheckCircle2 size={14} /> : <span className="flex h-4 w-4 items-center justify-center rounded-full border border-slate-300 text-[10px]">{i + 1}</span>}
                  {t(lang, m.zh, m.ko, m.en || m.ko)}
                </span>
              ))}
              {allDone && (
                <button onClick={reset} className="ml-auto flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-black text-white transition hover:opacity-90" style={{ background: ORANGE }}>
                  <RotateCcw size={13} /> {t(lang, "再次练习", "다시 연습", "Practice Again")}
                </button>
              )}
            </div>
          </div>

          {/* toolbar */}
          <div className="mb-2 flex flex-wrap items-center gap-1.5">
            <button onClick={doSearch} className="rounded-md bg-[#3A4356] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#2B3440]">
              {loading ? t(lang, "查询中...", "조회 중...", "Loading...") : "조회"}
            </button>
            <button onClick={doComplete} className="rounded-md px-3.5 py-1.5 text-xs font-black text-white transition hover:opacity-90" style={{ background: ORANGE }}>
              출고완료
            </button>
            {["미리보기", "사진추가", "사진삭제", "거래명세서(발송처용)", "거래명세서"].map((b) => (
              <button key={b} onClick={unsupported} className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 transition hover:bg-slate-50">
                {b}
              </button>
            ))}
            <span className="ml-2 flex items-center gap-3 text-xs text-slate-600">
              {["고객용", "인수증", "운임청구용"].map((c) => (
                <label key={c} className="flex items-center gap-1">
                  <input type="checkbox" defaultChecked className="h-3.5 w-3.5 accent-[#F26522]" /> {c}
                </label>
              ))}
            </span>
          </div>

          {/* list grid */}
          <div className="overflow-x-auto rounded-lg border border-slate-300 bg-white shadow-sm">
            <div className="border-b border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-black text-slate-700">{t(lang, "列表", "리스트", "List")}</div>
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  {["번호", "", "차량번호", "거래선/차수", "DOCK", "배차계획번호", "납품처 국가명", "배차요청일자", "납품처명", "이미지 등록여부", "오더수량", "할당수량", "피킹수량", "검수수량"].map((h, i) => (
                    <th key={i} className={gridHead}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {!loaded && (
                  <tr>
                    <td colSpan={14} className="px-3 py-8 text-center text-sm text-slate-400">
                      {t(lang, "查询前 — 点击「조회」加载列表", "조회 전 — 조회 버튼을 눌러 목록을 불러오세요", "Not loaded — press 조회 to load the list")}
                    </td>
                  </tr>
                )}
                {loaded &&
                  simRows.map((r) => {
                    const isDone = completed.includes(r.id);
                    const isSel = selectedId === r.id;
                    return (
                      <tr
                        key={r.id}
                        onClick={() => setSelectedId(r.id)}
                        className={`cursor-pointer ${isDone ? "bg-emerald-50 text-slate-400" : isSel ? "bg-yellow-100" : "hover:bg-slate-50"}`}
                      >
                        <td className={gridCell}>{r.id}</td>
                        <td className={gridCell} onClick={(e) => e.stopPropagation()}>
                          <input type="checkbox" checked={checked.includes(r.id)} disabled={isDone} onChange={() => toggleCheck(r.id)} className="h-3.5 w-3.5 accent-[#F26522]" />
                        </td>
                        <td className={gridCell}>{r.vehicle}</td>
                        <td className={gridCell}>{r.customer}</td>
                        <td className={gridCell}>{r.dock}</td>
                        <td className={gridCell}>{r.plan}</td>
                        <td className={gridCell}>{r.country}</td>
                        <td className={gridCell}>{r.date}</td>
                        <td className={gridCell}>{r.dest}</td>
                        <td className={gridCell}>{r.img}</td>
                        <td className={`${gridCell} text-right`}>{fmt(r.order)}</td>
                        <td className={`${gridCell} text-right`}>{fmt(r.alloc)}</td>
                        <td className={`${gridCell} text-right`}>{fmt(r.pick)}</td>
                        <td className={`${gridCell} text-right font-bold ${r.inspect === r.order ? "text-emerald-600" : "text-red-500"}`}>{fmt(r.inspect)}</td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
            <div className="flex items-center justify-between border-t border-slate-200 px-3 py-1.5 text-[11px] text-slate-400">
              <span>{loaded ? `${simRows.length} Record` : "0 Record"}</span>
              <span>{t(lang, "完成", "완료", "Done")} {completed.length} / {simRows.length}</span>
            </div>
          </div>

          {/* detail grid */}
          <div className="mt-3 overflow-x-auto rounded-lg border border-slate-300 bg-white shadow-sm">
            <div className="border-b border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-black text-slate-700">{t(lang, "明细列表", "상세리스트", "Detail List")}</div>
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  {["번호", "", "물류센터", "WAVE번호", "배차계획번호", "오더번호", "오더순번", "차량번호", "차량기사", "출고문서번호", "출고문서순번", "상태", "자재번호"].map((h, i) => (
                    <th key={i} className={gridHead}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loaded && selectedRow ? (
                  <tr className={completed.includes(selectedRow.id) ? "bg-emerald-50 text-slate-400" : "bg-yellow-50"}>
                    <td className={gridCell}>1</td>
                    <td className={gridCell}><input type="checkbox" className="h-3.5 w-3.5 accent-[#F26522]" /></td>
                    <td className={gridCell}>WH01</td>
                    <td className={gridCell}>{selectedRow.wave}</td>
                    <td className={gridCell}>{selectedRow.plan}</td>
                    <td className={gridCell}>{selectedRow.orderNo}</td>
                    <td className={gridCell}>{selectedRow.seq}</td>
                    <td className={gridCell}>{selectedRow.vehicle}</td>
                    <td className={gridCell}>{selectedRow.driver}</td>
                    <td className={gridCell}>{selectedRow.doc}</td>
                    <td className={gridCell}>{selectedRow.docSeq}</td>
                    <td className={`${gridCell} font-black ${completed.includes(selectedRow.id) ? "text-emerald-600" : "text-slate-700"}`}>
                      {completed.includes(selectedRow.id) ? "완료" : "PCK"}
                    </td>
                    <td className={gridCell}>{selectedRow.item}</td>
                  </tr>
                ) : (
                  <tr>
                    <td colSpan={13} className="px-3 py-6 text-center text-sm text-slate-400">
                      {t(lang, "查询后点击行查看详细", "조회 후 행을 클릭하면 상세가 표시됩니다", "Load the list and click a row to see details")}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>

      {/* popup */}
      <AnimatePresence>
        {popup && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
            <motion.div initial={{ scale: 0.96, y: 8 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.97, opacity: 0 }} className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
              <div className="flex items-center gap-2">
                {popup.type === "warn" ? <AlertCircle size={20} className="text-amber-500" /> : <CheckCircle2 size={20} style={{ color: ORANGE }} />}
                <p className="font-black text-slate-800">{popup.type === "warn" ? t(lang, "提示", "알림", "Notice") : t(lang, "确认", "확인", "Confirm")}</p>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{popup.msg}</p>
              <div className="mt-5 flex justify-end gap-2">
                {popup.type === "warn" ? (
                  <button onClick={() => setPopup(null)} className="rounded-lg px-4 py-2 text-sm font-black text-white transition hover:opacity-90" style={{ background: ORANGE }}>
                    {t(lang, "确认", "확인", "OK")}
                  </button>
                ) : (
                  <>
                    <button onClick={() => setPopup(null)} className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-bold text-slate-600 transition hover:bg-slate-200">
                      {t(lang, "否", "아니오", "No")}
                    </button>
                    <button onClick={confirmComplete} className="rounded-lg px-4 py-2 text-sm font-black text-white transition hover:opacity-90" style={{ background: ORANGE }}>
                      {t(lang, "是", "예", "Yes")}
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------------- portal view ---------------- */
function PortalView({ lang, setLang, category, setCategory, query, setQuery, items, allItems, selected, setSelected, onOpenDetail, onOpenSimulator, notify, favs, onToggleFav, onNewDoc, onExportBackup, onImportBackup, sharedStatus, sharedUpdatedAt, onRefreshShared }) {
  const counts = useMemo(() => {
    const c = {};
    (allItems || []).forEach((x) => { c[x.category] = (c[x.category] || 0) + 1; });
    return c;
  }, [allItems]);
  const [langOpen, setLangOpen] = useState(false);
  const [favOnly, setFavOnly] = useState(false);
  const shownItems = favOnly ? items.filter((x) => (favs || []).includes(x.code)) : items;
  const activeCat = categories.find((c) => c.key === category);

  return (
    <div className="flex min-h-screen bg-[#F4F4F5]">
      <Sidebar lang={lang} category={category} setCategory={setCategory} counts={counts} />
      <div className="min-w-0 flex-1">
        {/* header */}
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-[#F4F4F5]/90 backdrop-blur">
          <div className="mx-auto max-w-[1400px] px-4 pb-4 pt-5 md:px-7">
            <div className="flex flex-wrap items-center gap-3">
              <div className="min-w-0">
                <p className="text-xs text-slate-400">{t(lang, "业务支援", "업무지원", "Support")} / {t(lang, "智能SOP", "스마트SOP", "Smart SOP")}</p>
                <h1 className="mt-0.5 text-2xl font-black tracking-tight text-slate-900 md:text-3xl">{t(lang, "智能SOP", "스마트SOP", "Smart SOP")}</h1>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-600 outline-none">
                  <option>{t(lang, "全部中心", "전체 센터", "All Centers")}</option>
                  <option>{t(lang, "密阳自动化中心", "밀양 자동화센터", "Miryang Auto Center")}</option>
                </select>
                <div className="relative">
                  <button onClick={() => setLangOpen((v) => !v)} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-700 transition hover:border-orange-200">
                    <Globe2 size={15} />
                    {languages.find((l) => l.key === lang)?.label}
                    <ChevronDown size={14} className={`transition ${langOpen ? "rotate-180" : ""}`} />
                  </button>
                  {langOpen && (
                    <div className="absolute right-0 top-11 z-40 w-40 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
                      {languages.map((l) => (
                        <button
                          key={l.key}
                          onClick={() => { setLang(l.key); setLangOpen(false); }}
                          className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-bold transition ${lang === l.key ? "bg-orange-50 text-orange-600" : "text-slate-600 hover:bg-slate-50"}`}
                        >
                          <Languages size={14} /> {l.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <button onClick={onExportBackup} title={t(lang, "导出本地文档 JSON 备份", "로컬 문서 JSON 백업 내보내기", "Export local docs JSON backup")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-600 transition hover:border-orange-200 hover:text-orange-600">
                  {t(lang, "备份", "백업", "Backup")}
                </button>
                <label title={t(lang, "导入 JSON 备份恢复", "JSON 백업 가져오기", "Import JSON backup")} className="cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-600 transition hover:border-orange-200 hover:text-orange-600">
                  {t(lang, "恢复", "복원", "Restore")}
                  <input type="file" accept="application/json" className="hidden" onChange={(e) => { onImportBackup(e.target.files && e.target.files[0]); e.target.value = ""; }} />
                </label>
                <button onClick={onRefreshShared} title={t(lang, "共享空间状态，点击刷新。共享发布的文档所有人可见；本地保存仅当前浏览器。", "공유 공간 상태, 클릭하여 새로고침. 공유 게시 문서는 모두 볼 수 있고 로컬 저장은 이 브라우저만.", "Shared space status — click to refresh. Shared docs are visible to everyone; local saves stay in this browser.")} className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-600 transition hover:border-orange-200 hover:text-orange-600">
                  <span className="h-2 w-2 rounded-full" style={{ background: sharedStatus === "online" ? "#16A34A" : sharedStatus === "loading" ? "#F59E0B" : "#CBD5E1" }} />
                  {sharedStatus === "online"
                    ? t(lang, "共享已连接", "공유 연결됨", "Shared online")
                    : sharedStatus === "loading"
                      ? t(lang, "共享连接中", "공유 연결 중", "Connecting")
                      : sharedStatus === "unconfigured"
                        ? t(lang, "共享未启用", "공유 미설정", "Shared off")
                        : t(lang, "共享离线·本地缓存", "공유 오프라인·로컬 캐시", "Offline · local cache")}
                </button>
                <button onClick={onNewDoc} className="rounded-lg border px-3.5 py-2 text-sm font-black transition hover:bg-orange-50" style={{ borderColor: ORANGE, color: ORANGE }}>
                  {t(lang, "登记文档", "문서 등록", "New Document")}
                </button>
              </div>
            </div>

            {/* search */}
            <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <Search size={18} className="shrink-0 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                placeholder={t(lang, "搜索标题·关键词·流程内容", "제목·키워드·절차 내용 검색", "Search titles, keywords, procedures")}
              />
              {query && (
                <button onClick={() => setQuery("")} className="text-slate-300 transition hover:text-slate-500"><X size={16} /></button>
              )}
            </div>

            {/* category tabs */}
            <div className="mt-3 flex flex-wrap items-center gap-1 overflow-x-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm">
              {categories.map((c) => (
                <button
                  key={c.key}
                  onClick={() => setCategory(c.key)}
                  className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-bold transition ${category === c.key ? "text-white" : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"}`}
                  style={category === c.key ? { background: ORANGE } : {}}
                >
                  {t(lang, c.zh, c.ko, c.en)}
                </button>
              ))}
              <span className="ml-auto hidden items-center gap-2 md:flex">
                <select className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-500 outline-none">
                  <option>{t(lang, "全部类型", "모든 유형", "All Types")}</option>
                </select>
                <select className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-500 outline-none">
                  <option>{t(lang, "最近修订", "최근 수정순", "Recently Revised")}</option>
                </select>
              </span>
            </div>
          </div>
        </header>

        {/* body */}
        <main className="mx-auto max-w-[1400px] px-4 py-5 md:px-7">
          <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
            {/* list */}
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
                <p className="text-sm font-black text-slate-800">
                  {t(lang, activeCat?.zh, activeCat?.ko, activeCat?.en)} <span className="ml-1 text-slate-400">{shownItems.length}</span>
                </p>
                <div className="flex items-center gap-3 text-xs font-bold text-slate-400">
                  <button onClick={() => setFavOnly(false)} className={favOnly ? "" : "text-slate-700 underline underline-offset-4"}>{t(lang, "全部文档", "전체 문서", "All")}</button>
                  <span className="hidden sm:inline">{t(lang, "最近浏览", "최근 열람", "Recent")}</span>
                  <button onClick={() => setFavOnly((v) => !v)} className={`hidden sm:inline ${favOnly ? "text-orange-600 underline underline-offset-4" : ""}`}>☆ {t(lang, "仅收藏", "즐겨찾기만", "Bookmarks")}</button>
                </div>
              </div>
              <div className="hidden grid-cols-[110px_1fr_110px_110px] gap-3 border-b border-slate-100 bg-slate-50 px-5 py-2.5 text-[11px] font-bold text-slate-400 md:grid">
                <span>{t(lang, "业务分类", "업무 분류", "Category")}</span>
                <span>{t(lang, "文档名", "문서명", "Document")}</span>
                <span>{t(lang, "适用中心", "적용 센터", "Center")}</span>
                <span>{t(lang, "修订日", "개정일", "Revised")}</span>
              </div>
              {shownItems.length === 0 && (
                <div className="px-5 py-14 text-center">
                  <ClipboardList size={28} className="mx-auto text-slate-300" />
                  <p className="mt-3 text-sm font-bold text-slate-500">{t(lang, "暂无登记的文档（准备中）", "등록된 문서가 없습니다 (준비 중)", "No documents yet (in preparation)")}</p>
                </div>
              )}
              {shownItems.map((item) => {
                const cat = categories.find((c) => c.key === item.category);
                const isSel = selected?.code === item.code;
                return (
                  <button
                    key={item.code}
                    onClick={() => setSelected(item)}
                    className={`grid w-full grid-cols-1 gap-1 border-b border-slate-50 px-5 py-4 text-left transition md:grid-cols-[110px_1fr_110px_110px] md:items-center md:gap-3 ${isSel ? "bg-orange-50/60" : "hover:bg-slate-50"}`}
                    style={isSel ? { boxShadow: `inset 3px 0 0 ${ORANGE}` } : {}}
                  >
                    <span className="text-xs font-semibold text-slate-400">{t(lang, cat?.zh, cat?.ko, cat?.en)}</span>
                    <span className="flex items-start gap-2.5">
                      <span role="button" title={t(lang, "收藏/取消收藏", "즐겨찾기 추가/제거", "Toggle bookmark")} onClick={(e) => { e.stopPropagation(); onToggleFav(item.code); }} className="mt-0.5 shrink-0 cursor-pointer">
                        <Star size={15} fill={(favs || []).includes(item.code) ? "currentColor" : "none"} className={(favs || []).includes(item.code) ? "text-orange-500" : "text-slate-300"} />
                      </span>
                      <span>
                        <span className="block text-sm font-black text-slate-800">
                          [{item.code}] {t(lang, item.titleZh, item.titleKo, item.titleEn || item.titleKo)}
                          {item.hasSimulator && (
                            <span className="ml-2 rounded-full px-2 py-0.5 text-[10px] font-black text-white" style={{ background: ORANGE }}>
                              {t(lang, "模拟器", "시뮬레이터", "Simulator")}
                            </span>
                          )}
                        </span>
                        <span className="mt-0.5 block text-[11px] font-bold" style={{ color: ORANGE }}>{t(lang, "修订", "개정", "Rev.")}</span>
                      </span>
                    </span>
                    <span className="text-xs text-slate-400">{t(lang, item.centerZh, item.centerKo, item.centerEn || item.centerKo)}</span>
                    <span className="text-xs text-slate-400">{item.revised}</span>
                  </button>
                );
              })}
              <div className="flex items-center justify-between px-5 py-3 text-xs text-slate-400">
                <span>{shownItems.length > 0 ? `1-${shownItems.length} / ${shownItems.length}` : "0 / 0"}</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-md text-[11px] font-black text-white" style={{ background: ORANGE }}>1</span>
              </div>
            </section>

            {/* briefing */}
            <div className="xl:sticky xl:top-5 xl:self-start">
              <BriefingPanel lang={lang} item={selected} allItems={allItems} onOpenDetail={(it) => onOpenDetail(it && it.code ? it : selected)} onOpenSimulator={onOpenSimulator} />
              <div className="mt-4 flex flex-wrap gap-1.5">
                {hotTags.map((tag) => (
                  <button key={tag} onClick={() => setQuery(tag)} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-500 transition hover:border-orange-200 hover:text-orange-600">
                    {tag}
                  </button>
                ))}
              </div>
              <p className="mt-4 flex items-center gap-1.5 text-[11px] text-slate-400">
                <Clock size={12} /> Miryang AutoOps Portal · {t(lang, "自动化仓库运营知识平台", "자동화 창고 운영 지식 플랫폼", "Automation Warehouse Knowledge Platform")}
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

/* ---------------- app root ---------------- */
export default function MiryangAutoOpsPortal() {
  const [lang, setLang] = useState("ko");
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(sopItems.find((x) => x.code === "GR01"));
  const [detailItem, setDetailItem] = useState(null);
  const [view, setView] = useState("portal");
  const [simItem, setSimItem] = useState(null);
  const [toast, setToast] = useState(null);
  const [favs, setFavs] = useState(() => loadLs(FAV_KEY, []));
  const [overrides, setOverrides] = useState(() => loadLs(OVERRIDE_KEY, {}));
  const [sharedOverrides, setSharedOverrides] = useState({});
  const [sharedStatus, setSharedStatus] = useState("loading"); // loading|online|offline|unconfigured
  const [sharedUpdatedAt, setSharedUpdatedAt] = useState(null);
  const refreshShared = async () => {
    try {
      const r = await fetchSharedDocs();
      setSharedOverrides(r.overrides || {});
      setSharedUpdatedAt(r.updatedAt || null);
      setSharedStatus(r.status);
      return r.status;
    } catch (e) {
      setSharedStatus("offline");
      return "offline";
    }
  };
  useEffect(() => { refreshShared(); }, []);
  const [editItem, setEditItem] = useState(null);
  const allItems = useMemo(() => applyOverrides(sopItems, { ...sharedOverrides, ...overrides }), [overrides, sharedOverrides]);
  useEffect(() => {
    if (selected) {
      const u = allItems.find((x) => x.code === selected.code);
      if (u && u !== selected) setSelected(u);
    }
    if (detailItem) {
      const u = allItems.find((x) => x.code === detailItem.code);
      if (u && u !== detailItem) setDetailItem(u);
    }
  }, [allItems]);

  const openSimulator = (item) => { setSimItem(item); setDetailItem(null); setView("simulator"); window.scrollTo(0, 0); };

  const toggleFav = (code) => {
    if (!code || typeof code !== "string") return;
    setFavs((prev) => {
      const next = prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code];
      saveLs(FAV_KEY, next);
      return next;
    });
  };
  const saveEdit = async (edited, mode) => {
    if (mode === "shared") {
      let code = "";
      try { code = window.sessionStorage.getItem(EDIT_CODE_KEY) || ""; } catch (e) {}
      if (!code) {
        code = window.prompt(t(lang, "请输入共享编辑码（向管理员索取；只保存在本次浏览器会话）", "공유 편집 코드를 입력하세요 (관리자에게 문의, 이번 세션에만 저장)", "Enter the shared edit code (ask the admin; kept for this browser session only)")) || "";
        if (!code) return false;
      }
      let r;
      try { r = await publishSharedDoc(edited, code); }
      catch (e) { r = { ok: false, reason: "network" }; }
      if (!r.ok) {
        if (r.reason === "bad-code") {
          try { window.sessionStorage.removeItem(EDIT_CODE_KEY); } catch (e) {}
          notify(t(lang, "共享发布失败：编辑码不正确", "공유 게시 실패: 편집 코드가 올바르지 않습니다", "Publish failed: wrong edit code"));
        } else if (r.reason === "unconfigured") {
          setSharedStatus("unconfigured");
          notify(t(lang, "共享发布未启用：需在 Netlify 设置 SOP_EDIT_CODE 环境变量", "공유 게시 미설정: Netlify에 SOP_EDIT_CODE 환경변수 설정 필요", "Shared publishing not enabled: set SOP_EDIT_CODE in Netlify"));
        } else {
          notify(t(lang, "共享发布失败：网络或服务器错误，未发布", "공유 게시 실패: 네트워크/서버 오류, 게시되지 않음", "Publish failed: network/server error, not published"));
        }
        return false;
      }
      try { window.sessionStorage.setItem(EDIT_CODE_KEY, code); } catch (e) {}
      if (r.overrides) setSharedOverrides(r.overrides);
      else setSharedOverrides((prev) => ({ ...prev, [edited.code]: edited }));
      setSharedUpdatedAt(r.updatedAt || new Date().toISOString());
      setSharedStatus("online");
      /* also cache locally so this browser works offline */
      const next = { ...overrides, [edited.code]: edited };
      if (saveLs(OVERRIDE_KEY, next)) setOverrides(next);
      setEditItem(null);
      if (edited.isNew) { setCategory(edited.category); setSelected(edited); }
      notify(t(lang, "共享发布成功，其他人打开网站即可看到", "공유 게시 완료 — 다른 사람도 볼 수 있습니다", "Published — others can now see it"));
      return true;
    }
    const next = { ...overrides, [edited.code]: edited };
    if (!saveLs(OVERRIDE_KEY, next)) return false;
    setOverrides(next);
    setEditItem(null);
    if (edited.isNew) {
      setCategory(edited.category);
      setSelected(edited);
    }
    notify(t(lang, "保存成功（本地保存，仅当前浏览器）", "저장 완료 (로컬 저장, 이 브라우저만)", "Saved locally (this browser only)"));
    return true;
  };
  /* JSON backup: export local overrides / import with duplicate check. */
  const exportBackup = () => {
    const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), overrides }, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "sop-portal-backup.json";
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const importBackup = (file) => {
    if (!file) return;
    file.text().then((txt) => {
      let data;
      try { data = JSON.parse(txt); } catch (e) {
        notify(t(lang, "导入失败：不是有效的 JSON 文件", "가져오기 실패: 유효한 JSON 파일이 아닙니다", "Import failed: not valid JSON"));
        return;
      }
      const incoming = data && data.overrides ? data.overrides : data;
      if (!incoming || typeof incoming !== "object") {
        notify(t(lang, "导入失败：文件格式不正确", "가져오기 실패: 파일 형식이 올바르지 않습니다", "Import failed: bad format"));
        return;
      }
      const codes = Object.keys(incoming);
      const dup = codes.filter((c) => overrides[c]);
      const msg = t(lang,
        `将导入 ${codes.length} 篇本地文档${dup.length ? `，其中 ${dup.length} 篇与现有重复并将被覆盖` : ""}。确定吗？`,
        `로컬 문서 ${codes.length}개를 가져옵니다${dup.length ? ` (${dup.length}개 중복, 덮어씀)` : ""}. 계속하시겠습니까?`,
        `Import ${codes.length} local docs${dup.length ? `, ${dup.length} duplicates will be overwritten` : ""}?`);
      if (!window.confirm(msg)) return;
      const next = { ...overrides, ...incoming };
      if (!saveLs(OVERRIDE_KEY, next)) {
        notify(t(lang, "导入失败：本地存储写入失败", "가져오기 실패: 로컬 저장소 쓰기 실패", "Import failed: storage write failed"));
        return;
      }
      setOverrides(next);
      notify(t(lang, `已导入 ${codes.length} 篇文档（本地）`, `문서 ${codes.length}개 가져오기 완료 (로컬)`, `Imported ${codes.length} docs (local)`));
    });
  };
  const resetEdit = (code) => {
    setOverrides((prev) => {
      const next = { ...prev };
      delete next[code];
      saveLs(OVERRIDE_KEY, next);
      return next;
    });
    setEditItem(null);
    notify(t(lang, "已恢复为原始版本", "원본으로 되돌렸습니다", "Reverted to original"));
  };

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allItems.filter((x) => {
      if (category !== "all" && x.category !== category) return false;
      if (!q) return true;
      const hay = [x.code, x.titleKo, x.titleZh, x.titleEn || "", x.descKo, x.descZh, x.descEn || "", ...(x.tags || [])].join(" ").toLowerCase();
      return hay.includes(q);
    });
  }, [category, query, allItems]);

  const changeCategory = (key) => {
    setCategory(key);
    const first = key === "all" ? allItems[0] : allItems.find((x) => x.category === key);
    if (first) setSelected(first);
  };

  return (
    <>
      {view === "portal" ? (
        <PortalView
          lang={lang}
          setLang={setLang}
          category={category}
          setCategory={changeCategory}
          query={query}
          setQuery={setQuery}
          items={items}
          allItems={allItems}
          selected={selected}
          setSelected={setSelected}
          onOpenDetail={setDetailItem}
          onOpenSimulator={openSimulator}
          notify={notify}
          favs={favs}
          onToggleFav={toggleFav}
          onNewDoc={() => setEditItem({ item: null, isNew: true })}
          onExportBackup={exportBackup}
          onImportBackup={importBackup}
          sharedStatus={sharedStatus}
          sharedUpdatedAt={sharedUpdatedAt}
          onRefreshShared={async () => {
            const st = await refreshShared();
            notify(st === "online"
              ? t(lang, "已刷新共享文档", "공유 문서를 새로고침했습니다", "Shared docs refreshed")
              : st === "unconfigured"
                ? t(lang, "共享空间未启用（Netlify 未设置 SOP_EDIT_CODE）", "공유 공간 미설정 (SOP_EDIT_CODE 필요)", "Shared space not enabled (SOP_EDIT_CODE not set)")
                : t(lang, "共享空间连接失败，当前显示本地缓存", "공유 공간 연결 실패, 로컬 캐시 표시 중", "Shared space unreachable — showing local cache"));
          }}
        />
      ) : (
        simItem && simItem.code === "WDL07" ? (
          <Simulator lang={lang} onBack={() => { setView("portal"); window.scrollTo(0, 0); }} notify={notify} />
        ) : (
          <GenericSimulator lang={lang} item={simItem} onBack={() => { setView("portal"); window.scrollTo(0, 0); }} notify={notify} />
        )
      )}

      <AnimatePresence>
        {detailItem && (
          <SopDetailModal
            lang={lang}
            item={detailItem}
            allItems={allItems}
            favs={favs}
            onToggleFav={toggleFav}
            onEdit={() => setEditItem({ item: detailItem, isNew: false })}
            isEdited={!!(overrides[detailItem.code] || sharedOverrides[detailItem.code])}
            onClose={() => setDetailItem(null)}
            onOpenSimulator={openSimulator}
            onSwitchItem={(r) => { setSelected(r); setDetailItem(r); }}
            notify={notify}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {editItem && (
          <SopEditModal
            lang={lang}
            item={editItem.item}
            isNew={editItem.isNew}
            allItems={allItems}
            hasOverride={!!(editItem.item && (overrides[editItem.item.code] || sharedOverrides[editItem.item.code]))}
            onClose={() => setEditItem(null)}
            onSave={saveEdit}
            onReset={resetEdit}
            notify={notify}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="fixed bottom-6 left-1/2 z-[90] flex -translate-x-1/2 items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-sm font-bold text-white shadow-xl"
          >
            <CheckCircle2 size={15} className="text-emerald-400" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
