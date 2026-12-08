import { useState, useEffect } from 'react';
import { Product } from '../types';

export interface HoverAnchor {
  product: Product;
  rect: DOMRect;
}

export function useHoverPreview() {
  const [hoverAnchor, setHoverAnchor] = useState<HoverAnchor | null>(null);

  useEffect(() => {
    if (!hoverAnchor) return;
    const clear = () => setHoverAnchor(null);
    window.addEventListener('scroll', clear, { passive: true });
    return () => window.removeEventListener('scroll', clear);
  }, [hoverAnchor]);

  const onImageEnter = (product: Product, el: HTMLElement) => {
    setHoverAnchor({ product, rect: el.getBoundingClientRect() });
  };

  const onImageLeave = () => {
    setHoverAnchor(null);
  };

  return { hoverAnchor, onImageEnter, onImageLeave };
}
