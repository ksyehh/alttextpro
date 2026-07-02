"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function UiPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground mb-8">
          UI Design System
        </h1>

        <div className="space-y-8">
          <section>
            <h2 className="text-xl font-semibold tracking-tight text-foreground mb-4">
              1. 色彩系统
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="h-16 bg-zinc-50 rounded-md mb-3" />
                  <div className="text-sm font-medium text-foreground">页面背景</div>
                  <div className="text-xs text-muted-foreground font-mono">bg-zinc-50</div>
                  <div className="text-xs text-muted-foreground mt-1">页面最底层背景色</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="h-16 bg-white rounded-md border border-zinc-200 mb-3" />
                  <div className="text-sm font-medium text-foreground">卡片背景</div>
                  <div className="text-xs text-muted-foreground font-mono">bg-white</div>
                  <div className="text-xs text-muted-foreground mt-1">组件容器背景</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="h-16 bg-zinc-200 rounded-md mb-3" />
                  <div className="text-sm font-medium text-foreground">边框</div>
                  <div className="text-xs text-muted-foreground font-mono">border-zinc-200</div>
                  <div className="text-xs text-muted-foreground mt-1">分隔元素、定义边界</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="h-16 bg-zinc-900 rounded-md mb-3" />
                  <div className="text-sm font-medium text-foreground">正文</div>
                  <div className="text-xs text-muted-foreground font-mono">text-zinc-900</div>
                  <div className="text-xs text-muted-foreground mt-1">主要内容文字</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="h-16 bg-zinc-500 rounded-md mb-3" />
                  <div className="text-sm font-medium text-foreground">辅助文字</div>
                  <div className="text-xs text-muted-foreground font-mono">text-zinc-500</div>
                  <div className="text-xs text-muted-foreground mt-1">标签、占位符、次要说明</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="h-16 bg-blue-600 rounded-md mb-3" />
                  <div className="text-sm font-medium text-foreground">主色</div>
                  <div className="text-xs text-muted-foreground font-mono">bg-blue-600</div>
                  <div className="text-xs text-muted-foreground mt-1">品牌色，用于按钮、链接</div>
                </CardContent>
              </Card>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-foreground mb-4">
              2. 字体层级
            </h2>
            <div className="space-y-3">
              <Card>
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="text-2xl font-semibold tracking-tight text-foreground">
                    The quick brown fox
                  </div>
                  <div className="ml-auto text-right">
                    <div className="text-xs font-medium text-muted-foreground">H1</div>
                    <div className="text-xs text-muted-foreground font-mono">text-2xl font-semibold</div>
                    <div className="text-xs text-muted-foreground mt-1">页面主标题、Hero 区域</div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="text-xl font-semibold tracking-tight text-foreground">
                    The quick brown fox
                  </div>
                  <div className="ml-auto text-right">
                    <div className="text-xs font-medium text-muted-foreground">H2</div>
                    <div className="text-xs text-muted-foreground font-mono">text-xl font-semibold</div>
                    <div className="text-xs text-muted-foreground mt-1">区块标题、卡片标题</div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="text-base font-normal leading-relaxed text-foreground">
                    The quick brown fox jumps over the lazy dog.
                  </div>
                  <div className="ml-auto text-right">
                    <div className="text-xs font-medium text-muted-foreground">正文</div>
                    <div className="text-xs text-muted-foreground font-mono">text-base leading-relaxed</div>
                    <div className="text-xs text-muted-foreground mt-1">主要内容、描述文字</div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="text-sm font-medium text-foreground">
                    Email Address
                  </div>
                  <div className="ml-auto text-right">
                    <div className="text-xs font-medium text-muted-foreground">Label</div>
                    <div className="text-xs text-muted-foreground font-mono">text-sm font-medium</div>
                    <div className="text-xs text-muted-foreground mt-1">表单标签、字段名</div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="text-sm font-normal text-muted-foreground">
                    This is supplementary information.
                  </div>
                  <div className="ml-auto text-right">
                    <div className="text-xs font-medium text-muted-foreground">辅助说明</div>
                    <div className="text-xs text-muted-foreground font-mono">text-sm text-muted-foreground</div>
                    <div className="text-xs text-muted-foreground mt-1">帮助文字、次要说明</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-foreground mb-4">
              3. 间距系统
            </h2>
            <div className="space-y-4">
              <Card>
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-4 bg-zinc-300 rounded" />
                    <div className="w-4 h-4 bg-zinc-300 rounded" />
                  </div>
                  <div className="text-sm font-medium text-foreground">gap-2</div>
                  <div className="text-xs text-muted-foreground font-mono">0.5rem (8px)</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-zinc-300 rounded" />
                    <div className="w-4 h-4 bg-zinc-300 rounded" />
                  </div>
                  <div className="text-sm font-medium text-foreground">gap-3</div>
                  <div className="text-xs text-muted-foreground font-mono">0.75rem (12px)</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 bg-zinc-300 rounded" />
                    <div className="w-4 h-4 bg-zinc-300 rounded" />
                  </div>
                  <div className="text-sm font-medium text-foreground">gap-4</div>
                  <div className="text-xs text-muted-foreground font-mono">1rem (16px)</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex items-center gap-4">
                    <div className="w-4 h-4 bg-zinc-300 rounded" />
                    <div className="w-4 h-4 bg-zinc-300 rounded" />
                  </div>
                  <div className="text-sm font-medium text-foreground">gap-6</div>
                  <div className="text-xs text-muted-foreground font-mono">1.5rem (24px)</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex items-center gap-6">
                    <div className="w-4 h-4 bg-zinc-300 rounded" />
                    <div className="w-4 h-4 bg-zinc-300 rounded" />
                  </div>
                  <div className="text-sm font-medium text-foreground">gap-8</div>
                  <div className="text-xs text-muted-foreground font-mono">2rem (32px)</div>
                </CardContent>
              </Card>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-foreground mb-4">
              4. 圆角系统
            </h2>
            <div className="flex flex-wrap gap-4">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-zinc-300 rounded-sm mb-2" />
                <div className="text-xs font-medium text-muted-foreground">无圆角</div>
                <div className="text-xs text-muted-foreground font-mono">rounded-sm</div>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-zinc-300 rounded-md mb-2" />
                <div className="text-xs font-medium text-muted-foreground">按钮/输入框</div>
                <div className="text-xs text-muted-foreground font-mono">rounded-md</div>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-zinc-300 rounded-lg mb-2" />
                <div className="text-xs font-medium text-muted-foreground">卡片</div>
                <div className="text-xs text-muted-foreground font-mono">rounded-lg</div>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-zinc-300 rounded-xl mb-2" />
                <div className="text-xs font-medium text-muted-foreground">对话框/上传框</div>
                <div className="text-xs text-muted-foreground font-mono">rounded-xl</div>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-zinc-300 rounded-full mb-2" />
                <div className="text-xs font-medium text-muted-foreground">标签/Badge</div>
                <div className="text-xs text-muted-foreground font-mono">rounded-full</div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-foreground mb-4">
              5. 基础组件
            </h2>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium text-muted-foreground">Button</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    <Button variant="default">Primary</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button disabled>Disabled</Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium text-muted-foreground">Badge</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Neutral</Badge>
                    <Badge variant="secondary">Success</Badge>
                    <Badge variant="destructive">Error</Badge>
                    <Badge>Warning</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Card Title</CardTitle>
                  <CardDescription>
                    This is a sample card content with descriptive text. Cards are used to group related information and actions together.
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-muted-foreground">
                    Cards provide a flexible and extensible content container. They can include headers, footers, content, and actions.
                  </p>
                </CardContent>
                <CardFooter>
                  <Button>Action Button</Button>
                </CardFooter>
              </Card>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-tight text-foreground mb-4">
              6. 状态色彩
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-green-50 border-green-200">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-green-600 rounded-full" />
                    <span className="text-sm font-medium text-green-800">Success</span>
                  </div>
                  <p className="text-sm text-green-700">
                    Operation completed successfully.
                  </p>
                  <div className="mt-3 text-xs text-green-600 font-mono">
                    bg-green-50 / border-green-200 / text-green-700
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-red-50 border-red-200">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-red-600 rounded-full" />
                    <span className="text-sm font-medium text-red-800">Error</span>
                  </div>
                  <p className="text-sm text-red-700">
                    Something went wrong. Please try again.
                  </p>
                  <div className="mt-3 text-xs text-red-600 font-mono">
                    bg-red-50 / border-red-200 / text-red-700
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-amber-50 border-amber-200">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-amber-600 rounded-full" />
                    <span className="text-sm font-medium text-amber-800">Warning</span>
                  </div>
                  <p className="text-sm text-amber-700">
                    This action may have unintended consequences.
                  </p>
                  <div className="mt-3 text-xs text-amber-600 font-mono">
                    bg-amber-50 / border-amber-200 / text-amber-700
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}