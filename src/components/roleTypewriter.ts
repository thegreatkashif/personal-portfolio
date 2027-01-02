import { TYPEWRITER_ROLES } from '../data/portfolioData';

// Own the timeout and media-query listener together so a preference change
// interrupts animation immediately, even during the initial 2s pause.
export function startRoleTypewriter(render: (text: string) => void, view: Window = window) {
  const preference = view.matchMedia('(prefers-reduced-motion: reduce)');
  let roleIndex = 0;
  let charIndex = TYPEWRITER_ROLES[0].length;
  let deleting = false;
  let timer: number | undefined;

  const currentRole = () => TYPEWRITER_ROLES[roleIndex];
  const clearTimer = () => {
    if (timer !== undefined) view.clearTimeout(timer);
    timer = undefined;
  };

  const schedule = () => {
    const role = currentRole();
    let delay = deleting ? 40 : 80;
    if (!deleting && charIndex === role.length) delay = 2000;
    else if (deleting && charIndex === 0) delay = 450;

    timer = view.setTimeout(() => {
      timer = undefined;
      if (preference.matches) return;
      if (!deleting && charIndex === role.length) {
        deleting = true;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % TYPEWRITER_ROLES.length;
      } else {
        charIndex += deleting ? -1 : 1;
      }
      render(currentRole().substring(0, charIndex));
      schedule();
    }, delay);
  };

  const syncPreference = () => {
    clearTimer();
    charIndex = currentRole().length;
    deleting = false;
    render(currentRole());
    if (!preference.matches) schedule();
  };

  preference.addEventListener('change', syncPreference);
  syncPreference();
  return () => {
    clearTimer();
    preference.removeEventListener('change', syncPreference);
  };
}
