import { useEffect, useState } from 'react';

const SPARE = 6;

/** Which items of a long list are visible now. Only they are drawn, so 10 000 rows cost as much as 20. */
export function useWindow(ref, count, itemSize, isHorizontal = false) {
  const [view, setView] = useState({ offset: 0, length: 900 });

  useEffect(() => {
    const box = ref.current;
    const measure = () => {
      const offset = Math.floor((isHorizontal ? box.scrollLeft : box.scrollTop) / itemSize) * itemSize;
      const length = isHorizontal ? box.clientWidth : box.clientHeight;
      setView((old) => (old.offset === offset && old.length === length ? old : { offset, length }));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    box.addEventListener('scroll', measure, { passive: true });
    return () => {
      observer.disconnect();
      box.removeEventListener('scroll', measure);
    };
  }, [ref, itemSize, isHorizontal]);

  const start = Math.max(0, Math.min(view.offset / itemSize, count - 1) - SPARE);
  return { start, end: Math.min(count, start + Math.ceil(view.length / itemSize) + SPARE * 2 + 1) };
}
