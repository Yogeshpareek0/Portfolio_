/** One faint, slowly drifting tint behind the page. Purely decorative. */
export default function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="animate-drift-slow absolute -right-60 -top-60 h-[40rem] w-[40rem] rounded-full bg-accent/[0.06] blur-[140px]" />
    </div>
  );
}
