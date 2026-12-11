"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/components/ui/cn";

/** shadcn-style theme toggle: ghost icon button, Light / Dark / System. */
export function ThemeToggle({ className }: { className?: string }) {
  const { setTheme, theme } = useTheme();
  const item = (value: string, label: string) => (
    <DropdownMenuItem onSelect={() => setTheme(value)} aria-current={theme === value ? "true" : undefined}>
      {label}
      {theme === value && <span aria-hidden className="ml-auto text-xs">&#10003;</span>}
    </DropdownMenuItem>
  );
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Toggle theme"
          className={cn(
            "relative inline-flex size-10 items-center justify-center text-paper transition-colors hover:text-accent-text",
            className,
          )}
        >
          <Sun className="size-5 scale-100 rotate-0 transition-transform dark:scale-0 dark:-rotate-90" />
          <Moon className="absolute size-5 scale-0 rotate-90 transition-transform dark:scale-100 dark:rotate-0" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {item("light", "Light")}
        {item("dark", "Dark")}
        {item("system", "System")}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
