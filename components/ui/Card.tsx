import { cn } from "./cn";

export function Card({
  className,
  as: Tag = "div",
  children,
}: {
  className?: string;
  as?: "div" | "article" | "li";
  children: React.ReactNode;
}) {
  return (
    <Tag
      className={cn(
        "hairline bg-white/[0.03] p-6 transition-colors duration-300 hover:border-amber/50 lt:bg-white sm:p-8",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
