import { education } from "../lib/data";
import { Lantern } from "./art/emblems";
import Matchbox from "./matchbox";

export default function Education({ className }: { className?: string }) {
  return (
    <Matchbox
      name="education"
      title={education.school}
      summary={`${education.degree}. ${education.duration}.`}
      tilt={-2}
      className={className}
      art={<Lantern className="mx-auto w-full max-w-[250px]" />}
    >
      <p className="leading-7">{education.description}</p>
    </Matchbox>
  );
}
