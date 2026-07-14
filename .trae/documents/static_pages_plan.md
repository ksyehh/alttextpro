# 静态页面实现计划

## 项目调研结论

### 技术栈
- **框架**: Next.js 14+ (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS + shadcn/ui
- **字体**: Geist Sans (Google Fonts)

### 设计规范 (ui.md)
- **页面容器**: `max-w-6xl mx-auto px-2 sm:px-3 lg:px-4`
- **页面背景**: `bg-zinc-50 dark:bg-zinc-950`
- **卡片背景**: `bg-white dark:bg-zinc-900`
- **边框**: `border-zinc-200 dark:border-zinc-800`
- **标题**: `text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100`
- **正文**: `text-base font-normal leading-relaxed text-zinc-900 dark:text-zinc-100`
- **辅助文字**: `text-sm font-normal text-zinc-500 dark:text-zinc-400`
- **圆角**: 卡片 `rounded-lg`
- **阴影**: `shadow-sm`

### 现有页面模式
- 所有页面通过 RootLayout 共享 HeaderBar 导航组件
- 页面内容使用统一的容器类和间距规范

---

## 需要创建的文件

### 1. About Us 页面
- **路径**: `/Users/wangchao/alttextpro/app/about/page.tsx`
- **内容**: 用户提供的 About Us 文案

### 2. Privacy Policy 页面
- **路径**: `/Users/wangchao/alttextpro/app/privacy/page.tsx`
- **内容**: 用户提供的 Privacy Policy 文案

### 3. Terms of Service 页面
- **路径**: `/Users/wangchao/alttextpro/app/terms/page.tsx`
- **内容**: 用户提供的 Terms of Service 文案

---

## 实现步骤

### 步骤 1: 创建 About Us 页面
- 创建 `/app/about` 目录和 `page.tsx` 文件
- 使用卡片布局展示内容
- 遵循 ui.md 的字体层级、间距和配色规范

### 步骤 2: 创建 Privacy Policy 页面
- 创建 `/app/privacy` 目录和 `page.tsx` 文件
- 使用卡片布局展示内容
- 包含标题和段落列表结构

### 步骤 3: 创建 Terms of Service 页面
- 创建 `/app/terms` 目录和 `page.tsx` 文件
- 使用卡片布局展示内容
- 包含标题和段落列表结构

### 步骤 4: 验证页面渲染
- 确保所有页面能正常访问
- 检查响应式布局在移动端和桌面端的表现

---

## 设计实现细节

### 页面布局结构
```
<div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
  <div className="mx-auto max-w-6xl px-2 sm:px-3 lg:px-4 py-8 sm:py-12">
    <div className="rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm p-6 sm:p-8">
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">...</h1>
      <div className="space-y-6 mt-6">
        <p className="text-base font-normal leading-relaxed text-zinc-900 dark:text-zinc-100">...</p>
        ...
      </div>
    </div>
  </div>
</div>
```

### 响应式适配
- 使用 `sm:` 断点区分移动端和桌面端
- 移动端使用紧凑内边距 `p-6`
- 桌面端使用标准内边距 `sm:p-8`
- 内容区域使用 `space-y-6` 保持段落间距

---

## 潜在依赖和注意事项

### 依赖
- 无新增依赖，使用现有项目的 Tailwind CSS 和 shadcn/ui

### 注意事项
- 页面为纯静态，无需添加 `"use client"` 指令
- 所有文本使用英文，符合项目要求
- 保持与现有页面一致的视觉风格
- 响应式布局确保移动端体验良好

---

## 风险处理

- **导航问题**: 页面创建后需要确保可以通过 URL 直接访问
- **样式不一致**: 严格遵循 ui.md 规范，参考 Dashboard 页面的布局模式
- **响应式问题**: 使用 Tailwind 响应式类确保多设备适配

---

## 验证标准

1. 页面能正常访问（/about, /privacy, /terms）
2. 页面布局符合 ui.md 设计规范
3. 响应式布局在移动端和桌面端正常显示
4. 页面视觉风格与现有页面（Dashboard, Pricing）保持一致
5. 所有文本内容与用户提供的文案完全一致