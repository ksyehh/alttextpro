# Pricing 页面按钮状态实现计划

## 一、Repo 研究结论

### 1.1 现有认证和状态管理

| 功能 | 文件路径 | 说明 |
|------|----------|------|
| 用户认证 Hook | `app/AuthContext.tsx` | `useAuth()` 返回 `user`, `session`, `isLoading`, `signOut` |
| 订阅状态检查 | `app/pricing/PricingSubscribe.tsx` | 调用 `/api/subscriptions/me` 获取 `subscribed` 状态 |
| Pro 订阅流程 | `app/pricing/PricingSubscribe.tsx` | `handleSubscribe()` 方法处理订阅逻辑 |
| Credits 购买流程 | `app/pricing/PricingOneTimePack.tsx` | `handleBuy()` 方法处理购买逻辑 |

### 1.2 订阅状态 API

- **端点**: `GET /api/subscriptions/me`
- **认证**: 需要 Bearer Token
- **响应**: `{ subscribed: boolean, status: string | null, periodEnd: string | null }`

### 1.3 按钮状态矩阵

| 用户状态 | Free 按钮 | Pro 按钮 | Credit Pack 按钮 |
|----------|-----------|----------|------------------|
| 未登录 | "Get Started" → 跳转登录 | "Upgrade to Pro" → 跳转登录 | "Buy Credits" → 跳转登录 |
| 已登录(Free) | "Current Plan" (禁用) | "Upgrade to Pro" → 订阅流程 | "Buy Credits" → 购买流程 |
| 已登录(Pro) | "Included with Pro" (禁用) | "Current Plan" (禁用) | "Buy Credits" → 购买流程 |

## 二、文件和模块修改

### 2.1 修改文件

**`components/pricing/PricingPlans.tsx`**

- 导入 `useAuth`、`useRouter`、`supabaseClient`
- 添加订阅状态获取逻辑
- 根据用户状态动态生成按钮文案和状态

### 2.2 不修改的文件

- `app/AuthContext.tsx` - 认证状态管理
- `app/pricing/PricingSubscribe.tsx` - 订阅流程逻辑
- `app/pricing/PricingOneTimePack.tsx` - 购买流程逻辑
- `lib/supabaseClient.ts` - 数据库连接
- 任何 API 路由和业务逻辑文件

## 三、修改步骤

### 步骤 1：添加导入

在 `PricingPlans.tsx` 中添加以下导入：

```tsx
import { useAuth } from "@/app/AuthContext";
import { useRouter } from "next/navigation";
import { supabaseClient } from "@/lib/supabaseClient";
import { useState, useCallback, useEffect } from "react";
```

### 步骤 2：添加状态管理

添加以下状态变量：

```tsx
const { user, isLoading: authLoading } = useAuth();
const router = useRouter();

const [subscribed, setSubscribed] = useState(false);
const [meLoading, setMeLoading] = useState(true);
const [isSubscribing, setIsSubscribing] = useState(false);
const [isBuying, setIsBuying] = useState(false);
```

### 步骤 3：添加订阅状态获取方法

复制 `PricingSubscribe.tsx` 中的 `getAccessToken` 和 `fetchMe` 方法：

```tsx
async function getAccessToken(): Promise<string | null> {
  const { data } = await supabaseClient.auth.getSession();
  return data.session?.access_token ?? null;
}

const fetchMe = useCallback(async () => {
  const token = await getAccessToken();
  if (!token) {
    setSubscribed(false);
    setMeLoading(false);
    return;
  }

  try {
    const res = await fetch("/api/subscriptions/me", {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) {
      setSubscribed(false);
      return;
    }
    const data = await res.json();
    setSubscribed(data.subscribed);
  } catch {
    setSubscribed(false);
  } finally {
    setMeLoading(false);
  }
}, []);
```

### 步骤 4：添加 useEffect 获取状态

```tsx
useEffect(() => {
  if (!user) {
    setMeLoading(false);
    setSubscribed(false);
    return;
  }
  void fetchMe();
}, [user, fetchMe]);
```

### 步骤 5：添加按钮点击处理方法

```tsx
const handleSubscribe = async () => {
  if (!user) {
    router.push("/auth?redirect=/pricing");
    return;
  }

  setIsSubscribing(true);

  try {
    const token = await getAccessToken();
    if (!token) return;

    const res = await fetch("/api/subscriptions/start", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });

    const body = await res.json().catch(() => ({}));

    if (res.status === 409) {
      setSubscribed(true);
      return;
    }

    if (!res.ok) return;

    const data = body;
    window.open(data.checkoutUrl, "_blank", "noopener,noreferrer");
  } catch {
    // ignore
  } finally {
    setIsSubscribing(false);
  }
};

const handleBuyCredits = async () => {
  if (!user) {
    router.push("/auth?redirect=/pricing");
    return;
  }

  setIsBuying(true);

  try {
    const token = await getAccessToken();
    if (!token) return;

    const res = await fetch("/api/one-time/start", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });

    const body = await res.json().catch(() => ({}));

    if (!res.ok) return;

    const data = body;
    window.open(data.checkoutUrl, "_blank", "noopener,noreferrer");
  } catch {
    // ignore
  } finally {
    setIsBuying(false);
  }
};

const handleGetStarted = () => {
  router.push("/auth?redirect=/pricing");
};
```

### 步骤 6：修改按钮渲染逻辑

根据用户状态动态生成按钮文案和状态：

```tsx
// Free 按钮
const freeButtonText = !user
  ? "Get Started"
  : subscribed
    ? "Included with Pro"
    : "Current Plan";

const freeButtonDisabled = user !== null;

// Pro 按钮
const proButtonText = !user
  ? "Upgrade to Pro"
  : subscribed
    ? "Current Plan"
    : "Upgrade to Pro";

const proButtonDisabled = subscribed || isSubscribing || authLoading || meLoading;

// Credit Pack 按钮
const creditPackButtonText = "Buy Credits";
const creditPackButtonDisabled = isBuying || authLoading || meLoading;
```

### 步骤 7：绑定点击事件

根据按钮类型绑定对应的点击处理方法：

```tsx
<Button
  variant={plan.popular ? "default" : "outline"}
  className={`w-full rounded-md px-4 py-5 ${plan.popular ? "bg-blue-600 hover:bg-blue-700 text-white" : ""}`}
  disabled={buttonDisabled}
  onClick={buttonClickHandler}
>
  {buttonText}
</Button>
```

## 四、潜在依赖和注意事项

### 4.1 依赖

- `@/app/AuthContext` - 用户认证状态
- `next/navigation` - 路由跳转
- `@/lib/supabaseClient` - 获取访问令牌
- `/api/subscriptions/me` - 订阅状态 API
- `/api/subscriptions/start` - 订阅开始 API
- `/api/one-time/start` - 购买开始 API

### 4.2 注意事项

1. **不要修改业务逻辑**：所有 API 调用逻辑完全复制自现有文件，不做任何修改
2. **保持 UI 一致**：只修改按钮文案、状态和点击事件，不改动任何布局样式
3. **错误处理**：简化错误处理，只处理成功路径，失败时不显示错误信息（与现有组件保持一致）
4. **加载状态**：在认证加载和订阅状态加载期间禁用按钮

## 五、风险处理

### 5.1 风险点

1. **API 调用失败**：如果 `/api/subscriptions/me` 调用失败，默认视为未订阅状态
2. **用户状态变化**：使用 `useEffect` 监听 `user` 变化，自动重新获取订阅状态
3. **并发请求**：使用 `isSubscribing` 和 `isBuying` 状态防止重复点击

### 5.2 解决方案

1. **失败默认处理**：所有 API 调用失败时设置为未订阅状态，不会导致页面崩溃
2. **状态监听**：通过 `useEffect` 自动同步用户状态变化
3. **防止重复提交**：使用状态标记防止并发操作

## 六、验证方案

### 6.1 测试场景

| 场景 | 预期行为 |
|------|----------|
| 未登录访问 | 所有按钮可点击，点击后跳转到登录页 |
| 已登录(Free) | Free 按钮禁用显示"Current Plan"；Pro 按钮可点击；Credit Pack 按钮可点击 |
| 已登录(Pro) | Free 按钮禁用显示"Included with Pro"；Pro 按钮禁用显示"Current Plan"；Credit Pack 按钮可点击 |

### 6.2 验证步骤

1. 访问 `/pricing` 页面，验证未登录状态下的按钮行为
2. 登录 Free 账户，验证按钮状态和文案
3. 登录 Pro 账户，验证按钮状态和文案
4. 点击 Pro 订阅按钮，验证是否跳转到支付页面
5. 点击 Credit Pack 购买按钮，验证是否跳转到支付页面
