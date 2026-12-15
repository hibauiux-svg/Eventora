// Flat emoji artwork (Twemoji, CC-BY 4.0) so emoji look the same on every device.
// SVGs live in /public/emoji, named by code point (e.g. 1f389.svg).
const AVAILABLE = new Set([
  '1f389', '1f388', '1f4c5', '1f680', '1f465', '1f44b', '1f451', '1f3af', '2705', '1f4e9', '23f1', '1f3a7',
  '270d', '1f3a4', '1f48d', '1f3b8', '1f3e2', '1f3aa', '1f6e0', '1f382', '1f4cb', '1f3dd', '1f4b8', '1f3ea', '2795', '2728',
  '1f50a', '1f338', '1f37d', '1f690', '1f4fd', '1faaa', '1f3d6', '1f4dd',
  '1f464', '1f4b0', '23f3', '1f50c', '1f4f8', '1f697', '1f3db', '1f4cd', '1f4c8', '1f4b3', '1f3b5', '1f484', '26a0',
  '1f3b6', '1f512', '1f942', '1f4e8', '1f9e9', '1f514', '1f7e2', '1f4e5',
  '1f91d', '1f393', '1f4b5', '2b50',
]);

const ALIASES = { '＋': '2795', '+': '2795' };

function codeFor(e) {
  if (ALIASES[e]) return ALIASES[e];
  return Array.from(e.replace(/️/g, ''))
    .map((c) => c.codePointAt(0).toString(16))
    .join('-');
}

export function Emoji({ e, size = '1.2em', className = '' }) {
  const code = codeFor(e);
  if (!AVAILABLE.has(code)) return <span className={className}>{e}</span>;
  return (
    <img
      className={`emoji ${className}`}
      src={`/emoji/${code}.svg`}
      alt=""
      aria-hidden="true"
      draggable="false"
      style={{ width: size, height: size }}
    />
  );
}

const EMOJI_RE = /(\p{Extended_Pictographic}️?)/u;

// Renders a string, swapping any emoji in it for the flat artwork.
// The word before an emoji stays glued to it, so the emoji never wraps onto its own line.
export function EmojiText({ text, size }) {
  const parts = text.split(EMOJI_RE).filter(Boolean);
  if (parts.length === 1) return text;
  const out = [];
  parts.forEach((p, i) => {
    if (!EMOJI_RE.test(p)) {
      const next = parts[i + 1];
      if (next && EMOJI_RE.test(next)) {
        const m = p.match(/^([\s\S]*?)(\S+\s*)$/);
        if (m) {
          out.push(m[1]);
          out.push({ glue: m[2] });
          return;
        }
      }
      out.push(p);
      return;
    }
    const prev = out[out.length - 1];
    const img = <Emoji key={i} e={p} size={size} />;
    if (prev && prev.glue !== undefined) {
      out[out.length - 1] = (
        <span key={`g${i}`} className="nowrap">
          {prev.glue}
          {img}
        </span>
      );
    } else out.push(img);
  });
  return out.map((o) => (o && o.glue !== undefined ? o.glue : o));
}
