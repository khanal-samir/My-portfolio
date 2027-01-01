export default function SectionHeading({
  title,
  as: Heading = "h2",
}: {
  title: string;
  as?: "h1" | "h2";
}) {
  return (
    <Heading className="px-4 pb-3 pt-5 font-heading text-4xl leading-tight text-[hsl(var(--foreground))] md:text-5xl">
      {title}
    </Heading>
  );
}
