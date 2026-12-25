import {
  ArrowRight, ChatCircleText, Crown, Flower, Gift, Headset, Heart, ImageSquare, InstagramLogo, MagnifyingGlass,
  Medal, Minus, Plus, Ruler, ShieldCheck, ShoppingCart, SquaresFour, Star, Tag, TelegramLogo, Trash, Truck, User,InfoIcon,
  WhatsappLogo, X,
} from '@phosphor-icons/react/dist/ssr';

type P = { className?: string; weight?: 'regular' | 'fill' | 'bold'; 'aria-hidden'?: boolean };
const map: Record<string, React.ComponentType<P>> = {
  shield: ShieldCheck, truck: Truck, ruler: Ruler, award: Medal, gift: Gift, tag: Tag, headset: Headset, crown: Crown,
  heart: Heart, cart: ShoppingCart, infoIcon: InfoIcon, search: MagnifyingGlass, arrow: ArrowRight, flower: Flower, star: Star,
  close: X, trash: Trash, minus: Minus, plus: Plus, whatsapp: WhatsappLogo, telegram: TelegramLogo, instagram: InstagramLogo,
  photo: ImageSquare, chat: ChatCircleText, grid: SquaresFour,
};

/** Phosphor icon by name. `filled` uses the solid weight. */
export function Icon({ name, className = 'h-6 w-6', filled = false }: { name: string; className?: string; filled?: boolean }) {
  const C = map[name];
  if (!C) return null;
  return <C className={className} weight={filled || name === 'star' ? 'fill' : 'regular'} aria-hidden />;
}

/** Line-art leaf branch used as a soft decoration. */
export function LeafArt({ className = '' }: { className?: string }) {
  const leaves: [number, number, number][] = [[46, 165, -30], [76, 148, 30], [48, 118, -35], [80, 98, 35], [56, 70, -40], [86, 50, 35]];
  return (
    <svg viewBox="0 0 120 200" className={className} fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true" focusable="false">
      <path d="M60 196C60 140 62 80 92 8" />
      {leaves.map(([x, y, r]) => <ellipse key={`${x}${y}`} cx={x} cy={y} rx="17" ry="7" transform={`rotate(${r} ${x} ${y})`} />)}
    </svg>
  );
}
