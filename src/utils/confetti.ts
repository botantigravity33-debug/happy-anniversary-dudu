import confetti from 'canvas-confetti';

// Trigger romantic heart confetti explosion
export const triggerHeartConfetti = () => {
  const count = 60;
  const defaults = {
    origin: { y: 0.7 }
  };

  function fire(particleRatio: number, opts: confetti.Options) {
    confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio)
    });
  }

  fire(0.25, {
    spread: 26,
    startVelocity: 55,
    colors: ['#e11d48', '#f43f5e', '#fb7185', '#ffffff']
  });
  fire(0.2, {
    spread: 60,
    colors: ['#ff0055', '#ff6699', '#ffccdd']
  });
  fire(0.35, {
    spread: 100,
    decay: 0.91,
    scalar: 0.8
  });
  fire(0.1, {
    spread: 120,
    startVelocity: 25,
    decay: 0.92,
    colors: ['#fbbf24', '#f59e0b', '#e11d48']
  });
  fire(0.1, {
    spread: 120,
    startVelocity: 45,
  });
};

// Grand finale confetti shower from left and right edges
export const triggerGrandFinaleConfetti = () => {
  const duration = 3.5 * 1000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

  function randomInRange(min: number, max: number) {
    return Math.random() * (max - min) + min;
  }

  const interval: any = setInterval(function() {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);
    // since particles fall down, start a bit higher than random
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }, colors: ['#f43f5e', '#fbbf24', '#ec4899', '#ffffff'] });
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }, colors: ['#e11d48', '#d97706', '#a855f7', '#ffffff'] });
  }, 250);
};

// Side cannons for step transitions
export const triggerSideCannons = () => {
  confetti({
    particleCount: 40,
    angle: 60,
    spread: 55,
    origin: { x: 0, y: 0.8 },
    colors: ['#f43f5e', '#fbbf24', '#ffffff']
  });
  confetti({
    particleCount: 40,
    angle: 120,
    spread: 55,
    origin: { x: 1, y: 0.8 },
    colors: ['#e11d48', '#f59e0b', '#ffffff']
  });
};
