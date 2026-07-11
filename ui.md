## 产品定性

- **产品类型**：工具型 SaaS，专注于 AI 图像描述生成（Alt Text）
- **设计风格**：简洁、专业、克制，以内容为核心
- **参考产品**：Vercel、Linear
- **核心原则**：减少视觉噪音，突出功能入口，提供清晰的操作反馈
- **组件库**：禁止自己写基础组件，所有组件必须从组件库shadcn引用


---

## 色彩

### 色彩角色

| 角色 | Tailwind 类名 | 用途 |
|------|--------------|------|
| 页面背景 | `bg-zinc-50`（浅色）/ `bg-zinc-950`（深色） | 页面最底层背景色 |
| 浅蓝色背景 | `bg-blue-50`（浅色）/ `bg-blue-950/30`（深色） | 区块交替背景，增加视觉层次 |
| 卡片背景 | `bg-white`（浅色）/ `bg-zinc-900`（深色） | 组件容器背景，与页面背景形成层次 |
| 边框 | `border-zinc-200`（浅色）/ `border-zinc-800`（深色） | 分隔元素、定义边界 |
| 正文 | `text-zinc-900`（浅色）/ `text-zinc-100`（深色） | 主要内容文字，最高对比度 |
| 辅助文字 | `text-zinc-500`（浅色）/ `text-zinc-400`（深色） | 标签、占位符、次要说明 |
| 主色 | `text-blue-600`（浅色）/ `text-blue-500`（深色） | 品牌色，用于按钮、链接、强调元素 |

### 主色变体

| 用途 | Tailwind 类名 |
|------|--------------|
| 主色 | `bg-blue-600` / `text-blue-600` |
| 主色悬停 | `bg-blue-700` / `hover:bg-blue-700` |
| 主色禁用 | `bg-blue-400` / `opacity-50` |
| 主色边框 | `border-blue-600` |
| 主色浅背景 | `bg-blue-50` |

### 状态色彩

| 状态 | Tailwind 类名 |
|------|--------------|
| 成功 | `text-green-600` / `bg-green-50` |
| 警告 | `text-amber-600` / `bg-amber-50` |
| 错误 | `text-red-600` / `bg-red-50` |
| 信息 | `text-blue-600` / `bg-blue-50` |

---

## 字体层级

### 层级结构

| 层级 | 样式组合 | 字号 | 行高 | 用途 |
|------|---------|------|------|------|
| 标题 0 | `text-5xl font-bold tracking-tight` | 2.5rem | 1.2 | Hero 及重要区块主标题 |
| 标题 1 | `text-2xl font-semibold tracking-tight` | 1.5rem | 1.25 | 页面主标题、Hero 区域 |
| 标题 2 | `text-xl font-semibold tracking-tight` | 1.25rem | 1.3 | 区块标题、卡片标题 |
| 标题 3 | `text-lg font-semibold` | 1.125rem | 1.4 | 子标题、表单标题 |
| 正文 | `text-base font-normal leading-relaxed` | 1rem | 1.6 | 主要内容、描述文字 |
| 辅助说明 | `text-sm font-normal` | 0.875rem | 1.5 | 标签、占位符、帮助文字 |
| 小字 | `text-xs font-medium` | 0.75rem | 1.5 | 时间戳、状态标签 |

### 字体权重

- **粗体**：`font-semibold`（600）— 用于标题和重要操作按钮
- **常规**：`font-normal`（400）— 用于正文和辅助文字
- **中等**：`font-medium`（500）— 用于按钮文字和标签

---

## 间距

### 组件内间距（Padding）

| 场景 | Tailwind 类名 |
|------|--------------|
| 紧凑按钮 | `px-3 py-1.5` |
| 标准按钮 | `px-4 py-2` |
| 输入框 | `px-3 py-2` |
| 卡片内边距 | `p-4` |
| 对话框内边距 | `p-6` |

### 组件间间距（Margin）

| 场景 | Tailwind 类名 |
|------|--------------|
| 按钮组 | `gap-2` |
| 表单元素 | `space-y-3` |
| 卡片列表 | `gap-3` |
| 行内元素 | `gap-2` |

### 区块间间距

| 场景 | Tailwind 类名 |
|------|--------------|
| 页面区块 | `space-y-8` |
| 小节间隔 | `space-y-6` |
| 内容组 | `space-y-4` |

### 页面容器

| 场景 | Tailwind 类名 |
|------|--------------|
| 页面最大宽度 | `max-w-6xl mx-auto` |
| 页面内边距 | `px-2 sm:px-3 lg:px-4` |
| 侧边栏宽度 | `w-64` |

---

## 圆角

| 组件类型 | Tailwind 类名 | 用途 |
|---------|--------------|------|
| 按钮、输入框 | `rounded-md` | 表单控件、操作按钮 |
| 卡片 | `rounded-lg` | 内容容器、数据卡片 |
| 对话框 | `rounded-xl` | 弹窗、模态框 |
| 上传框 | `rounded-xl` | 文件上传区域 |
| 标签 | `rounded-full` | 状态标签、徽章 |

---

## 其他事项

### 阴影

| 场景 | Tailwind 类名 |
|------|--------------|
| 卡片悬浮 | `shadow-sm hover:shadow-md` |
| 对话框 | `shadow-lg` |
| 下拉菜单 | `shadow-lg` |

### 过渡动画

| 场景 | Tailwind 类名 |
|------|--------------|
| 按钮交互 | `transition-colors duration-200` |
| 卡片悬浮 | `transition-shadow duration-200` |
| 表单焦点 | `transition-all duration-200` |

### 交互状态

| 状态 | Tailwind 类名 |
|------|--------------|
| 悬停 | `hover:opacity-90` |
| 焦点 | `focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2` |
| 禁用 | `opacity-50 cursor-not-allowed` |

### 布局模式

| 模式 | Tailwind 类名 |
|------|--------------|
| 弹性布局 | `flex items-center justify-between` |
| 网格布局 | `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3` |
| 响应式断点 | `sm:` / `md:` / `lg:` / `xl:` |

### 图标规范

| 场景 | Tailwind 类名 |
|------|--------------|
| 行内图标 | `w-4 h-4` |
| 按钮图标 | `w-4 h-4` |
| 卡片图标 | `w-5 h-5` |
| 导航图标 | `w-5 h-5` |

### 对比度要求

- 正文与背景：≥ 4.5:1（WCAG AA 级）
- 大文本（18pt+）与背景：≥ 3:1
- 按钮文字与背景：≥ 4.5:1