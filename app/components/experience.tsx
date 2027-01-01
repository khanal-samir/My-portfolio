import { experiences } from "../lib/data";
import { CarvedWindow, Marigold, Solar, Tank } from "./art/city";
import Job from "./job";

// Three neighbours: old brick, painted mustard, green plaster
const HOUSES = [
  {
    wall: "bg-[var(--brick)] text-[#fffdf7] bg-[repeating-linear-gradient(transparent_0_15px,rgba(0,0,0,0.14)_15px_17px)]",
    place: "md:mr-24",
    trim: "#e8ddc8",
  },
  {
    wall: "bg-[#f4b942] text-[#1c2056] dark:bg-[#6b4a1c] dark:text-[#fff8e8]",
    place: "md:ml-24",
    trim: "#8d3b2c",
  },
  {
    wall: "bg-[#a9d5c6] text-[#1c2056] dark:bg-[#1d4a4c] dark:text-[#eefaf5]",
    place: "md:mx-12",
    trim: "#fffdf7",
  },
];

function Roof({ i }: { i: number }) {
  const pot = "w-9 md:w-12";
  return (
    <div aria-hidden className="flex h-20 items-end gap-3 px-4 md:px-10">
      {i === 0 && (
        <>
          <Tank className="h-20 w-16" />
          <Marigold className={pot} />
          <Marigold className={pot} />
          <Solar className="ml-auto w-24" />
        </>
      )}
      {i === 1 && (
        <>
          <Marigold className={pot} />
          <Solar className="w-24" />
          <Solar className="w-24" />
          <Tank className="ml-auto h-20 w-16" />
        </>
      )}
      {i === 2 && (
        <>
          <Marigold className={pot} />
          <Marigold className={pot} />
          <Marigold className={pot} />
          <Tank className="ml-auto h-16 w-14" />
          <Tank className="h-20 w-16" />
        </>
      )}
    </div>
  );
}

export default function Experience() {
  return (
    <section data-thread className="bg-[var(--wall)] px-5 pb-20 pt-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-heading text-5xl leading-tight md:text-7xl">
          Experience
        </h2>
        <p className="mt-2 text-lg">Three rooftops, newest on top.</p>
        <ol className="mt-6 flex flex-col">
          {experiences.map((job, i) => {
            const house = HOUSES[i % HOUSES.length];
            return (
              <li key={job.company} className={`${house.place} mt-4`}>
                <Roof i={i % 3} />
                <div
                  aria-hidden
                  className="h-4 rounded-t-[2px] shadow-[0_6px_8px_-4px_var(--shadow)]"
                  style={{ background: house.trim }}
                />
                <div
                  className={`${house.wall} flex gap-8 px-5 py-7 shadow-[0_18px_24px_-20px_var(--shadow)] md:px-10`}
                >
                  <Job {...job} />
                  <div
                    aria-hidden
                    className="hidden w-24 shrink-0 flex-col gap-6 self-start lg:flex"
                  >
                    <CarvedWindow className="w-full" />
                    {i === 1 && <CarvedWindow className="w-full" />}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
