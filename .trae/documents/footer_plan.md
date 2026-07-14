# Footer 组件开发计划

## 项目分析结论

### 当前项目结构
- **框架**: Next.js + React + TypeScript
- **样式**: Tailwind CSS
- **组件库**: shadcn/ui
- **图标**: Lucide React

### 设计规范 (ui.md)
- 设计风格：简洁、专业、克制，参考 Vercel、Linear
- 页面容器：`max-w-6xl mx-auto px-2 sm:px-3 lg:px-4`
- 主色：`blue-600`（浅色）/ `blue-500`（深色）
- 正文：`text-zinc-900`（浅色）/ `text-zinc-100`（深色）
- 辅助文字：`text-zinc-500`（浅色）/ `text-zinc-400`（深色）
- 边框：`border-zinc-200`（浅色）/ `border-zinc-800`（深色）

### 布局现状
- `layout.tsx` 使用 flex 布局，`min-h-screen`，`flex-1` 给 main 区域
- Header 使用 `border-b` 分隔线，与 Footer 设计风格保持一致

## 实现方案

### 文件修改清单

| 文件 | 操作 | 说明 |
|------|------|------|
| `app/Footer.tsx` | 新建 | Footer 组件 |
| `app/layout.tsx` | 修改 | 引入并使用 Footer 组件 |

### Footer 组件设计

#### 结构
```
Footer
├── 顶部分隔线 (border-t)
├── 内容区域
│   ├── 左侧信息
│   │   ├── AltTextPro.com
│   │   ├── 描述文字
│   │   └── 联系方式
│   └── 右侧链接
│       ├── Pricing
│       ├── Privacy Policy
│       └── Terms of Service
└── 底部版权信息
```

#### 响应式布局
- **桌面端 (md+)**: 左右布局，左侧信息 + 右侧链接并列
- **移动端 (<md)**: 上下布局，左侧信息在上，右侧链接在下

#### 样式规范
- 背景色：`bg-white/50`（浅色）/ `bg-zinc-950/50`（深色），半透明效果与 Header 保持一致
- 分隔线：`border-t border-zinc-200`（浅色）/ `border-zinc-800`（深色）
- 容器：`max-w-6xl mx-auto px-2 sm:px-3 lg:px-4`，与 Header 和页面内容保持一致
- 间距：`py-8` 上下内边距，`space-y-4` 内容间距
- 链接样式：`text-zinc-500 hover:text-zinc-900 transition-colors duration-200`，与 Header 链接保持一致

### 步骤

1. **创建 Footer.tsx**
   - 导入 Link、Sparkles 图标
   - 实现桌面端左右布局（flex items-start justify-between）
   - 实现移动端上下布局（flex flex-col）
   - 添加响应式断点（md:flex-row）
   - 添加深色模式支持
   - 添加悬停效果和过渡动画

2. **修改 layout.tsx**
   - 导入 Footer 组件
   - 在 main 之后、div 结束之前添加 Footer

## 潜在依赖与风险

### 依赖
- Next.js Link 组件（已有）
- Lucide React Sparkles 图标（已有）
- Tailwind CSS（已有）

### 风险
- 深色模式兼容性：确保所有颜色类名都包含 `dark:` 变体
- 响应式布局：确保移动端布局正确，链接区域居中对齐
- 链接路径：确保 Privacy Policy 和 Terms of Service 页面路径正确

## 验证方案

1. 检查页面是否正确渲染 Footer
2. 验证桌面端左右布局是否正常
3. 验证移动端上下布局是否正常
4. 验证深色模式切换是否正常
5. 验证链接跳转是否正确
6. 验证悬停效果和过渡动画是否正常

## 开发时间估算

约 30 分钟完成所有开发和验证工作。