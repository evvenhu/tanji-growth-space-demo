export const roles = [
  { id: "student", label: "学生端" },
  { id: "teacher", label: "教师端" },
  { id: "manager", label: "管理端" },
  { id: "parent", label: "家长端" },
];

export const students = {
  lin: {
    id: "lin",
    name: "林知夏",
    initials: "林",
    className: "高一（3）班",
    phase: "方向探索阶段",
    phaseProgress: 68,
    phaseHint: "已完成 2 个方向比较，还差 1 次深度体验",
    confidence: 76,
    dimensions: [78, 72, 85, 64, 70, 61],
    topTraits: ["同理心", "表达", "社会价值"],
    evidenceCount: 36,
    completedActions: 7,
    activeDirections: 3,
    latestEvidence: [
      { type: "作品", title: "完成公共健康传播海报", time: "今天 15:40", weight: "高" },
      { type: "反馈", title: "医学访谈任务后选择继续探索", time: "昨天 20:18", weight: "中" },
      { type: "课程", title: "完成《职业中的同理心》互动课", time: "7 月 16 日", weight: "中" },
    ],
  },
  zhou: {
    id: "zhou",
    name: "周昊",
    initials: "周",
    className: "高一（3）班",
    phase: "能力验证阶段",
    phaseProgress: 54,
    phaseHint: "工程方向证据充分，建议补充一次协作型任务",
    confidence: 71,
    dimensions: [69, 84, 61, 73, 76, 58],
    topTraits: ["空间推理", "动手实践", "问题拆解"],
    evidenceCount: 29,
    completedActions: 5,
    activeDirections: 2,
    latestEvidence: [
      { type: "项目", title: "机器人路径规划任务评分 82", time: "今天 09:25", weight: "高" },
      { type: "反馈", title: "希望了解智能制造真实岗位", time: "7 月 17 日", weight: "中" },
      { type: "教师", title: "物理实验中主动承担调试", time: "7 月 15 日", weight: "高" },
    ],
  },
};

export const initialTasks = [
  {
    id: 1,
    title: "完成一次医患沟通情境模拟",
    meta: "医学健康 · 深度体验",
    due: "7 月 22 日 20:00",
    status: "doing",
    progress: 45,
  },
  {
    id: 2,
    title: "采访一位设计从业者并记录三个意外发现",
    meta: "艺术设计 · 职业访谈",
    due: "7 月 24 日 18:00",
    status: "todo",
    progress: 0,
  },
  {
    id: 3,
    title: "复盘公共健康海报：我最投入的环节是什么",
    meta: "行动反馈 · 证据沉淀",
    due: "今天 21:00",
    status: "feedback",
    progress: 100,
  },
];

export const opportunities = [
  {
    id: "health",
    title: "校园健康传播挑战",
    type: "项目实践",
    duration: "2 周",
    match: 91,
    color: "teal",
    reason: "匹配你的同理心、表达优势，并能验证医学兴趣是否来自真实任务。",
    tags: ["真实作品", "导师反馈"],
  },
  {
    id: "service",
    title: "服务设计体验营",
    type: "互动课程",
    duration: "90 分钟",
    match: 86,
    color: "coral",
    reason: "同时连接设计兴趣与社会价值，适合用来比较两个方向。",
    tags: ["低门槛", "可对比"],
  },
  {
    id: "lab",
    title: "工程实验室开放日",
    type: "线下活动",
    duration: "半天",
    match: 72,
    color: "blue",
    reason: "作为反向探索，帮助避免只在熟悉方向里循环确认。",
    tags: ["拓宽视野", "安全审核"],
  },
];

export const teacherAlerts = [
  {
    id: 1,
    student: "陈思语",
    className: "高一（2）班",
    level: "urgent",
    title: "连续两次反馈“遇到困难”",
    detail: "任务压力与自我否定信号同时出现，AI 已提供基础支持。",
    sla: "2 小时内",
  },
  {
    id: 2,
    student: "周昊",
    className: "高一（3）班",
    level: "attention",
    title: "方向证据较单一",
    detail: "近 30 天证据集中于工程技术，建议安排一次协作型探索。",
    sla: "本周内",
  },
  {
    id: 3,
    student: "许安然",
    className: "高一（1）班",
    level: "normal",
    title: "阶段成长证据包待审核",
    detail: "已完成两个方向比较和一次深度体验，可进入教师复盘。",
    sla: "3 天内",
  },
];

export const managerMetrics = [
  { label: "有效成长闭环率", value: "48.6%", delta: "+6.2%", tone: "teal" },
  { label: "行动反馈闭环率", value: "72.4%", delta: "+4.8%", tone: "blue" },
  { label: "教师预警按时处理", value: "96.1%", delta: "+1.3%", tone: "green" },
  { label: "资源新鲜度", value: "91.8%", delta: "-0.7%", tone: "orange" },
];

export const classRows = [
  { className: "高一（1）班", active: 92, closure: 54, actions: 126, alerts: 2 },
  { className: "高一（2）班", active: 86, closure: 43, actions: 108, alerts: 5 },
  { className: "高一（3）班", active: 90, closure: 51, actions: 119, alerts: 3 },
  { className: "高一（4）班", active: 79, closure: 38, actions: 97, alerts: 4 },
];

export const parentReport = {
  student: "林知夏",
  period: "7 月成长周报",
  summary: "本周，知夏从“觉得医学有意义”走到了第一次真实任务验证。她在健康传播项目中表现出较强的同理心和表达投入，但对高压力工作环境仍有顾虑。",
  changes: [
    { label: "主动探索", value: "+12", note: "自主选择并安排了 2 个行动" },
    { label: "方向清晰度", value: "+8", note: "能说清医学与设计的差异" },
    { label: "求助意愿", value: "+5", note: "遇到困难时主动说明原因" },
  ],
  support: [
    "可以问她：这次任务中，哪一刻让你最有成就感？",
    "本周不需要继续追加课程，先留出完成医患沟通模拟的时间。",
    "避免直接追问“最终选什么”，先肯定她愿意真实尝试。",
  ],
};

export const feishuMappings = [
  { label: "对话入口", value: "Aily 智能伙伴", status: "可接入" },
  { label: "学生行动", value: "Task v2", status: "可接入" },
  { label: "结构化数据", value: "多维表格 Base", status: "可接入" },
  { label: "主动交互", value: "飞书消息卡片", status: "可接入" },
  { label: "角色权限", value: "组织架构 + 应用权限", status: "需租户" },
  { label: "高频事件层", value: "独立业务服务", status: "需开发" },
];
