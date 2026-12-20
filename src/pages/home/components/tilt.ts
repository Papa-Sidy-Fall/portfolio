import type { PointerEvent } from 'react';

export function updateTilt(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return;

  const element = event.currentTarget;
  const bounds = element.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  element.style.setProperty('--tilt-x', `${-y * 10}deg`);
  element.style.setProperty('--tilt-y', `${x * 12}deg`);
}

export function resetTilt(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty('--tilt-x');
  event.currentTarget.style.removeProperty('--tilt-y');
}
