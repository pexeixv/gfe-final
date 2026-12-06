import { useScroll, type MotionValue } from 'motion/react';
import type { RefObject } from 'react';

export function useScrollProgress(ref: RefObject<HTMLElement | null>) {
  const { scrollYProgress } = useScroll({
    target: ref as any,
    offset: ["start start", "end end"]
  });

  return scrollYProgress;
}
