const leaves = ["var(--highlight)", "var(--badge-leaf-inner)", "var(--badge-teal-inner)"];

export const prefersLessMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Locked badge shakes, flips to color, then light, leaves and text follow. About two seconds. */
export function celebrate(dialog: HTMLElement, color: string, leafCount: number) {
  const part = (name: string) => dialog.querySelector<HTMLElement>(`[data-part=${name}]`)!;
  const [medal, locked, won, rays] = ["medal", "locked", "won", "rays"].map(part);
  const fill = "both";

  if (prefersLessMotion()) {
    locked.style.opacity = "0";
    won.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, fill });
    return;
  }

  locked.animate(
    [
      { transform: "scale(.6)", opacity: 0 },
      { transform: "scale(1)", opacity: 1, offset: 0.35 },
      { transform: "rotate(-5deg)", offset: 0.5 },
      { transform: "rotate(6deg)", offset: 0.62 },
      { transform: "rotate(-7deg)", offset: 0.74 },
      { transform: "rotate(5deg) scale(.94)", offset: 0.88 },
      { transform: "scale(.88)" },
    ],
    { duration: 750, fill },
  );
  locked.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 750, duration: 1, fill: "forwards" });
  won.animate(
    [
      { transform: "rotateY(-90deg) scale(.88)", opacity: 0 },
      { transform: "rotateY(-80deg) scale(.9)", opacity: 1, offset: 0.05 },
      { transform: "rotateY(12deg) scale(1.18)", opacity: 1, offset: 0.55 },
      { transform: "rotateY(-5deg) scale(.97)", opacity: 1, offset: 0.78 },
      { transform: "none", opacity: 1 },
    ],
    { delay: 750, duration: 750, easing: "ease-out", fill },
  );
  rays.animate(
    [
      { opacity: 0, transform: "scale(.3)" },
      { opacity: 1, transform: "scale(1)" },
    ],
    { delay: 1000, duration: 500, easing: "ease-out", fill },
  );
  rays.animate([{ rotate: "0deg" }, { rotate: "60deg" }], { delay: 1000, duration: 9000, easing: "ease-out", fill: "forwards" });
  won
    .querySelector("[data-gloss]")
    ?.animate([{ transform: "translateX(-60px)" }, { transform: "translateX(110px)" }, { transform: "none" }], {
      delay: 1400,
      duration: 900,
      easing: "ease-in-out",
    });
  dialog.querySelectorAll("[data-part=text]").forEach((text, index) =>
    text.animate(
      [
        { opacity: 0, transform: "translateY(14px)" },
        { opacity: 1, transform: "none" },
      ],
      { delay: 1250 + index * 120, duration: 350, easing: "ease-out", fill },
    ),
  );

  const colors = [...leaves, color];
  const size = medal.offsetWidth;
  for (let index = 0; index < leafCount; index++) {
    const leaf = document.createElement("i");
    leaf.className = "badge-leaf";
    leaf.style.background = colors[index % colors.length];
    medal.append(leaf);
    const angle = (index / leafCount) * 2 * Math.PI + Math.random() * 0.3;
    const reach = size * (0.65 + Math.random() * 0.6);
    const [x, y, turn] = [Math.cos(angle) * reach, Math.sin(angle) * reach, Math.random() * 540];
    leaf
      .animate(
        [
          { opacity: 1, transform: "scale(.4)" },
          { opacity: 1, transform: `translate(${x}px,${y}px) rotate(${turn}deg)`, offset: 0.45, easing: "ease-in" },
          { opacity: 0, transform: `translate(${x * 1.1}px,${y + size * 0.6}px) rotate(${turn * 1.6}deg) scale(.8)` },
        ],
        {
          delay: 1050 + Math.random() * 120,
          duration: 1500 + Math.random() * 700,
          easing: "cubic-bezier(.1,.8,.3,1)",
          fill: "forwards",
        },
      )
      .finished.then(
        () => leaf.remove(),
        () => {},
      );
  }
}

// Carries the badge from the dialog to its place on the profile page.
let flight: { id: string; from: DOMRect } | undefined;

export function takeOff(id: string, medal: Element) {
  flight = { id, from: medal.getBoundingClientRect() };
}

export function land(list: HTMLElement) {
  if (!flight) return;
  const { id, from } = flight;
  flight = undefined;
  const slot = list.querySelector<HTMLElement>(`[data-badge="${id}"]`);
  const target = slot?.querySelector("svg");
  if (!slot || !target) return;
  slot.scrollIntoView({ block: "center" });
  slot.focus({ preventScroll: true });
  if (prefersLessMotion()) return;
  const to = target.getBoundingClientRect();
  const x = from.x + from.width / 2 - (to.x + to.width / 2);
  const y = from.y + from.height / 2 - (to.y + to.height / 2);
  target.animate(
    [
      { transform: `translate(${x}px,${y}px) scale(${from.width / to.width})`, easing: "cubic-bezier(.5,0,.2,1)" },
      { transform: "none", offset: 0.65 },
      { transform: "scale(1.18,.86)", offset: 0.76 },
      { transform: "scale(.95,1.06)", offset: 0.88 },
      { transform: "none" },
    ],
    { duration: 850 },
  );
}
