import { useEffect, useState } from 'react';

export interface ResponsiveGridCols {
  productCols: number;
  categoryVisibleCount: number;
  bestsellerCount: number;
  flashCols: number;
}

function getColsForWidth(width: number): ResponsiveGridCols {
  if (width >= 1520) {
    return { productCols: 6, categoryVisibleCount: 6, bestsellerCount: 12, flashCols: 6 };
  }
  if (width >= 1200) {
    return { productCols: 5, categoryVisibleCount: 5, bestsellerCount: 10, flashCols: 5 };
  }
  if (width >= 961) {
    return { productCols: 4, categoryVisibleCount: 4, bestsellerCount: 8, flashCols: 4 };
  }
  if (width >= 641) {
    return { productCols: 3, categoryVisibleCount: 3, bestsellerCount: 6, flashCols: 3 };
  }
  return { productCols: 2, categoryVisibleCount: 4, bestsellerCount: 6, flashCols: 2 };
}

/** Synchronizes rendered carousel/grid card counts with CSS media query column counts. */
export function useResponsiveCols(): ResponsiveGridCols {
  const [cols, setCols] = useState<ResponsiveGridCols>(() =>
    getColsForWidth(typeof window !== 'undefined' ? window.innerWidth : 1440),
  );

  useEffect(() => {
    const onResize = () => {
      const next = getColsForWidth(window.innerWidth);
      setCols((prev) =>
        prev.productCols === next.productCols &&
        prev.categoryVisibleCount === next.categoryVisibleCount &&
        prev.bestsellerCount === next.bestsellerCount &&
        prev.flashCols === next.flashCols
          ? prev
          : next,
      );
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return cols;
}
