export function mountJourney(grid: Element | undefined, pills: HTMLElement | undefined, reduced: MediaQueryList) {
  let trackObserver: IntersectionObserver | undefined;
  let trackResize: ResizeObserver | undefined;
  let trackTimer: ReturnType<typeof setTimeout> | undefined;
  let pillObserver: IntersectionObserver | undefined;
  let pillResize: ResizeObserver | undefined;
  let pillTimer: ReturnType<typeof setTimeout> | undefined;
  let animations: Animation[] = [];
  const controller = new AbortController();
  const { signal } = controller;

  if (grid) {
    const track = document.createElement('div');
    track.className = 'ds-track';
    track.setAttribute('aria-hidden', 'true');
    grid.before(track);
    const cards = [...grid.querySelectorAll('.service-card')];
    let visible = false;
    let geometry = '';

    function drawTrack() {
      const first = cards[0]?.getBoundingClientRect();
      const last = cards.at(-1)?.getBoundingClientRect();
      if (!first || !last) return;
      const columns = getComputedStyle(grid!).gridTemplateColumns.split(' ');
      const oneRow = columns.length === cards.length;
      track.hidden = !oneRow;
      if (!oneRow) {
        clearTimeout(trackTimer);
        geometry = '';
        return;
      }
      const bounds = track.getBoundingClientRect();
      const x0 = first.left - bounds.left + 24;
      const x1 = last.right - bounds.left - 34;
      const width = x1 - x0;
      const bot = bounds.height - 10;
      const key = [bounds.width, x0, x1, bot, reduced.matches, visible].join('|');
      if (key === geometry) return;
      geometry = key;
      clearTimeout(trackTimer);
      const path = `M${x0} ${bot - 6} C${x0 + width * .16} ${bot - 18} ${x0 + width * .24} 10 ${x0 + width * .36} 10 C${x0 + width * .50} 10 ${x0 + width * .52} ${bot} ${x0 + width * .68} ${bot} C${x0 + width * .82} ${bot} ${x0 + width * .93} 26 ${x1} 16`;
      const full = bounds.width + 60;
      track.innerHTML = `<svg class="path" viewBox="0 0 ${bounds.width} ${bounds.height}" preserveAspectRatio="none">
        <defs><linearGradient id="dsTg" gradientUnits="userSpaceOnUse" x1="${x0}" x2="${x1}"><stop stop-color="#0B9FD0"/><stop offset="1" stop-color="#8CC63E"/></linearGradient>
        <clipPath id="dsTc"><rect y="-40" width="${reduced.matches ? full : 0}" height="${bounds.height + 80}"><animate attributeName="width" from="0" to="${full}" dur="3.1s" begin="indefinite" fill="freeze" calcMode="spline" keySplines=".4 0 .2 1" keyTimes="0;1"/></rect></clipPath></defs>
        <path id="dsTp" class="dash" d="${path}" fill="none" stroke="url(#dsTg)" stroke-width="2" stroke-linecap="round" stroke-dasharray="7 7" opacity=".75" clip-path="url(#dsTc)"/>
        <g class="head" opacity="${reduced.matches ? 1 : 0}" ${reduced.matches ? `transform="translate(${x1} 16) rotate(-40)"` : ''}><path d="M-9 -8 L9 0 L-9 8 L-4 0 Z" fill="#8CC63E" stroke="#8CC63E" stroke-width="1.5" stroke-linejoin="round"/>
        <animateMotion id="dsTm" dur="2.6s" begin="indefinite" fill="freeze" rotate="auto" calcMode="spline" keyPoints="0;1" keyTimes="0;1" keySplines=".4 0 .2 1"><mpath href="#dsTp"/></animateMotion><set attributeName="opacity" to="1" begin="dsTm.begin"/></g></svg>`;
      const svg = track.firstElementChild!;
      function play() {
        svg.classList.remove('fading');
        svg.querySelectorAll<SVGAnimationElement>('animate, animateMotion').forEach(animation => animation.beginElement());
        trackTimer = setTimeout(() => {
          svg.classList.add('fading');
          trackTimer = setTimeout(play, 700);
        }, 5700);
      }
      if (visible && !reduced.matches) play();
    }

    trackObserver = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      visible = true;
      track.classList.add('ds-go');
      drawTrack();
      trackObserver?.disconnect();
    }, { threshold: .4 });
    trackObserver.observe(track);
    trackResize = new ResizeObserver(drawTrack);
    trackResize.observe(grid);
    reduced.addEventListener('change', drawTrack, { signal });
    drawTrack();
  }

  if (pills) {
    const steps = [...pills.querySelectorAll<HTMLElement>('.ds-pill')];
    const center = pills.querySelector('.ds-pill.arrow')!;
    const centerIcon = center.querySelector('svg')!;
    const traveler = document.createElement('div');
    traveler.className = 'ds-traveler';
    traveler.style.margin = '0';
    const streak = document.createElement('i');
    streak.className = 'ds-cstreak';
    pills.append(traveler);
    center.prepend(streak);
    let visible = false;
    const tablet = matchMedia('(520px < width <= 900px)');
    const phone = matchMedia('(max-width: 520px)');

    function drawProcess() {
      animations.forEach(animation => animation.cancel());
      animations = [];
      if (!pills || !visible || reduced.matches || phone.matches) return;
      const bounds = pills.getBoundingClientRect();
      const timing = { duration: 5200, iterations: Infinity, easing: 'linear', delay: 600 };

      if (tablet.matches) {
        const [discover, design, build, support] = steps.filter(step => step !== center);
        const point = (step: HTMLElement) => {
          const rect = step.getBoundingClientRect();
          return [rect.left + rect.width / 2 - bounds.left, rect.top + rect.height / 2 - bounds.top];
        };
        const [left, top] = point(discover);
        const [right] = point(design);
        const [, bottom] = point(build);
        const [end] = point(support);
        const turn = 20;
        const offsetPath = `path("M ${left} ${top} H ${right - turn} Q ${right} ${top} ${right} ${top + turn} V ${bottom - turn} Q ${right} ${bottom} ${right - turn} ${bottom} H ${end}")`;
        traveler.style.top = '0';
        animations = [traveler.animate([
          { offset: 0, offsetPath, offsetDistance: '0%', opacity: 0 },
          { offset: .03, offsetPath, offsetDistance: '3%', opacity: 1 },
          { offset: .88, offsetPath, offsetDistance: '100%', opacity: 1 },
          { offset: .96, offsetPath, offsetDistance: '100%', opacity: 0 },
          { offset: 1, offsetPath, offsetDistance: '100%', opacity: 0 },
        ], timing)];
        return;
      }

      const first = steps[0].getBoundingClientRect();
      const last = steps.at(-1)!.getBoundingClientRect();
      const middle = center.getBoundingClientRect();
      const svg = centerIcon.getBoundingClientRect();
      const start = first.left - bounds.left + 30;
      const end = last.right - bounds.left - 30;
      const centerY = svg.top + svg.height / 2;
      traveler.style.top = `${centerY - bounds.top}px`;
      streak.style.top = `${centerY - middle.top}px`;
      const frames = (offset: number) => [
        { offset: 0, transform: `translateX(${start - offset}px)`, opacity: 0 },
        { offset: .03, transform: `translateX(${start + (end - start) * .03 / .88 - offset}px)`, opacity: 1 },
        { offset: .88, transform: `translateX(${end - offset}px)`, opacity: 1 },
        { offset: .96, transform: `translateX(${end + 20 - offset}px)`, opacity: 0 },
        { offset: 1, transform: `translateX(${end + 20 - offset}px)`, opacity: 0 },
      ];
      animations = [traveler.animate(frames(0), timing), streak.animate(frames(middle.left - bounds.left), timing)];
    }

    pillObserver = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      pills.classList.add('ds-on');
      pillTimer = setTimeout(() => {
        visible = true;
        drawProcess();
      }, 900);
      pillObserver?.disconnect();
    }, { threshold: .3 });
    pillObserver.observe(pills);
    pillResize = new ResizeObserver(drawProcess);
    pillResize.observe(pills);
    reduced.addEventListener('change', drawProcess, { signal });
    tablet.addEventListener('change', drawProcess, { signal });
    phone.addEventListener('change', drawProcess, { signal });
  }

  return () => {
    controller.abort();
    trackObserver?.disconnect();
    trackResize?.disconnect();
    pillObserver?.disconnect();
    pillResize?.disconnect();
    clearTimeout(trackTimer);
    clearTimeout(pillTimer);
    animations.forEach(animation => animation.cancel());
  };
}

export function mountServicePathway(grid: HTMLElement, reduced: MediaQueryList) {
  const cards = [...grid.querySelectorAll<HTMLElement>(':scope > .service-card[data-step]')]
    .sort((a, b) => Number(a.dataset.step) - Number(b.dataset.step));
  if (cards.length < 2) return () => {};

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'service-pathway');
  svg.setAttribute('aria-hidden', 'true');
  grid.append(svg);
  let previousPath = '';
  let previousMotion = reduced.matches;

  function draw() {
    const { width, height } = grid.getBoundingClientRect();
    // Offset coordinates ignore the hover and entrance transforms on individual cards.
    const centers = cards.map(card => ({
      x: card.offsetLeft + card.offsetWidth / 2,
      y: card.offsetTop + card.offsetHeight / 2,
    }));
    const path = centers.map(({ x, y }, index) => {
      const prior = centers[index - 1];
      if (!prior) return `M ${x} ${y}`;
      return Math.abs(prior.y - y) < 8 ? `L ${x} ${y}` : `L ${prior.x} ${y} L ${x} ${y}`;
    }).join(' ');
    svg.setAttribute('viewBox', `-22 -22 ${width + 44} ${height + 44}`);
    if (previousPath === path && previousMotion === reduced.matches) return;
    previousPath = path;
    previousMotion = reduced.matches;
    svg.innerHTML = `<defs><linearGradient id="service-route-gradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#0cafdf"/><stop offset="60%" stop-color="#16a9e0"/><stop offset="100%" stop-color="#8cc63e"/></linearGradient></defs>
      <path class="route-track" d="${path}"/><path class="route-flow" pathLength="1" d="${path}"/>${reduced.matches ? '' :
        `<g class="route-arrow"><path d="M -15 -9 L 4 0 L -15 9 L -9 0 Z"/><animateMotion dur="9s" repeatCount="indefinite" rotate="auto" calcMode="paced" path="${path}"/></g>`}`;
  }

  const resize = new ResizeObserver(draw);
  resize.observe(grid);
  cards.forEach(card => resize.observe(card));
  reduced.addEventListener('change', draw);
  draw();
  return () => {
    resize.disconnect();
    reduced.removeEventListener('change', draw);
    svg.remove();
  };
}
