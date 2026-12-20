/** Inline SVG placeholder art (4:5) with Tibeb bands, so the mock catalog needs no image files. */
export function art(tone: string, accent: string, variant = 0): string {
  const diamonds = (y: number) =>
    Array.from({ length: 10 }, (_, i) => {
      const x = 15 + i * 30;
      return `<path d="M${x} ${y} l8 8 l-8 8 l-8 -8z" fill="${i % 2 ? '#F4A582' : '#D93D31'}"/>`;
    }).join('');
  const shapes = [
    `<path d="M150 135 L225 210 L150 285 L75 210Z" fill="${accent}"/><path d="M150 170 L190 210 L150 250 L110 210Z" fill="${tone}"/>`,
    `<rect x="75" y="135" width="150" height="150" fill="none" stroke="${accent}" stroke-width="10"/><path d="M75 135 L225 285 M225 135 L75 285" stroke="${accent}" stroke-width="6"/>`,
    `<circle cx="150" cy="210" r="70" fill="none" stroke="${accent}" stroke-width="10"/><circle cx="150" cy="210" r="28" fill="${accent}"/>`,
  ];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 375"><rect width="300" height="375" fill="${tone}"/>${diamonds(14)}${diamonds(345)}${shapes[variant % 3]}</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
