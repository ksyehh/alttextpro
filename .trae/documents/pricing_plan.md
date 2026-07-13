# Pricing 页面重构计划

## 一、需求分析

根据用户需求，需要重构 `/pricing` 页面，包含两个模块：

1. **Pricing Plans** - 展示三张定价卡片（Free、Pro、Credit Pack）
2. **FAQ** - 使用折叠面板展示常见问题

**核心要求：**
- 严格遵循 `ui.md` 设计规范
- 保持与首页一致的视觉风格
- 每个区块封装为独立组件
- 按钮使用静态状态，不修改业务逻辑
- Pro 卡片作为视觉焦点高亮显示

## 二、现有代码分析

### 2.1 当前文件结构

| 文件 | 用途 |
|------|------|
| `app/pricing/page.tsx` | 定价页面入口，包含简单的两列布局 |
| `app/pricing/PricingSubscribe.tsx` | 包月订阅按钮组件（含完整业务逻辑） |
| `app/pricing/PricingOneTimePack.tsx` | 一次性点数包按钮组件（含完整业务逻辑） |

### 2.2 已有的 shadcn 组件

| 组件 | 路径 | 状态 |
|------|------|------|
| Card | `components/ui/card.tsx` | ✅ 可用 |
| Badge | `components/ui/badge.tsx` | ✅ 可用 |
| Button | `components/ui/button.tsx` | ✅ 可用 |
| Accordion | - | ❌ 缺失，需添加 |

### 2.3 设计规范（来自 ui.md）

**色彩：**
- 主色：`bg-blue-600` / `text-blue-600`
- 卡片背景：`bg-white` / `bg-zinc-900`
- 边框：`border-zinc-200` / `border-zinc-800`
- 正文：`text-zinc-900` / `text-zinc-100`
- 辅助文字：`text-zinc-500` / `text-zinc-400`

**字体层级：**
- 标题 1：`text-2xl font-semibold tracking-tight`
- 标题 2：`text-xl font-semibold tracking-tight`
- 正文：`text-base font-normal leading-relaxed`
- 辅助说明：`text-sm font-normal`

**间距：**
- 页面容器：`max-w-6xl mx-auto px-2 sm:px-3 lg:px-4`
- 卡片内边距：`p-4`
- 区块间间距：`space-y-8`

**圆角：**
- 卡片：`rounded-lg`
- 按钮：`rounded-md`
- 标签：`rounded-full`

**阴影：**
- 卡片悬浮：`shadow-sm hover:shadow-md`

## 三、实现方案

### 3.1 文件结构规划

```
components/
├── pricing/
│   ├── PricingPlans.tsx    # 定价卡片组件
│   └── PricingFAQ.tsx      # FAQ 组件
└── ui/
    └── accordion.tsx       # Accordion 组件（新增）

app/
└── pricing/
    ├── page.tsx            # 页面入口（重构）
    ├── PricingSubscribe.tsx # 保留，仅用于按钮逻辑
    └── PricingOneTimePack.tsx # 保留，仅用于按钮逻辑
```

### 3.2 组件职责说明

| 组件 | 职责 |
|------|------|
| `PricingPlans` | 展示三张定价卡片，包含标题、副标题、卡片布局 |
| `PricingFAQ` | 展示 FAQ 折叠面板，包含标题、副标题、Accordion |
| `Accordion` | shadcn 标准 Accordion 组件 |
| `page.tsx` | 仅负责引入和排列 `PricingPlans`、`PricingFAQ` |

### 3.3 关键设计细节

#### 3.3.1 Pricing Plans 布局

- **PC 端**：三列网格布局 `grid-cols-3`，Pro 卡片居中并高亮
- **移动端**：单列布局 `grid-cols-1`，纵向排列
- **Pro 卡片高亮**：使用品牌主色边框和背景，添加 "Most Popular" Badge

#### 3.3.2 Pricing Card 结构

每个卡片包含：
1. Badge（方案标签）
2. 标题（Free / Pro / Credit Pack）
3. 价格
4. 描述
5. 功能列表（含 ✓ 和 ✕ 标记）
6. 按钮
7. Pro 卡片额外："Most users save money with Pro." 小字

#### 3.3.3 FAQ 布局

- 使用 Accordion 组件
- 6 个问题/答案对
- 遵循 ui.md 的字体和间距规范

## 四、实施步骤

### 步骤 1：添加 shadcn Accordion 组件

```bash
npx shadcn@latest add accordion -y
```

### 步骤 2：创建 PricingPlans 组件

**文件路径**：`components/pricing/PricingPlans.tsx`

**实现要点**：
- 使用 `Card` 组件构建三张卡片
- Pro 卡片使用 `border-blue-600` 和 `bg-blue-50` 高亮
- 使用 `Badge` 组件显示方案标签
- 使用 `Button` 组件，保持静态状态
- 响应式网格布局

### 步骤 3：创建 PricingFAQ 组件

**文件路径**：`components/pricing/PricingFAQ.tsx`

**实现要点**：
- 使用 `Accordion` 组件
- 包含 6 个 FAQ 条目
- 遵循 ui.md 的字体层级规范

### 步骤 4：重构 page.tsx

**文件路径**：`app/pricing/page.tsx`

**实现要点**：
- 移除原有内容
- 引入并排列 `PricingPlans` 和 `PricingFAQ` 组件
- 使用统一的页面容器类 `max-w-6xl mx-auto px-2 sm:px-3 lg:px-4`

### 步骤 5：验证与测试

- 运行 `npm run build` 确保项目能正常构建
- 检查响应式布局在不同屏幕尺寸下的表现
- 确认所有颜色、间距、字体符合 ui.md 规范

## 五、风险与注意事项

### 5.1 风险

1. **Accordion 组件缺失**：需要通过 shadcn 添加
2. **样式冲突**：需确保新组件与现有设计风格一致
3. **响应式布局**：需测试移动端和桌面端表现

### 5.2 注意事项

1. **业务逻辑隔离**：`PricingSubscribe.tsx` 和 `PricingOneTimePack.tsx` 中的业务逻辑保持不变，新页面使用静态按钮
2. **按钮状态**：所有按钮使用静态状态，不绑定点击事件
3. **视觉一致性**：严格遵循 ui.md 中的颜色、字体、间距规范
4. **暗色模式**：确保所有组件支持暗色模式

## 六、完成标准

- ✅ 页面包含两个模块：Pricing Plans 和 FAQ
- ✅ Pricing Plans 展示三张卡片，Pro 卡片高亮
- ✅ FAQ 使用 Accordion 组件展示 6 个问题
- ✅ 页面容器使用 `max-w-6xl mx-auto px-2 sm:px-3 lg:px-4`
- ✅ 所有颜色、字体、间距符合 ui.md 规范
- ✅ 响应式布局适配桌面端和移动端
- ✅ 项目能正常构建
