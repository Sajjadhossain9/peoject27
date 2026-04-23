export default function Logo({ size = 32 }: { size?: number }) {
  return (
    <div className="flex items-center gap-2">
      <div
        className="relative grid place-items-center rounded-xl wx-grad-bg text-white font-black shadow-lg"
        style={{ width: size, height: size, fontSize: size * 0.5 }}
        aria-hidden
      >
        W
        <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-cyan-300 wx-pulse-ring" />
      </div>
      <span className="text-xl font-extrabold tracking-tight">
        Wev<span className="wx-grad-text">nix</span>
      </span>
    </div>
  );
}
