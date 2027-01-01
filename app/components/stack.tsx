import { CarvedWindow, Marigold, Tank } from "./art/city";
import WashingLine from "./washing-line";

export default function Stack() {
  return (
    <section data-thread className="bg-[var(--wall)] pt-24">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="font-heading text-5xl leading-tight md:text-6xl">
          What I work with
        </h2>
        <p className="mt-2 text-lg">
          Hung out on the roof. Each one links to its docs.
        </p>
        <div className="mt-8">
          <WashingLine />
        </div>
        <div aria-hidden className="mt-2 flex items-end justify-between px-4">
          <Tank className="h-20 w-16" />
          <div className="flex gap-2">
            <Marigold className="w-12" />
            <Marigold className="w-12" />
          </div>
        </div>
        <div aria-hidden className="h-4 bg-[#e8ddc8] dark:bg-[#6a5f7d]" />
        <div
          aria-hidden
          className="flex h-32 justify-around overflow-hidden bg-[var(--brick)] bg-[repeating-linear-gradient(transparent_0_15px,rgba(0,0,0,0.14)_15px_17px)] pt-5"
        >
          <CarvedWindow className="w-16" />
          <CarvedWindow className="w-16" />
          <CarvedWindow className="hidden w-16 sm:block" />
          <CarvedWindow className="hidden w-16 sm:block" />
        </div>
      </div>
    </section>
  );
}
