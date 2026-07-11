# 首页 UI 优化计划

## 问题分析

根据用户反馈，首页 UI 存在以下问题：

1. **背景色单调**：统一的纯色背景缺乏层次感，最后一个区块（CTA）背景色饱和度太高
2. **页面边距过宽**：左右边距导致内容区域过窄
3. **标题字号偏小**：一级标题需要更大的字号吸引注意力
4. **区块间距不一致**：区块2（TrustBadges）上下间距小于其他区块

## 修改计划

### 1. 修订 ui.md 文件

需要修改以下三个部分：

**a. 色彩部分 - 增加背景色**

在「色彩角色」表格中新增：
- 浅蓝色背景：`bg-blue-50`（浅色）/ `bg-blue-950/30`（深色）- 用于交替区块背景

**b. 页面容器部分 - 减少边距**

修改「页面内边距」：
- 当前：`px-4 sm:px-6 lg:px-8`
- 修改为：`px-3 sm:px-4 lg:px-6`

**c. 字体层级部分 - 增加 H0**

在表格顶部新增：
- 标题 0：`text-4xl font-bold tracking-tight` - 2rem - 1.2 - 用于Hero及重要区块主标题

### 2. 修改首页组件

**a. 修改 page.tsx**

移除外层统一背景色，让各区块自行管理背景色

**b. 修改 Hero.tsx**

- 使用 H0 字号：`text-4xl font-bold tracking-tight`
- 设置背景色：`bg-zinc-50`

**c. 修改 TrustBadges.tsx**

- 调整上下边距：`py-16`（与其他区块一致）
- 设置背景色：`bg-white`

**d. 修改 CoreFeatures.tsx**

- 使用 H0 字号：`text-4xl font-bold tracking-tight`
- 设置背景色：`bg-blue-50`

**e. 修改 UserSegments.tsx**

- 使用 H0 字号：`text-4xl font-bold tracking-tight`
- 设置背景色：`bg-white`

**f. 修改 UserTestimonials.tsx**

- 使用 H0 字号：`text-4xl font-bold tracking-tight`
- 设置背景色：`bg-zinc-50`

**g. 修改 CTA.tsx**

- 使用 H0 字号：`text-4xl font-bold tracking-tight`
- 降低背景色饱和度：`bg-blue-500`（从 blue-600 改为 blue-500）

### 3. 文件列表

需要修改的文件：
- `/Users/wangchao/alttextpro/ui.md` - UI 规范文档
- `/Users/wangchao/alttextpro/app/page.tsx` - 首页入口
- `/Users/wangchao/alttextpro/components/landing/Hero.tsx` - Hero 区块
- `/Users/wangchao/alttextpro/components/landing/TrustBadges.tsx` - 信任背书区块
- `/Users/wangchao/alttextpro/components/landing/CoreFeatures.tsx` - 核心优势区块
- `/Users/wangchao/alttextpro/components/landing/UserSegments.tsx` - 用户分层区块
- `/Users/wangchao/alttextpro/components/landing/UserTestimonials.tsx` - 用户评价区块
- `/Users/wangchao/alttextpro/components/landing/CTA.tsx` - 底部 CTA 区块

### 4. 依赖与风险

- 无新依赖引入
- 修改 UI 规范可能影响其他页面，需确保只修改首页相关组件
- 背景色交替方案：zinc-50 → white → blue-50 → white → zinc-50 → blue-500