export default function Tag({ children }: { children: string }) {
  return (
    <span className="rounded-[2px] bg-[var(--sheet-2)] px-2 py-0.5 text-sm font-semibold text-[var(--ink)]">
      {children}
    </span>
  );
}
