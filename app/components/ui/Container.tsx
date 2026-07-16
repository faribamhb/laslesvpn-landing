import type { ElementType, ReactNode } from "react";

type ContainerProps = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
};

export default function Container({
  as: Component = "div",
  className = "",
  children,
}: ContainerProps) {
  return (
    <Component
      className={`mx-auto w-full max-w-[1280px] px-6 sm:px-8 lg:px-12 ${className}`}
    >
      {children}
    </Component>
  );
}
