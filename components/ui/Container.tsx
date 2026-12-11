import { cn } from "./cn";

export function Container({
  className,
  as: Tag = "div",
  children,
}: {
  className?: string;
  as?: "div" | "header" | "footer" | "nav" | "ul";
  children: React.ReactNode;
}) {
  return (
    <Tag className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12", className)}>
      {children}
    </Tag>
  );
}
