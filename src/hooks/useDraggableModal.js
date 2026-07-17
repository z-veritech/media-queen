import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

const POSITION_KEY = 'mg-youtube-modal-position';

function readCssPx(variable) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
  return parseFloat(value) || 0;
}

export function getSiteChromeOffset(extra = 14) {
  return (
    readCssPx('--strip-height')
    + readCssPx('--edition-height')
    + readCssPx('--nav-height')
    + readCssPx('--ticker-height')
    + extra
  );
}

function getSafeInsets() {
  const style = getComputedStyle(document.documentElement);
  return {
    top: parseFloat(style.getPropertyValue('env(safe-area-inset-top)')) || 0,
    right: parseFloat(style.getPropertyValue('env(safe-area-inset-right)')) || 0,
    bottom: parseFloat(style.getPropertyValue('env(safe-area-inset-bottom)')) || 0,
    left: parseFloat(style.getPropertyValue('env(safe-area-inset-left)')) || 0,
  };
}

export function clampModalPosition(x, y, width, height) {
  const margin = 8;
  const safe = getSafeInsets();
  const chromeTop = getSiteChromeOffset();
  const minX = margin + safe.left;
  const minY = Math.max(chromeTop, margin + safe.top);
  const maxX = Math.max(minX, window.innerWidth - width - margin - safe.right);
  const maxY = Math.max(minY, window.innerHeight - height - margin - safe.bottom);

  return {
    x: Math.min(Math.max(x, minX), maxX),
    y: Math.min(Math.max(y, minY), maxY),
  };
}

function getDefaultPosition(width, height) {
  const margin = 12;
  const safe = getSafeInsets();
  const x = window.innerWidth - width - margin - safe.right;
  const y = getSiteChromeOffset();
  return clampModalPosition(x, y, width, height);
}

function readStoredPosition() {
  try {
    const raw = sessionStorage.getItem(POSITION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed?.x === 'number' && typeof parsed?.y === 'number') {
      return parsed;
    }
  } catch {
    /* ignore */
  }
  return null;
}

function estimateHeight(minimized) {
  return minimized ? 44 : 280;
}

export default function useDraggableModal(panelRef, { enabled = true, minimized = false } = {}) {
  const [position, setPosition] = useState(() => {
    const stored = readStoredPosition();
    const width = Math.min(300, window.innerWidth - 16);
    const height = estimateHeight(minimized);
    return stored
      ? clampModalPosition(stored.x, stored.y, width, height)
      : getDefaultPosition(width, height);
  });
  const [isDragging, setIsDragging] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const dragState = useRef(null);

  const measureAndPlace = useCallback(() => {
    const node = panelRef.current;
    if (!node) return;
    const { width, height } = node.getBoundingClientRect();
    setPosition((prev) => {
      const base = prev ?? getDefaultPosition(width, height);
      return clampModalPosition(base.x, base.y, width, height);
    });
    setIsReady(true);
  }, [panelRef]);

  useLayoutEffect(() => {
    if (!enabled) return;
    measureAndPlace();
  }, [enabled, measureAndPlace, minimized]);

  useEffect(() => {
    if (!enabled) return undefined;

    const onResize = () => {
      const node = panelRef.current;
      if (!node) return;
      const { width, height } = node.getBoundingClientRect();
      setPosition((prev) => (prev ? clampModalPosition(prev.x, prev.y, width, height) : prev));
    };

    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [enabled, panelRef]);

  const onPointerDown = useCallback((event) => {
    if (!enabled || event.button !== 0) return;
    const node = panelRef.current;
    if (!node || !position) return;

    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragState.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: position.x,
      originY: position.y,
    };
    setIsDragging(true);
  }, [enabled, panelRef, position]);

  const onPointerMove = useCallback((event) => {
    const drag = dragState.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const node = panelRef.current;
    if (!node) return;

    const { width, height } = node.getBoundingClientRect();
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    setPosition(clampModalPosition(drag.originX + dx, drag.originY + dy, width, height));
  }, [panelRef]);

  const endDrag = useCallback((event) => {
    const drag = dragState.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    dragState.current = null;
    setIsDragging(false);
    setPosition((prev) => {
      if (prev) sessionStorage.setItem(POSITION_KEY, JSON.stringify(prev));
      return prev;
    });

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }, []);

  const dragHandleProps = {
    onPointerDown,
    onPointerMove,
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
  };

  return {
    position,
    isDragging,
    isReady,
    dragHandleProps,
    remeasure: measureAndPlace,
  };
}
