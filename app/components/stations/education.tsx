import { education } from "../../lib/data";

export default function Education() {
  return (
    <div className="school">
      <h2 id="education-title" className="headline">
        Education
      </h2>
      <h3>{education.school}</h3>
      <p className="school-degree">{education.degree}</p>
      <p className="school-when">{education.duration}</p>
      <p className="school-about">{education.description}</p>
    </div>
  );
}
