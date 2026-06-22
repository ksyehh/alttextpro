# AltTextPro UI Design System

> 轻量级设计系统，供开发者与 Cursor 统一后续页面开发。技术栈：Tailwind CSS 4 + Geist Sans。

---

## 1. Design Principles（设计原则）

### 简洁
- 每屏只突出一个主操作（如首页「生成 Alt Text」、定价页「订阅/购买」）。
- 避免装饰性元素；不引入额外 UI 库，仅用 Tailwind 工具类。
- 信息分层：标题 → 说明 → 操作 → 反馈，不堆叠无关模块。

### 一致性
- 全站共用 `layout.tsx` 中的页面背景与 `HeaderBar`，子页面不再重复定义背景渐变。
- 相同语义的元素使用相同 Tailwind 类组合（见下文组件规范）。
- 圆角统一：`rounded-lg`（按钮/输入框）、`rounded-xl`（卡片/面板）。

### 可读性优先
- 正文默认 `text-sm`，辅助信息 `text-xs`；行高与对比度以 zinc 色系保证深浅模式均可读。
- 表单必有 `label`；错误信息使用 `role="alert"`。
- 数字、状态等关键信息用 `font-semibold` 强调，不用颜色 alone 传达含义。

### SaaS 产品感
- 专业、可信、轻量：白/浅蓝背景 + 蓝色主色 + 卡片式信息区。
- 导航清晰：Logo、定价、登录/账户入口固定在顶栏。
- 付费与账户相关操作使用 Primary 按钮；次要跳转使用 Secondary。

---

## 2. Color System（颜色系统）

所有颜色使用 Tailwind 默认色板，不自定义 CSS 变量（除 `globals.css` 中已有的 background/foreground）。

### Primary Color（主色）
| 用途 | Tailwind 类 |
|------|-------------|
| 主按钮背景 | `bg-blue-600` |
| 主按钮悬停 | `hover:bg-blue-500` |
| 强调按钮（浅底） | `bg-blue-50 text-blue-700 border-blue-200` |
| 强调按钮悬停 | `hover:bg-blue-100` |
| 输入框聚焦 | `focus:border-blue-500 focus:ring-2 focus:ring-blue-500/40` |
| 深色模式主色 | `dark:bg-blue-600 dark:hover:bg-blue-500` |
| 深色模式强调按钮 | `dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-900 dark:hover:bg-blue-950/70` |

### Background Color（背景）
| 用途 | Tailwind 类 |
|------|-------------|
| 页面背景（全局，仅在 layout） | `bg-gradient-to-br from-blue-50 via-white to-blue-100/80` |
| 深色模式页面背景 | `dark:from-blue-950/40 dark:via-black dark:to-blue-900/30` |
| 顶栏 | `bg-white/80 backdrop-blur-sm` / `dark:bg-zinc-950/80` |
| 卡片/面板 | `bg-white` / `dark:bg-zinc-900` |
| 上传区/浅底区块 | `bg-zinc-100/50` / `dark:bg-zinc-900/50` |

### Text Color（文字）
| 层级 | Tailwind 类 |
|------|-------------|
| 标题 | `text-zinc-900` / `dark:text-zinc-50` |
| 正文 | `text-zinc-600` / `dark:text-zinc-300` |
| 次要/说明 | `text-zinc-500` / `dark:text-zinc-400` |
| 禁用/占位 | `text-zinc-400` / `dark:text-zinc-500` |
| 主色文字（链接式强调） | `text-blue-700` / `dark:text-blue-300` |

### Border Color（边框）
| 用途 | Tailwind 类 |
|------|-------------|
| 默认边框 | `border-zinc-200` / `dark:border-zinc-700` |
| 顶栏分隔 | `border-zinc-200` / `dark:border-zinc-800` |
| 虚线上传区 | `border-dashed border-zinc-300` / `dark:border-zinc-600` |
| 悬停加强 | `hover:border-zinc-400` / `dark:hover:border-zinc-500` |

### 状态色
| 状态 | 边框 | 背景 | 文字 |
|------|------|------|------|
| Success | `border-green-200` / `dark:border-green-800` | `bg-green-50` / `dark:bg-green-950/60` | `text-green-700` / `dark:text-green-300` |
| Error | `border-red-200` / `dark:border-red-800` | `bg-red-50` / `dark:bg-red-950/50` | `text-red-700` / `dark:text-red-300` |
| Warning | `border-amber-200` / `dark:border-amber-800` | `bg-amber-50` / `dark:bg-amber-950/50` | `text-amber-700` / `dark:text-amber-300` |

---

## 3. Typography（字体系统）

字体：Geist Sans（`font-sans`，通过 layout 注入）。全局 `antialiased`。

| 层级 | Tailwind 类 | 使用场景 |
|------|-------------|----------|
| **H1** | `text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50` | 页面主标题（首页、定价、Dashboard、登录页） |
| **H2** | `text-base font-semibold text-zinc-900 dark:text-zinc-50` | 卡片标题、弹窗标题、区块标题 |
| **Body** | `text-sm text-zinc-600 dark:text-zinc-300` | 段落说明、表单标签、列表内容、按钮文字 |
| **Small** | `text-xs text-zinc-500 dark:text-zinc-400` | 顶栏状态、辅助提示、表单 hint、时间戳 |

补充：
- 表单 `label` 使用 Body 级别但颜色改为 `text-zinc-700 dark:text-zinc-300`，加 `font-medium`。
- 数据强调（如点数余额）在 Body 上叠加 `font-semibold text-zinc-700 dark:text-zinc-200`。

---

## 4. Layout System（布局规范）

### 页面最大宽度
| 页面类型 | 容器类 | 场景 |
|----------|--------|------|
| 工具页（首页） | `max-w-lg` | 单列、以操作为中心 |
| 表单页（登录） | `max-w-md` | 认证表单 |
| 内容页（定价、Dashboard） | `max-w-2xl` | 说明 + 卡片网格 |

所有页面内容区统一：`mx-auto px-4 py-10`（首页垂直居中除外，用 `flex min-h-[calc(100vh-顶栏高度)] items-center justify-center`）。

### 间距规则（8px 体系 / Tailwind 默认）
| Token | Tailwind | 用途 |
|-------|----------|------|
| 4px | `gap-1` `p-1` | 极小间隙（标签内） |
| 8px | `gap-2` `p-2` `mt-2` | 标题与正文、错误提示间距 |
| 12px | `gap-3` `p-3` | 按钮组、表单项内部 |
| 16px | `gap-4` `p-4` | 卡片网格、Alert 内边距 |
| 24px | `gap-6` `space-y-6` `p-6` | 页面区块之间、表单卡片内边距 |
| 40px | `py-10` | 页面上下留白 |

页面内区块纵向间距优先用 `space-y-6` 或 `flex flex-col gap-6`；卡片网格用 `grid gap-4 md:grid-cols-2`。

### Card 布局规范
- 容器：`rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900`
- 结构：H2 标题 → `mt-1` 或 `mt-2` 正文说明 → `mt-4` 操作按钮
- 多卡并列：外层 `grid gap-4 md:grid-cols-2`，移动端单列
- 不嵌套超过 2 层卡片

---

## 5. Components（核心组件规范）

### Button

#### Primary
- **样式特点**：`rounded-lg px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 transition-colors`；全宽场景加 `w-full`；禁用态 `cursor-not-allowed bg-zinc-400 opacity-60 dark:bg-zinc-600`。
- **使用场景**：页面主 CTA（生成 Alt Text、注册、订阅、购买、确认支付）。

#### Secondary
- **样式特点（浅底强调）**：`rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300 dark:hover:bg-blue-950/70`
- **样式特点（白底中性）**：`rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800`
- **使用场景**：次要操作（返回首页、登录入口、查看 Dashboard）；顶栏小按钮可用 `px-3 py-1 text-xs` 尺寸。

### Input
- **样式特点**：`w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100`；只读文本域同上，加 `p-3`。
- **使用场景**：邮箱、密码、只读 Alt Text 结果。必须搭配 `label`（`block text-sm font-medium`）和 `placeholder`。

### Card
- **样式特点**：见 Layout Card 规范；可选 `shadow-sm`；认证页整页卡片可加 `bg-white/70 backdrop-blur-sm dark:bg-zinc-900/70`。
- **使用场景**：定价方案、账户信息、Dashboard 数据展示、登录表单容器。

### Badge
- **样式特点**：`inline-flex items-center rounded-lg border px-2 py-0.5 text-xs font-medium`；默认中性 `border-zinc-200 bg-zinc-100 text-zinc-600`；成功 `border-green-200 bg-green-50 text-green-700`；警告 `border-amber-200 bg-amber-50 text-amber-700`。
- **使用场景**：订阅状态（已订阅/未订阅）、点数类型标签、功能标签；顶栏已有小按钮风格时可不单独使用 Badge。

### Alert（反馈区块，非独立组件库）
- **样式特点**：`rounded-lg border p-3 text-sm` + 对应状态色；可含 Secondary 按钮作为后续操作。
- **使用场景**：内联错误、成功提示、需用户注意的说明（如邮箱验证成功）。

---

## 6. Interaction Rules（交互规范）

### Loading 状态
- 按钮：文案改为「…中」形式（如 `生成中…`、`注册中…`、`正在加载点数信息…`），同时 `disabled` + 禁用样式。
- 页面级：使用 Small 文字 `text-sm text-zinc-500 dark:text-zinc-400`，如「正在加载登录状态…」。
- 支付轮询：在弹窗内用 Small 文字显示「正在确认支付结果…」，不阻断整个页面。
- 不上骨架屏；微 SaaS 保持轻量，优先文字反馈。

### Empty 状态
- 结构：H1 或 H2 + Body 说明 + Secondary 按钮（引导操作）。
- 示例：未登录访问 Dashboard → 说明文字 +「去登录 / 注册」按钮。
- 上传区空态：居中 Small 文字「点击或拖拽图片到此处上传」+ 格式说明。

### Error 状态
- 表单/操作错误：Alert 红色样式，`role="alert"`，文案具体可操作（如「免费点数已用完」+ 跳转定价链接）。
- 字段级错误：可复用 Alert 或 `text-xs text-red-600 dark:text-red-400` 置于字段下方。
- 支付/网络错误：简短说明 + 允许用户重试，不暴露技术细节。

### Success 反馈
- **内联成功**（当前默认）：Alert 绿色样式，用于注册成功、邮箱验证成功、登录成功等需用户阅读的信息。
- **轻量成功**（复制等即时操作）：按钮文案临时变为「已复制」，2 秒后恢复；无需 Alert。
- **Toast**（后续统一）：页面右上角固定 `fixed top-4 right-4 z-50`，绿色 Alert 样式，3 秒自动消失；用于非阻塞的成功提示（支付成功跳转前、设置保存等）。尚未实现时，继续用内联 Alert。

### 弹窗（Modal）
- 遮罩：`fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4`
- 内容：`max-w-md rounded-xl border border-zinc-200 bg-white p-6 shadow-lg dark:border-zinc-700 dark:bg-zinc-900`
- 底部按钮：Secondary（关闭）+ Primary（主操作），`flex gap-2 mt-4`

### 通用交互
- 所有可点击元素加 `transition-colors`。
- 悬停仅改变背景/边框色，不使用缩放动画。
- 支持系统深色模式（`dark:` 前缀与浅色成对出现）。

---

## 附录：页面模板速查

```
内容页容器: mx-auto max-w-2xl flex flex-col gap-6 px-4 py-10
工具页容器: w-full max-w-lg space-y-6
页面标题:   text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50
页面说明:   text-sm text-zinc-600 dark:text-zinc-300
```

> 开发或 Cursor 生成页面时，先选容器宽度，再套用组件规范中的 Tailwind 类组合，避免引入新的色值或圆角尺寸。
