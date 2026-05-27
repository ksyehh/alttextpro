This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Gumroad 支付（联调说明）

1. 在 `.env.local` 中配置（参考 `.env.example`）：
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `GUMROAD_PRODUCT_ID`（包月订阅产品）
   - `GUMROAD_ONE_TIME_PRODUCT_ID`（一次性点数包产品）
   - `GUMROAD_ACCESS_TOKEN`
   - 本地测试购买可设 `GUMROAD_ALLOW_TEST=true`
2. Gumroad 后台 **Settings → Ping** 填写公网可访问地址，例如：  
   `https://<your-domain>/api/webhooks/gumroad`  
   本地开发请用 ngrok / cloudflared 暴露 `localhost:3000`。
3. 包月订阅端到端：登录 → `/pricing` → 订阅 → 新标签完成 Gumroad 支付 → 原页自动跳转 `/dashboard`，订阅点数为 1000。
4. 一次性点数包端到端：登录 → `/pricing` → 购买 300 点数 → 新标签完成 Gumroad 支付（Checkout URL 含 `url_params[checkout_id]`）→ 原页自动跳转 `/dashboard`，永久点数 +300。

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
