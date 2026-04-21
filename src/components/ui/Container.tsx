import { cn } from "@/lib/utils";
import type { ElementType, HTMLAttributes } from "react";

type ContainerProps<T extends ElementType = "div"> = {
  as?: T;
  bleed?: boolean;
} & HTMLAttributes<HTMLElement>;

export function Container<T extends ElementType = "div">({
  as,
  bleed,
  className,
  ...rest
}: ContainerProps<T>) {
  const Component = (as ?? "div") as ElementType;
  return (
    <Component
      className={cn(bleed ? "w-full" : "container-editorial", className)}
      {...rest}
    />
  );
}
