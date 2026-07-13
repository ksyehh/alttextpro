"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, Calendar, User } from "lucide-react";
import type { User as SupabaseUser } from "@supabase/supabase-js";

interface AccountInformationProps {
  user: SupabaseUser | null;
}

export function AccountInformation({ user }: AccountInformationProps) {
  const formatDate = (dateString: string) => {
    const d = new Date(dateString);
    if (Number.isNaN(d.getTime())) return "N/A";
    return d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const infoItems = [
    {
      icon: Mail,
      label: "Email",
      value: user?.email || "N/A",
    },
    {
      icon: Calendar,
      label: "Joined Date",
      value: user ? formatDate(user.created_at) : "N/A",
    },
    {
      icon: User,
      label: "Account Status",
      value: user ? (
        <Badge className="rounded-full bg-green-50 text-green-600 dark:bg-green-950/50 dark:text-green-400">
          Active
        </Badge>
      ) : (
        "N/A"
      ),
    },
  ];

  return (
    <section>
      <Card className="overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <CardContent className="p-4">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
            Account Information
          </h2>
          <div className="space-y-4">
            {infoItems.map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <item.icon className="h-5 w-5 text-zinc-400" />
                <span className="text-sm text-zinc-500 dark:text-zinc-400 w-28">
                  {item.label}
                </span>
                <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}