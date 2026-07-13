"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

const AccordionContext = React.createContext<{
  value: string;
  onValueChange: (value: string) => void;
} | null>(null);

const Accordion = React.forwardRef<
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
    <AccordionContext.Provider value={{ value: currentValue, onValueChange: handleValueChange }}>
      <div
        data-slot="accordion"
        className={cn("space-y-2", className)}
        {...props}
        ref={ref}
      />
    </AccordionContext.Provider>
  );
});
Accordion.displayName = "Accordion";

const useAccordion = () => {
  const context = React.useContext(AccordionContext);
  if (!context) {
    throw new Error("useAccordion must be used within an Accordion component");
  }
  return context;
};

const AccordionItem = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    value: string;
  }
>(({ className, value, ...props }, ref) => {
  const { value: activeValue } = useAccordion();
  const isActive = activeValue === value;

  return (
    <div
      data-slot="accordion-item"
      data-state={isActive ? "active" : "inactive"}
      className={cn(
        "rounded-lg border border-zinc-200 bg-white transition-colors dark:border-zinc-800 dark:bg-zinc-900",
        className
      )}
      {...props}
      ref={ref}
    />
  );
});
AccordionItem.displayName = "AccordionItem";

const AccordionTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button">
>(({ className, children, ...props }, ref) => {
  const { value: activeValue, onValueChange } = useAccordion();
  const value = props.value as string;
  const isActive = activeValue === value;

  return (
    <button
      data-slot="accordion-trigger"
      data-state={isActive ? "active" : "inactive"}
      onClick={() => onValueChange(value)}
      className={cn(
        "flex w-full items-center justify-between px-4 py-4 text-left text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50 dark:text-zinc-100 dark:hover:bg-zinc-800",
        className
      )}
      {...props}
      ref={ref}
    >
      {children}
      <ChevronDown
        className={cn(
          "h-4 w-4 shrink-0 text-zinc-400 transition-transform",
          isActive && "rotate-180"
        )}
      />
    </button>
  );
});
AccordionTrigger.displayName = "AccordionTrigger";

const AccordionContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    value: string;
  }
>(({ className, value, ...props }, ref) => {
  const { value: activeValue } = useAccordion();
  const isActive = activeValue === value;

  return (
    <div
      data-slot="accordion-content"
      data-state={isActive ? "active" : "inactive"}
      className={cn(
        "overflow-hidden transition-all duration-200",
        isActive ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
      )}
      {...props}
      ref={ref}
    >
      <div className="px-4 pb-4 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
        {props.children}
      </div>
    </div>
  );
});
AccordionContent.displayName = "AccordionContent";

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
