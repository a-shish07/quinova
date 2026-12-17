"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type { CSSProperties, ReactNode } from "react";

export const MotionContext = createContext(true);

export interface ContactModalContextValue {
  isOpen: boolean;
  defaultService: string;
  openContact: (service?: string) => void;
  closeContact: () => void;
}

export const ContactModalContext = createContext<ContactModalContextValue>({
  isOpen: false,
  defaultService: "",
  openContact: () => {},
  closeContact: () => {},
});

export function useContactModal() {
  return useContext(ContactModalContext);
}

export function Arrow({
  diagonal = false,
  className = "",
}: {
  diagonal?: boolean;
  className?: string;
}) {
  return (
    <svg
      className={`h-5 w-5 shrink-0 ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d={diagonal ? "M5 19 19 5M5 5h14v14" : "M4 12h16m-6-6 6 6-6 6"} />
    </svg>
  );
}

export function Tilt({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const [point, setPoint] = useState({ x: 0, y: 0 });
  const enabled = useContext(MotionContext);

  return (
    <div
      onPointerMove={(e) => {
        if (
          e.pointerType === "touch" ||
          !enabled ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        const r = e.currentTarget.getBoundingClientRect();
        setPoint({
          x: ((e.clientX - r.left) / r.width - 0.5) * 12,
          y: ((e.clientY - r.top) / r.height - 0.5) * -12,
        });
      }}
      onPointerLeave={() => setPoint({ x: 0, y: 0 })}
      style={
        {
          "--rx": `${enabled ? point.y : 0}deg`,
          "--ry": `${enabled ? point.x : 0}deg`,
        } as CSSProperties
      }
      className={`motion-safe:[transform:perspective(1000px)_rotateX(var(--rx))_rotateY(var(--ry))] transition-transform duration-300 ease-out ${className}`}
    >
      {children}
    </div>
  );
}

export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} ${entered ? "motion-safe:animate-[arrive_900ms_cubic-bezier(.2,.7,.2,1)_both]" : ""}`}
    >
      {children}
    </div>
  );
}
