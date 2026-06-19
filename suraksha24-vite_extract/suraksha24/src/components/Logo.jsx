import { LOGO_SRC } from '../assets/logo.js';

export default function Logo({ size = "md" }) {
  const h = size === "lg" ? 64 : 46;
  const w = Math.round(h * 3.4);
  return (
    <img src={LOGO_SRC} alt="Suraksha24"
      style={{ height: h, width: w, display: "block", objectFit: "contain" }} />
  );
}
