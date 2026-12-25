import type { CSSProperties, ReactNode } from "react";
import { useReveal } from "../lib/motion";

interface Props {
  children?: ReactNode;
  className?: string;
  delay?: number;
  variant?: "up" | "scale";
  as?: "div" | "section" | "article" | "li" | "figure";
}

export function Reveal({ children, className = "", delay = 0, variant = "up", as = "div" }: Props) {
  const { ref, visible } = useReveal<HTMLElement>();
  const Tag = as as any;
  const base = variant === "scale" ? "reveal-scale" : "reveal";
  const style: CSSProperties = delay ? { ["--delay" as any]: `${delay}ms` } : {};
  return (
    <Tag ref={ref} className={`${base} ${visible ? "is-visible" : ""} ${className}`} style={style}>
      {children}
    </Tag>
  );
}
