import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

interface SplitTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  delay?: number;
  stagger?: number;
  triggerOnScroll?: boolean;
}

export function SplitText({
  text,
  className = '',
  as: Tag = 'h2',
  delay = 0,
  stagger = 0.045,
  triggerOnScroll = true,
}: SplitTextProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const words = el.querySelectorAll('.rb-split-word');
    if (!words.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        {
          opacity: 0,
          y: 28,
          rotateX: -35,
          filter: 'blur(6px)',
        },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          filter: 'blur(0px)',
          duration: 0.85,
          delay,
          stagger,
          ease: 'power3.out',
          scrollTrigger: triggerOnScroll
            ? {
                trigger: el,
                start: 'top 86%',
                once: true,
              }
            : undefined,
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay, stagger, triggerOnScroll, text]);

  const tokens = text.split(' ');

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      className={className}
      style={{ perspective: '600px' }}
    >
      {tokens.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="rb-split-word"
          style={{
            display: 'inline-block',
            transformOrigin: '50% 100%',
            willChange: 'transform, opacity, filter',
          }}
        >
          {word}
          {i < tokens.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </Tag>
  );
}
