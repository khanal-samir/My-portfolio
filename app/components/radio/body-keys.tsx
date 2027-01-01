import { FileText, Mail } from "lucide-react";
import { email } from "../../lib/data";

export default function BodyKeys({ children }: { children?: React.ReactNode }) {
  return (
    <div className="keys">
      <a href={`mailto:${email}`} className="key key-hot">
        <Mail aria-hidden />
        Email
      </a>
      <a
        href="/samir-khanal-resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="key"
      >
        <FileText aria-hidden />
        Resume
      </a>
      {children}
    </div>
  );
}
