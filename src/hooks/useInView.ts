import { useInView as useFramerInView } from 'motion/react';
import { useRef, type RefObject } from 'react';

export function useInView(margin: string = "-100px") {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useFramerInView(ref, { once: true, margin: margin as any });
  return [ref, isInView] as const;
}
