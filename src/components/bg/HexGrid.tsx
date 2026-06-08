export function HexGrid() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.04]"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 50%, var(--color-red) 1px, transparent 1.5px)",
        backgroundSize: "40px 46px",
        backgroundPosition: "0 0, 20px 23px",
      }} />
  );
}
