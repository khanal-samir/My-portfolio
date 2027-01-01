export default function Tag({ children }: { children: string }) {
  return (
    <span className="rounded bg-[hsl(var(--muted))] px-2 py-0.5 text-sm text-[hsl(var(--muted-foreground))]">
      {children}
    </span>
  );
}
