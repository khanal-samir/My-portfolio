import { FileText, Mail } from "lucide-react";
import { email, socials } from "../../lib/data";
import CopyEmail from "../copy-email";

export default function Contact() {
  return (
    <div className="contact">
      <h2 id="contact-title" className="headline">
        Contact
      </h2>
      <p>The quickest way to reach me is email.</p>
      <p className="address">
        <a href={`mailto:${email}`}>{email}</a>
      </p>
      <div className="contact-keys">
        <a href={`mailto:${email}`} className="key key-hot">
          <Mail aria-hidden />
          Write an email
        </a>
        <CopyEmail />
        <a
          href="/samir-khanal-resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="key"
        >
          <FileText aria-hidden />
          Resume
        </a>
      </div>
      <ul className="contact-socials">
        {socials.map(({ name, href, icon: Icon }) => (
          <li key={name}>
            <a href={href} target="_blank" rel="noopener noreferrer">
              <Icon aria-hidden />
              {name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
