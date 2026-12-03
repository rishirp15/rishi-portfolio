import type { ComponentType, CSSProperties, ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

type SupportedTag = 'div' | 'header' | 'section' | 'article' | 'footer';

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  as?: SupportedTag;
  className?: string;
  style?: CSSProperties;
}

const MOTION_ELEMENTS: Record<SupportedTag, ComponentType<HTMLMotionProps<any>>> = {
  div: motion.create('div'),
  header: motion.create('header'),
  section: motion.create('section'),
  article: motion.create('article'),
  footer: motion.create('footer'),
};

export function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = 'div',
  className,
  style,
}: FadeInProps) {
  const MotionComponent = MOTION_ELEMENTS[as];

  return (
    <MotionComponent
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
      style={style}
    >
      {children}
    </MotionComponent>
  );
}
