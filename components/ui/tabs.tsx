"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const TabsContext = React.createContext<{
  value: string;
  onValueChange: (value: string) => void;
} | null>(null);

const Tabs = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    value?: string;
    onValueChange?: (value: string) => void;
    defaultValue?: string;
  }
>(({ className, value: externalValue, onValueChange: externalOnValueChange, defaultValue, ...props }, ref) => {
  const [internalValue, setInternalValue] = React.useState(defaultValue || "");
  const isControlled = externalValue !== undefined;
  const currentValue = isControlled ? externalValue : internalValue;

  const handleValueChange = (value: string) => {
    if (!isControlled) {
      setInternalValue(value);
    }
    externalOnValueChange?.(value);
  };

  return (
    <TabsContext.Provider value={{ value: currentValue, onValueChange: handleValueChange }}>
      <div
        role="tablist"
        data-slot="tabs"
        className={cn("flex flex-col gap-3", className)}
        {...props}
        ref={ref}
      />
    </TabsContext.Provider>
  );
});
Tabs.displayName = "Tabs";

const useTabs = () => {
  const context = React.useContext(TabsContext);
  if (!context) {
    throw new Error("useTabs must be used within a Tabs component");
  }
  return context;
};

const TabsList = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div
    data-slot="tabs-list"
    className={cn(
      "flex shrink-0 items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-100/50 p-1 dark:border-zinc-700 dark:bg-zinc-900/50",
      className
    )}
    {...props}
    ref={ref}
  />
));
TabsList.displayName = "TabsList";

const TabsTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button"> & { value: string }
>(({ className, value, ...props }, ref) => {
  const { value: activeValue, onValueChange } = useTabs();
  const isActive = activeValue === value;

  return (
    <button
      data-slot="tabs-trigger"
      data-value={value}
      data-state={isActive ? "active" : "inactive"}
      onClick={() => onValueChange(value)}
      className={cn(
        "relative shrink-0 rounded-md px-4 py-2 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 hover:bg-white dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800",
        isActive && "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100",
        className
      )}
      {...props}
      ref={ref}
    />
  );
});
TabsTrigger.displayName = "TabsTrigger";

const TabsContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & { value: string }
>(({ className, value, ...props }, ref) => {
  const { value: activeValue } = useTabs();
  const isActive = activeValue === value;

  return (
    <div
      data-slot="tabs-content"
      data-value={value}
      data-state={isActive ? "active" : "inactive"}
      className={cn(
        "mt-4",
        isActive ? "block" : "hidden",
        className
      )}
      {...props}
      ref={ref}
    />
  );
});
TabsContent.displayName = "TabsContent";

export { Tabs, TabsList, TabsTrigger, TabsContent };