# Header UI 重构计划

## 一、当前实现分析

### 1.1 现有组件结构

| 文件 | 用途 | 关键实现 |
|------|------|----------|
| [HeaderBar.tsx](file:///Users/wangchao/alttextpro/app/HeaderBar.tsx) | Header 组件 | 使用 `useAuth()` 获取登录状态，`Link` 路由跳转 |
| [AuthContext.tsx](file:///Users/wangchao/alttextpro/app/AuthContext.tsx) | 认证上下文 | `user`、`isLoading`、`signOut` |
| [layout.tsx](file:///Users/wangchao/alttextpro/app/layout.tsx) | 根布局 | 引入 `HeaderBar`，包裹 `AuthProvider` |
| [button.tsx](file:///Users/wangchao/alttextpro/components/ui/button.tsx) | shadcn 按钮 | 支持多种变体（default、outline、secondary、ghost） |

### 1.2 当前问题

- **中英文混排**："定价"、"退出登录"、"登录/注册" 等文案未使用英文
- **冗余信息**：显示"当前未登录"、"已登录：{email}"等多余文案
- **样式不规范**：按钮使用自定义样式而非 shadcn `Button` 组件
- **缺少 Logo**：仅显示品牌名称，无图标
- **缺少当前页面高亮**：导航链接无 active 状态
- **缺少响应式菜单**：移动端无汉堡菜单
- **字体层级不匹配**：按钮使用 `text-xs`，不符合 ui.md 规范

---

## 二、重构方案

### 2.1 设计规范（遵循 ui.md）

| 元素 | 样式规范 |
|------|----------|
| Header 背景 | `bg-white/80` 浅色 / `bg-zinc-950/80` 深色 |
| Header 边框 | `border-zinc-200` 浅色 / `border-zinc-800` 深色 |
| Header 阴影 | `shadow-sm` |
| 按钮圆角 | `rounded-md` |
| 按钮间距 | `px-4 py-2` |
| 过渡动画 | `transition-colors duration-200` |
| 主色 | `bg-blue-600 hover:bg-blue-700` |

### 2.2 布局结构

```
┌─────────────────────────────────────────────────────────────┐
│                        Header (Sticky)                      │
│  ┌───────────────┐                        ┌──────────────┐  │
│  │ Logo + Brand  │                        │  Right Menu  │  │
│  │   AltTextPro  │                        │              │  │
│  └───────────────┘                        └──────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

#### 左侧（Logo + 品牌名）
- 使用 Lucide React 图标作为 Logo 占位
- 品牌名称：`AltTextPro`（去掉空格）
- 点击返回首页

#### 右侧（未登录状态）
- **Pricing**：文本链接，hover 状态高亮
- **Log in/Sign up**：主按钮（蓝色背景）

#### 右侧（已登录状态）
- **Dashboard**：文本链接，hover 状态高亮
- **Pricing**：文本链接，hover 状态高亮
- **Sign Out**：次级按钮（outline 样式）

---

## 三、修改步骤

### 3.1 修改文件列表

| 文件 | 修改类型 | 说明 |
|------|----------|------|
| `app/HeaderBar.tsx` | 重写 | 重构 Header 组件，添加 Logo、响应式菜单、导航高亮 |
| `components/ui/button.tsx` | 无需修改 | 使用现有 shadcn Button 组件 |

### 3.2 详细步骤

#### 步骤 1：重写 HeaderBar.tsx

**核心改动**：

1. **添加 Logo 图标**：使用 Lucide React 的 `Sparkles` 图标作为占位
2. **添加当前页面检测**：使用 `usePathname()` 判断当前路由，高亮对应导航
3. **使用 shadcn Button 组件**：
   - 登录按钮：`variant="default"`（蓝色主按钮）
   - 登出按钮：`variant="outline"`（次级按钮）
4. **添加移动端汉堡菜单**：
   - 使用 `Menu` 和 `X` 图标
   - 点击切换菜单显示/隐藏
   - 菜单动画过渡效果
5. **移除冗余文案**：去掉"当前未登录"、"已登录：{email}"
6. **统一英文文案**：
   - "定价" → "Pricing"
   - "退出登录" → "Sign Out"
   - "登录 / 注册" → "Log in / Sign up"
7. **添加 Sticky 定位**：`sticky top-0 z-50`
8. **优化间距和布局**：遵循 ui.md 规范

**代码结构**：

```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "./AuthContext";
import { Button } from "@/components/ui/button";
import { Sparkles, Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function HeaderBar() {
  const { user, isLoading, signOut } = useAuth();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    setMobileMenuOpen(false);
  };

  const navItems = user ? [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/pricing", label: "Pricing" },
  ] : [
    { href: "/pricing", label: "Pricing" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 px-4 py-3 text-sm text-zinc-800 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-100">
      {/* 桌面端导航 */}
      <nav className="hidden md:flex items-center justify-between max-w-6xl mx-auto">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <Sparkles className="w-5 h-5 text-blue-600" />
          <span>AltTextPro</span>
        </Link>
        
        {/* 导航链接 */}
        <div className="flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-zinc-600 hover:text-zinc-900 transition-colors duration-200 dark:text-zinc-400 dark:hover:text-zinc-100",
                pathname === item.href && "text-blue-600 dark:text-blue-400"
              )}
            >
              {item.label}
            </Link>
          ))}
          
          {/* 按钮 */}
          {isLoading ? (
            <span className="text-xs text-zinc-500 dark:text-zinc-400">Loading...</span>
          ) : user ? (
            <Button variant="outline" size="sm" onClick={handleSignOut}>
              Sign Out
            </Button>
          ) : (
            <Button size="sm" asChild>
              <Link href="/auth">Log in / Sign up</Link>
            </Button>
          )}
        </div>
      </nav>

      {/* 移动端导航 */}
      <nav className="md:hidden flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <Sparkles className="w-5 h-5 text-blue-600" />
          <span>AltTextPro</span>
        </Link>
        
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-md hover:bg-zinc-100 transition-colors dark:hover:bg-zinc-800"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* 移动端菜单 */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 pb-2 border-t border-zinc-200 dark:border-zinc-800 pt-3">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "px-2 py-1.5 text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50 rounded-md transition-colors dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800",
                  pathname === item.href && "text-blue-600 dark:text-blue-400"
                )}
              >
                {item.label}
              </Link>
            ))}
            
            {!isLoading && (
              <div className="flex flex-col gap-2 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                {user ? (
                  <Button variant="outline" size="sm" onClick={handleSignOut} className="w-full">
                    Sign Out
                  </Button>
                ) : (
                  <Button size="sm" asChild className="w-full">
                    <Link href="/auth">Log in / Sign up</Link>
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
```

---

## 四、风险与注意事项

### 4.1 风险评估

| 风险 | 等级 | 说明 | 应对措施 |
|------|------|------|----------|
| 路由检测失效 | 低 | `usePathname()` 在某些场景可能返回异常 | 使用 `useRouter()` 作为备选方案 |
| 移动端菜单状态 | 低 | 页面切换后菜单可能未关闭 | 在 `Link` 点击时关闭菜单 |
| Lucide 图标版本 | 低 | 图标名称可能与版本不匹配 | 已确认项目使用 `lucide-react ^1.23.0` |

### 4.2 兼容性要求

- ✅ 保持现有登录状态判断逻辑（`useAuth()`）
- ✅ 保持现有路由跳转逻辑（`Link` 组件）
- ✅ 保持现有业务功能不变（`signOut` 调用）
- ✅ 不修改已有页面内容，仅优化 Header

---

## 五、验证方法

1. **页面访问测试**：
   - 访问首页 `/`，确认 Header 显示正确
   - 访问定价页 `/pricing`，确认 Pricing 导航高亮
   - 访问 Dashboard `/dashboard`（登录后），确认 Dashboard 导航高亮

2. **登录状态测试**：
   - 未登录：显示 Pricing + Log in/Sign up 按钮
   - 已登录：显示 Dashboard + Pricing + Sign Out 按钮
   - 加载中：显示 Loading 提示

3. **响应式测试**：
   - PC 端（>768px）：水平导航
   - 移动端（<768px）：汉堡菜单，点击展开/收起

4. **交互测试**：
   - 导航链接 hover 状态
   - 按钮 hover/focus/active 状态
   - 点击 Logo 返回首页
   - 点击 Sign Out 退出登录

5. **构建测试**：
   - 执行 `npm run build` 确认项目可正常构建