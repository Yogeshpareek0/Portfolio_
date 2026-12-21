/** Slowly drifting colour glows behind the whole page. Purely decorative. */
export default function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="animate-drift absolute -left-40 top-1/4 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-[120px]" />
      <div className="animate-drift-slow absolute -right-40 top-2/3 h-[30rem] w-[30rem] rounded-full bg-accent2/10 blur-[120px]" />
    </div>
  );
}
