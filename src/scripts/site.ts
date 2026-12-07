type TryCard = {
  word: string;
  ipa: string;
  translation: string;
  example: string;
  exampleTranslation: string;
};

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = matchMedia('(pointer: coarse)').matches;

const all = <T extends Element>(selector: string, root: ParentNode = document): T[] =>
  Array.from(root.querySelectorAll<T>(selector));

const whenVisible = (element: Element, callback: (visible: boolean) => void, threshold = 0.35) => {
  if (!('IntersectionObserver' in window)) {
    callback(true);
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((entry) => callback(entry.isIntersecting)),
    { threshold },
  );
  observer.observe(element);
};

const setActive = (elements: Element[], index: number, attribute: string, value = 'true') =>
  elements.forEach((element, position) =>
    position === index ? element.setAttribute(attribute, value) : element.removeAttribute(attribute),
  );

const reveal = () => {
  const items = all<HTMLElement>('[data-reveal]');
  if (reduced || !('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('in'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries, source) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        const target = entry.target;
        window.setTimeout(() => target.classList.add('done'), 1600);
        source.unobserve(entry.target);
      }),
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  );
  items.forEach((item) => observer.observe(item));
};

const header = () => {
  const element = document.querySelector('.header');
  if (!element) return;
  const update = () => element.classList.toggle('scrolled', window.scrollY > 8);
  update();
  window.addEventListener('scroll', update, { passive: true });
};

const carousels = () => {
  all<HTMLElement>('[data-carousel]').forEach((root) => {
    const slides = all('.shot', root);
    const dots = all('[data-dot]', root);
    let index = 0;
    let timer: number | undefined;
    let visible = false;
    let hovering = false;

    const show = (next: number) => {
      index = (next + slides.length) % slides.length;
      setActive(slides, index, 'data-active');
      setActive(dots, index, 'aria-current');
    };
    const stop = () => {
      window.clearInterval(timer);
      timer = undefined;
    };
    const start = () => {
      stop();
      if (reduced || !visible || hovering || document.hidden || slides.length < 2) return;
      timer = window.setInterval(() => show(index + 1), 3600);
    };

    dots.forEach((dot, position) =>
      dot.addEventListener('click', () => {
        show(position);
        start();
      }),
    );
    root.addEventListener('pointerenter', () => {
      hovering = true;
      stop();
    });
    root.addEventListener('pointerleave', () => {
      hovering = false;
      start();
    });
    document.addEventListener('visibilitychange', start);
    whenVisible(root, (value) => {
      visible = value;
      start();
    });
  });
};

const showcases = () => {
  all<HTMLElement>('[data-showcase]').forEach((root) => {
    const steps = all<HTMLElement>('[data-step]', root);
    const slides = all('.shot', root);
    let current = 0;

    const select = (next: number) => {
      current = (next + steps.length) % steps.length;
      setActive(steps, current, 'aria-current');
      setActive(slides, current, 'data-active');
      const bar = steps[current].querySelector<HTMLElement>('.step-bar i');
      if (bar) {
        bar.style.animation = 'none';
        void bar.offsetWidth;
        bar.style.animation = '';
      }
    };

    steps.forEach((step, position) => step.addEventListener('click', () => select(position)));
    root.addEventListener('animationend', (event) => {
      const target = event.target as Element;
      if (target.matches('.step-bar i') && root.classList.contains('playing')) select(current + 1);
    });
    whenVisible(root, (visible) => root.classList.toggle('playing', visible && !reduced), 0.5);
  });
};

const confetti = (stage: HTMLElement) => {
  if (reduced) return;
  for (let count = 0; count < 28; count++) {
    const piece = document.createElement('i');
    piece.className = 'confetti';
    piece.style.setProperty('--x', `${(Math.random() - 0.5) * 340}px`);
    piece.style.setProperty('--y', `${-80 - Math.random() * 220}px`);
    piece.style.setProperty('--r', `${Math.random() * 720 - 360}deg`);
    piece.style.setProperty('--d', `${Math.random() * 120}ms`);
    piece.dataset.tone = String(count % 3);
    stage.append(piece);
    window.setTimeout(() => piece.remove(), 1500);
  }
};

const flashcards = () => {
  all<HTMLElement>('[data-flash]').forEach((root) => {
    const cards: TryCard[] = JSON.parse(root.dataset.cards ?? '[]');
    const labels: { counter: string } = JSON.parse(root.dataset.labels ?? '{}');
    const stage = root.querySelector<HTMLElement>('[data-stage]')!;
    const card = root.querySelector<HTMLButtonElement>('[data-card]')!;
    const done = root.querySelector<HTMLElement>('[data-done]')!;
    const again = root.querySelector<HTMLButtonElement>('[data-again]')!;
    const good = root.querySelector<HTMLButtonElement>('[data-good]')!;
    const count = root.querySelector<HTMLElement>('[data-count]')!;
    const dots = all('.flash-dots i', root);
    const text = (selector: string, value: string) => {
      root.querySelector(selector)!.textContent = value;
    };

    let queue = cards.map((_, position) => position);
    let known = 0;
    let busy = false;

    const render = () => {
      const item = cards[queue[0]];
      text('[data-word]', item.word);
      text('[data-ipa]', item.ipa);
      text('[data-word-back]', item.word);
      text('[data-translation]', item.translation);
      text('[data-example]', item.example);
      text('[data-example-translation]', item.exampleTranslation);
      const position = Math.min(known + 1, cards.length);
      count.textContent = labels.counter
        .replace('{n}', String(position))
        .replace('{total}', String(cards.length));
      dots.forEach((dot, n) => dot.classList.toggle('on', n < known));
    };

    const flip = (open: boolean) => {
      card.classList.toggle('flipped', open);
      card.setAttribute('aria-expanded', String(open));
      again.disabled = !open;
      good.disabled = !open;
    };

    const finish = () => {
      card.hidden = true;
      done.hidden = false;
      again.disabled = true;
      good.disabled = true;
      count.textContent = labels.counter
        .replace('{n}', String(cards.length))
        .replace('{total}', String(cards.length));
      dots.forEach((dot) => dot.classList.add('on'));
      confetti(stage);
    };

    const next = (kind: 'good' | 'again') => {
      if (busy || card.hidden) return;
      busy = true;
      const index = queue.shift()!;
      if (kind === 'good') known++;
      else queue.push(index);
      card.classList.add(kind === 'good' ? 'leave-right' : 'leave-shake');
      window.setTimeout(
        () => {
          card.classList.remove('leave-right', 'leave-shake');
          card.classList.add('no-flip');
          flip(false);
          if (queue.length === 0) {
            finish();
          } else {
            render();
            card.classList.add('enter');
            window.setTimeout(() => card.classList.remove('enter'), 450);
          }
          void card.offsetWidth;
          card.classList.remove('no-flip');
          busy = false;
        },
        reduced ? 0 : kind === 'good' ? 420 : 380,
      );
    };

    card.addEventListener('click', () => {
      if (!busy) flip(!card.classList.contains('flipped'));
    });
    good.addEventListener('click', () => next('good'));
    again.addEventListener('click', () => next('again'));
    root.querySelector('[data-restart]')!.addEventListener('click', () => {
      queue = cards.map((_, position) => position);
      known = 0;
      done.hidden = true;
      card.hidden = false;
      flip(false);
      render();
    });
    render();
  });
};

const galleries = () => {
  all<HTMLElement>('[data-gallery]').forEach((root) => {
    const track = root.querySelector<HTMLElement>('.track')!;
    const section = root.closest('section')!;
    const scrollBy = (direction: number) => {
      const item = track.querySelector<HTMLElement>('.g-item');
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const width = item ? item.getBoundingClientRect().width + gap : track.clientWidth * 0.8;
      track.scrollBy({ left: direction * width, behavior: reduced ? 'auto' : 'smooth' });
    };
    section.querySelector('[data-prev]')?.addEventListener('click', () => scrollBy(-1));
    section.querySelector('[data-next]')?.addEventListener('click', () => scrollBy(1));
  });
};

const tilt = () => {
  if (reduced || coarse) return;
  all<HTMLElement>('[data-tilt]').forEach((element) => {
    element.addEventListener('pointermove', (event) => {
      const box = element.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      element.style.setProperty('--ry', `${x * 10}deg`);
      element.style.setProperty('--rx', `${-y * 8}deg`);
    });
    element.addEventListener('pointerleave', () => {
      element.style.setProperty('--rx', '0deg');
      element.style.setProperty('--ry', '0deg');
    });
  });
};

reveal();
header();
carousels();
showcases();
flashcards();
galleries();
tilt();
