"use client";

import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import {
  type AnchorHTMLAttributes,
  type ComponentProps,
  type MouseEventHandler,
  type ReactNode,
} from "react";

import { cn } from "@/lib/utils";

type BaseProps = {
  active?: boolean;
  className?: string;
  underlineClassName?: string;
  children: ReactNode;
};

type AnimatedNavAnchorProps = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
    as?: "a";
    href: string;
  };

type AnimatedNavNextLinkProps = BaseProps &
  Omit<ComponentProps<typeof Link>, "className" | "children" | "href" | "onClick"> & {
    as: "link";
    href: ComponentProps<typeof Link>["href"];
    onClick?: MouseEventHandler<HTMLAnchorElement>;
  };

type AnimatedNavLinkProps = AnimatedNavAnchorProps | AnimatedNavNextLinkProps;

function Underline({
  active = false,
  className,
}: {
  active?: boolean;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none absolute -bottom-1 left-1/2 h-0.5 w-full -translate-x-1/2 rounded-full bg-current",
        shouldReduceMotion
          ? active
            ? "opacity-100"
            : "opacity-0"
          : "origin-center scale-x-0 transition-transform duration-200 ease-out group-hover:scale-x-100",
        !shouldReduceMotion && active && "scale-x-100",
        className,
      )}
    />
  );
}

export function AnimatedNavLink(props: AnimatedNavLinkProps) {
  const { active = false, className, underlineClassName, children, as, ...rest } = props;

  const content = (
    <>
      <span>{children}</span>
      <Underline active={active} className={underlineClassName} />
    </>
  );

  if (as === "link") {
    const { href, onClick, ...linkRest } = rest as Omit<
      AnimatedNavNextLinkProps,
      keyof BaseProps | "as"
    >;

    return (
      <Link
        {...linkRest}
        href={href}
        onClick={onClick}
        className={cn("group relative inline-flex", className)}
      >
        {content}
      </Link>
    );
  }

  const { href, ...anchorRest } = rest as Omit<AnimatedNavAnchorProps, keyof BaseProps | "as">;

  return (
    <a {...anchorRest} href={href} className={cn("group relative inline-flex", className)}>
      {content}
    </a>
  );
}
