export default function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto mb-14 flex w-full max-w-[200px] items-center justify-center gap-3 md:mb-20"
    >
      <span className="h-px flex-1 bg-primary/25" />
      <span className="h-1.5 w-1.5 rounded-full border border-primary/40" />
      <span className="h-1 w-1 rounded-full bg-primary/30" />
      <span className="h-1.5 w-1.5 rounded-full border border-primary/40" />
      <span className="h-px flex-1 bg-primary/25" />
    </div>
  );
}
