import { teamMembers, divisions } from '../content/team.js';

const smoothstep = value => {
  const progress = Math.max(0, Math.min(1, value));
  return progress * progress * (3 - 2 * progress);
};

export default () => ({
  members: teamMembers.map(member => ({ ...member })),
  divisions: divisions.map(group => ({
    ...group, pair: group.people.map(id => teamMembers.find(person => person.id === id))
  })),
  activeIndex: 0,
  get current() { return this.members[this.activeIndex]; },
  openPhoto(member) {
    this.activeIndex = this.members.findIndex(person => person.id === member.id);
    this.$refs.viewer.showModal();
  },
  step(delta) {
    this.activeIndex = (this.activeIndex + delta + this.members.length) % this.members.length;
  },

  init() {
    this.$nextTick(() => {
      const reel = this.$el.querySelector('.team-reel');
      const scenes = [...reel.querySelectorAll('.team-scene')];
      const header = document.querySelector('.site-header');
      const motion = matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 440px)');
      let frame = 0;
      let previous;
      const render = () => {
        frame = 0;
        if (!motion.matches) return;
        const bounds = reel.getBoundingClientRect();
        const top = header?.offsetHeight || 0;
        const travel = bounds.height - reel.firstElementChild.offsetHeight;
        if (travel <= 0) return;
        const time = Math.min(1, Math.max(0, (top - bounds.top) / travel)) * scenes.length;
        if (time === previous) return;
        previous = time;
        reel.style.setProperty('--launch', smoothstep(time / .28));
        scenes.forEach((scene, index) => {
          const t = time - index;
          const reveal = smoothstep((t - .04) / .25);
          const zoom = smoothstep((t - .44) / .41);
          scene.style.setProperty('--iris', reveal);
          scene.style.setProperty('--draw', smoothstep((t - .15) / .39));
          scene.style.setProperty('--zoom-in', zoom);
          scene.style.setProperty('--exit', smoothstep((t - 1.04) / .25));
          scene.inert = t < .26 || t > 1.05;
        });
      };
      const schedule = () => {
        if (!frame) frame = requestAnimationFrame(render);
      };
      const configure = () => {
        previous = undefined;
        reel.style.setProperty('--team-top', (header?.offsetHeight || 0) + 'px');
        reel.classList.toggle('is-pinned', motion.matches);
        scenes.forEach(scene => { scene.inert = false; });
        render();
      };
      const observer = new ResizeObserver(configure);
      if (header) observer.observe(header);
      observer.observe(reel);
      motion.addEventListener('change', configure);
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', configure);
      configure();
      this.dispose = () => {
        observer.disconnect();
        motion.removeEventListener('change', configure);
        window.removeEventListener('scroll', schedule);
        window.removeEventListener('resize', configure);
        cancelAnimationFrame(frame);
      };
    });
  },
  destroy() { this.dispose?.(); }
});
