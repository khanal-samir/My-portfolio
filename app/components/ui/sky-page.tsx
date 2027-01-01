import { Cloud } from "../art/city";

/** Inner pages are paper sheets held up against the same sky */
export default function SkyPage({
  children,
  wide = false,
}: {
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <div className="relative isolate min-h-[70vh] overflow-hidden bg-[linear-gradient(var(--sky-1),var(--sky-3)_60%,var(--wall))] pb-16 pt-10">
      <Cloud className="absolute -left-12 top-24 -z-10 hidden w-56 opacity-70 md:block" />
      <Cloud className="absolute -right-10 top-8 -z-10 w-48 opacity-70" />
      <div className={`mx-auto px-5 ${wide ? "max-w-6xl" : "max-w-3xl"}`}>
        {children}
      </div>
    </div>
  );
}
