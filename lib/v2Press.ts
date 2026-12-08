type Spring = { element: HTMLElement; scale: number; velocity: number; target: number };

export function mountPressFeedback() {
  const controller = new AbortController();
  const { signal } = controller;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const springs = new WeakMap<HTMLElement, Spring>();
  const moving = new Set<Spring>();
  const pointers = new Map<number, HTMLElement>();
  let keyTarget: HTMLElement | undefined;
  let previousTime = 0;
  let frame = 0;

  const button = (target: EventTarget | null) => target instanceof Element
    ? target.closest<HTMLElement>('button:not([disabled]), .unified-button, summary')
    : null;
  const pressScale = (element: HTMLElement) => element.matches('.tab, summary') ? .988 : .97;

  function tick(now: number) {
    const step = Math.min((now - previousTime) / 1000, .032);
    const omega = 24;
    const decay = Math.exp(-omega * step);
    previousTime = now;
    for (const spring of moving) {
      const { element, target, velocity } = spring;
      if (!element.isConnected || reduced.matches) {
        element.style.removeProperty('scale');
        moving.delete(spring);
        continue;
      }
      const displacement = spring.scale - target;
      const decayRate = velocity + omega * displacement;
      spring.scale = target + (displacement + decayRate * step) * decay;
      spring.velocity = (velocity - omega * decayRate * step) * decay;
      element.style.scale = String(spring.scale);
      if (Math.abs(spring.scale - target) >= .0002 || Math.abs(spring.velocity) >= .002) continue;
      spring.scale = target;
      spring.velocity = 0;
      if (target === 1) {
        element.style.removeProperty('scale');
        moving.delete(spring);
      }
    }
    frame = [...moving].some(spring => spring.scale !== spring.target || spring.velocity !== 0) ? requestAnimationFrame(tick) : 0;
  }

  function retarget(element: HTMLElement | null | undefined, target: number) {
    if (!element || reduced.matches) return;
    let spring = springs.get(element);
    if (!spring) {
      spring = { element, scale: 1, velocity: 0, target: 1 };
      springs.set(element, spring);
    }
    spring.target = target;
    moving.add(spring);
    if (!frame) {
      previousTime = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  function release(event: PointerEvent) {
    retarget(pointers.get(event.pointerId), 1);
    pointers.delete(event.pointerId);
  }

  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    moving.forEach(spring => {
      spring.element.style.removeProperty('scale');
      springs.delete(spring.element);
    });
    moving.clear();
    pointers.clear();
    keyTarget = undefined;
  }

  document.addEventListener('pointerdown', event => {
    const element = button(event.target);
    if (!element || event.button !== 0) return;
    pointers.set(event.pointerId, element);
    retarget(element, pressScale(element));
  }, { signal });
  document.addEventListener('pointerup', release, { signal });
  document.addEventListener('pointercancel', release, { signal });
  document.addEventListener('pointerout', event => {
    const element = pointers.get(event.pointerId);
    if (element && !element.contains(event.relatedTarget as Node)) retarget(element, 1);
  }, { signal });
  document.addEventListener('pointerover', event => {
    const element = pointers.get(event.pointerId);
    if (element?.contains(event.target as Node)) retarget(element, pressScale(element));
  }, { signal });
  document.addEventListener('keydown', event => {
    if (event.repeat || !['Enter', ' '].includes(event.key)) return;
    keyTarget = button(event.target) ?? undefined;
    retarget(keyTarget, .98);
  }, { signal });
  document.addEventListener('keyup', event => {
    if (!['Enter', ' '].includes(event.key)) return;
    retarget(keyTarget, 1);
    keyTarget = undefined;
  }, { signal });
  window.addEventListener('blur', reset, { signal });
  reduced.addEventListener('change', reset, { signal });
  return () => {
    controller.abort();
    reset();
  };
}
