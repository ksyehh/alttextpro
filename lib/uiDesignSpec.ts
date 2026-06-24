/**
 * 从 UI.md 提取的核心设计规范，供 /ui 预览页展示。
 * 修改 UI.md 时请同步更新此文件。
 */

export const designPrinciples = [
  {
    title: "简洁",
    items: [
      "每屏只突出一个主操作",
      "避免装饰性元素；仅用 Tailwind 工具类",
      "信息分层：标题 → 说明 → 操作 → 反馈",
    ],
  },
  {
    title: "一致性",
    items: [
      "全站共用 layout 背景与 HeaderBar",
      "相同语义元素使用相同 Tailwind 类组合",
      "圆角统一：rounded-lg（按钮/输入框）、rounded-xl（卡片/面板）",
    ],
  },
  {
    title: "可读性优先",
    items: [
      "正文 text-sm，辅助信息 text-xs",
      "表单必有 label；错误信息 role=\"alert\"",
      "关键信息用 font-semibold 强调",
    ],
  },
  {
    title: "SaaS 产品感",
    items: [
      "白/浅蓝背景 + 蓝色主色 + 卡片式信息区",
      "导航清晰：Logo、定价、登录/账户入口固定在顶栏",
      "主操作用 Primary，次要跳转用 Secondary",
    ],
  },
] as const;

export const colorTokens = {
  primary: [
    { label: "主按钮背景", classes: "bg-blue-600" },
    { label: "主按钮悬停", classes: "hover:bg-blue-500" },
    { label: "强调按钮（浅底）", classes: "bg-blue-50 text-blue-700 border-blue-200" },
    { label: "输入框聚焦", classes: "focus:border-blue-500 focus:ring-2 focus:ring-blue-500/40" },
  ],
  background: [
    { label: "页面背景", classes: "bg-gradient-to-br from-blue-50 via-white to-blue-100/80", preview: "bg-gradient-to-br from-blue-50 via-white to-blue-100/80 dark:from-blue-950/40 dark:via-black dark:to-blue-900/30" },
    { label: "顶栏", classes: "bg-white/80 backdrop-blur-sm", preview: "bg-white/80 backdrop-blur-sm dark:bg-zinc-950/80" },
    { label: "卡片/面板", classes: "bg-white", preview: "bg-white dark:bg-zinc-900" },
    { label: "上传区/浅底区块", classes: "bg-zinc-100/50", preview: "bg-zinc-100/50 dark:bg-zinc-900/50" },
  ] as { label: string; classes: string; preview: string }[],
  text: [
    { label: "标题", classes: "text-zinc-900 dark:text-zinc-50", sample: "页面主标题" },
    { label: "正文", classes: "text-zinc-600 dark:text-zinc-300", sample: "段落说明文字" },
    { label: "次要/说明", classes: "text-zinc-500 dark:text-zinc-400", sample: "辅助提示信息" },
    { label: "禁用/占位", classes: "text-zinc-400 dark:text-zinc-500", sample: "占位符文字" },
    { label: "主色文字", classes: "text-blue-700 dark:text-blue-300", sample: "链接式强调" },
  ],
  border: [
    { label: "默认边框", classes: "border-zinc-200 dark:border-zinc-700" },
    { label: "顶栏分隔", classes: "border-zinc-200 dark:border-zinc-800" },
    { label: "虚线上传区", classes: "border-dashed border-zinc-300 dark:border-zinc-600" },
    { label: "悬停加强", classes: "hover:border-zinc-400 dark:hover:border-zinc-500" },
  ],
  status: [
    { label: "Success", border: "border-green-200 dark:border-green-800", bg: "bg-green-50 dark:bg-green-950/60", text: "text-green-700 dark:text-green-300" },
    { label: "Error", border: "border-red-200 dark:border-red-800", bg: "bg-red-50 dark:bg-red-950/50", text: "text-red-700 dark:text-red-300" },
    { label: "Warning", border: "border-amber-200 dark:border-amber-800", bg: "bg-amber-50 dark:bg-amber-950/50", text: "text-amber-700 dark:text-amber-300" },
  ],
} as const;

export const typographyScale = [
  { name: "H1", classes: "text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50", sample: "页面主标题", usage: "首页、定价、Dashboard、登录页" },
  { name: "H2", classes: "text-base font-semibold text-zinc-900 dark:text-zinc-50", sample: "卡片标题", usage: "卡片标题、弹窗标题、区块标题" },
  { name: "Body", classes: "text-sm text-zinc-600 dark:text-zinc-300", sample: "段落说明、表单标签、按钮文字", usage: "段落说明、列表内容" },
  { name: "Small", classes: "text-xs text-zinc-500 dark:text-zinc-400", sample: "顶栏状态、辅助提示", usage: "表单 hint、时间戳" },
  { name: "Label", classes: "text-sm font-medium text-zinc-700 dark:text-zinc-300", sample: "表单标签", usage: "表单 label" },
  { name: "Data", classes: "text-sm font-semibold text-zinc-700 dark:text-zinc-200", sample: "1,250 点数", usage: "点数余额等数据强调" },
] as const;

export const spacingTokens = [
  { token: "4px", classes: "gap-1 / p-1", usage: "极小间隙（标签内）" },
  { token: "8px", classes: "gap-2 / p-2 / mt-2", usage: "标题与正文、错误提示间距" },
  { token: "12px", classes: "gap-3 / p-3", usage: "按钮组、表单项内部" },
  { token: "16px", classes: "gap-4 / p-4", usage: "卡片网格、Alert 内边距" },
  { token: "24px", classes: "gap-6 / space-y-6 / p-6", usage: "页面区块之间、表单卡片内边距" },
  { token: "40px", classes: "py-10", usage: "页面上下留白" },
] as const;

export const layoutContainers = [
  { name: "工具页", classes: "w-full max-w-lg space-y-6", scene: "首页 — 单列、以操作为中心" },
  { name: "表单页", classes: "max-w-md", scene: "登录 — 认证表单" },
  { name: "内容页", classes: "mx-auto max-w-2xl flex flex-col gap-6 px-4 py-10", scene: "定价、Dashboard — 说明 + 卡片网格" },
] as const;

export const cardClasses =
  "rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900";

export const componentSpecs = {
  buttonPrimary:
    "rounded-lg px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 transition-colors",
  buttonSecondaryAccent:
    "rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300 dark:hover:bg-blue-950/70",
  buttonSecondaryNeutral:
    "rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800",
  buttonDisabled:
    "cursor-not-allowed bg-zinc-400 opacity-60 dark:bg-zinc-600",
  input:
    "w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100",
  badgeNeutral:
    "inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-600",
  badgeSuccess:
    "inline-flex items-center rounded-lg border border-green-200 bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700",
  badgeWarning:
    "inline-flex items-center rounded-lg border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700",
} as const;
