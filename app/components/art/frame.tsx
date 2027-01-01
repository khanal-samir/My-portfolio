/** Ornamental label border: a ruled double frame with a rosette in each corner. */
export default function Frame({ ink = "var(--red)" }: { ink?: string }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-[7px] border-[3px] border-solid"
      style={{ borderColor: ink }}
    >
      <span
        className="absolute inset-[3px] border border-dashed"
        style={{ borderColor: ink }}
      />
      {[
        "-left-2 -top-2",
        "-right-2 -top-2",
        "-bottom-2 -left-2",
        "-bottom-2 -right-2",
      ].map((corner) => (
        <svg
          key={corner}
          viewBox="-10 -10 20 20"
          className={`absolute size-[15px] ${corner}`}
        >
          <circle r="10" fill="var(--paper)" />
          <path d="M0-9Q3-3 9 0Q3 3 0 9Q-3 3-9 0Q-3-3 0-9Z" fill={ink} />
          <circle r="2.6" fill="var(--sun)" />
        </svg>
      ))}
    </span>
  );
}
