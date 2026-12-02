import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import './CurtainIntro.css';

const CHANGHOJI_SRC = '/images/changhoji.png';
const HANJI_ALPHA = 205;
const WOOD_LUMA_MAX = 115;
const HANJI_LUMA_MIN = 175;

let hasPlayedCurtain =
  typeof window !== 'undefined' && window.location.pathname !== '/';

export function shouldPlayCurtain() {
  return !hasPlayedCurtain;
}

function filterHanjiPixels(ctx, width, height) {
  const imageData = ctx.getImageData(0, 0, width, height);
  const { data } = imageData;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    if (luma <= WOOD_LUMA_MAX) {
      data[i + 3] = 255;
    } else if (luma >= HANJI_LUMA_MIN) {
      data[i + 3] = HANJI_ALPHA;
    } else {
      const t = (luma - WOOD_LUMA_MAX) / (HANJI_LUMA_MIN - WOOD_LUMA_MAX);
      const smooth = t * t * (3 - 2 * t);
      data[i + 3] = Math.round(255 - (255 - HANJI_ALPHA) * smooth);
    }
  }

  ctx.putImageData(imageData, 0, 0);
}

function createLeftDoorCanvas(img, halfWidth, height) {
  const canvas = document.createElement('canvas');
  canvas.width = halfWidth;
  canvas.height = height;
  canvas.className = 'curtain-intro__canvas curtain-intro__canvas--left';

  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (ctx) {
    ctx.drawImage(img, 0, 0, halfWidth, height, 0, 0, halfWidth, height);
    filterHanjiPixels(ctx, halfWidth, height);
  }

  return canvas;
}

function createMirroredRightDoorCanvas(leftCanvas, halfWidth, height) {
  const canvas = document.createElement('canvas');
  canvas.width = halfWidth;
  canvas.height = height;
  canvas.className = 'curtain-intro__canvas curtain-intro__canvas--right';

  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.translate(halfWidth, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(leftCanvas, 0, 0);
  }

  return canvas;
}

function CurtainIntro({ onOpenStart, onComplete }) {
  const [shouldRender, setShouldRender] = useState(() => !hasPlayedCurtain);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isOpening, setIsOpening] = useState(false);

  const leftSlotRef = useRef(null);
  const rightSlotRef = useRef(null);
  const canvasesRef = useRef({ left: null, right: null });

  useEffect(() => {
    if (!shouldRender) {
      return undefined;
    }

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      hasPlayedCurtain = true;
      setShouldRender(false);
      onComplete?.();
      return undefined;
    }

    let cancelled = false;
    const img = new Image();

    img.onload = () => {
      if (cancelled) {
        return;
      }

      const width = img.naturalWidth;
      const height = img.naturalHeight;
      const halfWidth = Math.floor(width / 2);

      if (halfWidth <= 0 || height <= 0) {
        hasPlayedCurtain = true;
        setShouldRender(false);
        onComplete?.();
        return;
      }

      const leftCanvas = createLeftDoorCanvas(img, halfWidth, height);
      const rightCanvas = createMirroredRightDoorCanvas(
        leftCanvas,
        halfWidth,
        height
      );

      canvasesRef.current = {
        left: leftCanvas,
        right: rightCanvas,
      };
      setIsLoaded(true);
    };

    img.onerror = () => {
      if (cancelled) {
        return;
      }
      hasPlayedCurtain = true;
      setShouldRender(false);
      onComplete?.();
    };

    img.src = CHANGHOJI_SRC;

    return () => {
      cancelled = true;
    };
  }, [shouldRender]);

  useLayoutEffect(() => {
    if (!shouldRender || !isLoaded) {
      return undefined;
    }

    const { left, right } = canvasesRef.current;
    if (leftSlotRef.current && left) {
      leftSlotRef.current.replaceChildren(left);
    }
    if (rightSlotRef.current && right) {
      rightSlotRef.current.replaceChildren(right);
    }

    const openTimer = window.setTimeout(() => {
      setIsOpening(true);
      onOpenStart?.();
    }, 150);

    const doneTimer = window.setTimeout(() => {
      hasPlayedCurtain = true;
      setShouldRender(false);
      onComplete?.();
    }, 4230);

    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(doneTimer);
    };
  }, [shouldRender, isLoaded]);

  if (!shouldRender) {
    return null;
  }

  if (!isLoaded) {
    return <div className="curtain-intro curtain-intro--loading" aria-hidden="true" />;
  }

  return (
    <div
      className={`curtain-intro${isOpening ? ' curtain-intro--opening' : ''}`}
      aria-hidden="true"
    >
      <div
        ref={leftSlotRef}
        className="curtain-intro__door curtain-intro__door--left"
      />
      <div
        ref={rightSlotRef}
        className="curtain-intro__door curtain-intro__door--right"
      />
    </div>
  );
}

export default CurtainIntro;
