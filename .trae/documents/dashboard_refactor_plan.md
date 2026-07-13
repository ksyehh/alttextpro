# Dashboard 页面重构计划

## 项目调研结论

### 设计规范 (ui.md)
- **色彩**：页面背景 `bg-zinc-50`，卡片背景 `bg-white`，正文 `text-zinc-900`，辅助文字 `text-zinc-500`，主色 `text-blue-600`
- **字体层级**：标题1 `text-2xl font-semibold`，标题2 `text-xl font-semibold`，标题3 `text-lg font-semibold`，正文 `text-base`
- **间距**：卡片内边距 `p-4`，页面容器 `max-w-6xl mx-auto px-2 sm:px-3 lg:px-4`
- **圆角**：卡片 `rounded-lg`，按钮 `rounded-md`，标签 `rounded-full`
- **阴影**：卡片 `shadow-sm hover:shadow-md`

### 现有组件
- shadcn/ui：Card, CardContent, Badge, Button
- 图标：lucide-react

### 数据来源
- `user_credits` 表：subscription_credits_remaining, permanent_credits, subscription_period_ends_at
- `user` 对象：email, created_at

## 文件结构

```
components/dashboard/
├── Welcome.tsx          # 欢迎区组件
├── StatsCards.tsx       # 数据概览组件
├── QuickActions.tsx     # 快捷操作组件
├── AccountInformation.tsx  # 账户信息组件
└── useUserCredits.ts    # 用户数据 hooks

app/dashboard/
└── page.tsx             # 主页面（仅负责引入和排列组件）
```

## 修改步骤

### Step 1: 创建数据 Hooks
- 文件：`components/dashboard/useUserCredits.ts`
- 功能：封装 user_credits 数据获取逻辑
- 复用现有 supabase 查询逻辑

### Step 2: 创建 Welcome 组件
- 文件：`components/dashboard/Welcome.tsx`
- 内容：标题、副标题、Go to Homepage 按钮
- 样式：左对齐布局，按钮使用 shadcn/ui Button 组件

### Step 3: 创建 StatsCards 组件
- 文件：`components/dashboard/StatsCards.tsx`
- 内容：四张卡片（Subscription Credits, Lifetime Credits, Current Plan, Subscription）
- 样式：PC 四列 `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`，统一圆角、阴影、尺寸

### Step 4: 创建 QuickActions 组件
- 文件：`components/dashboard/QuickActions.tsx`
- 内容：三个快捷操作卡片（Generate Alt Text, Upgrade Plan, Account Settings）
- 样式：PC 三列 `grid grid-cols-1 md:grid-cols-3`，统一高度，Hover 效果

### Step 5: 创建 AccountInformation 组件
- 文件：`components/dashboard/AccountInformation.tsx`
- 内容：Email, Joined Date, Account Status
- 样式：简洁列表布局

### Step 6: 重构 dashboard/page.tsx
- 文件：`app/dashboard/page.tsx`
- 功能：仅负责引入和排列各区块组件
- 移除所有具体 UI 内容，改为组件组合

## 技术要点

### 数据处理
- Current Plan 判断：根据 `subscription_period_ends_at` 是否有效判断 Free/Pro
- Subscription 显示：有效订阅显示到期日期，否则显示 "No active subscription"
- 日期格式化：使用 `toLocaleDateString()` 格式化日期

### 响应式布局
- Stats Cards：`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`
- Quick Actions：`grid-cols-1 md:grid-cols-3`
- 使用 Tailwind 响应式断点

### 组件复用
- 使用 shadcn/ui 的 Card, CardContent, Badge, Button 组件
- 使用 lucide-react 图标
- 保持与 Landing Page 和 Pricing 页面一致的视觉风格

## 风险处理

### 未登录用户处理
- 保持现有登录状态检查逻辑
- 未登录时显示登录提示

### 数据加载状态
- 添加 loading 状态处理
- 错误状态显示友好提示

### 兼容性
- 确保响应式布局兼容桌面端和移动端
- 遵循 ui.md 设计规范，保持视觉一致性

## 验证方法

1. 检查页面布局是否符合四个模块要求
2. 验证数据是否正确显示（使用真实数据）
3. 测试响应式布局（PC 端四列/三列，移动端自动换行）
4. 验证按钮点击跳转功能（Go to Homepage, Upgrade Plan）
5. 检查视觉风格一致性（与首页和 Pricing 页面对比）