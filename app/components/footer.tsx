import { email, socials } from "../lib/data";
import { Skyline } from "./art/city";
import CopyEmail from "./copy-email";

/** The street, where the page lands */
export default function Footer() {
  return (
    <footer>
      <Skyline className="block h-[max(222px,15.42vw)] w-full bg-[var(--wall)]" />
      <div className="bg-[var(--street)] px-5 pb-10 pt-14 text-[#fffdf7]">
        <div className="mx-auto max-w-3xl text-center">
          <p
            lang="ne"
            className="font-heading text-5xl leading-normal sm:text-7xl"
          >
            फेरि भेटौँला
          </p>
          <p className="text-lg text-[#d9dbf0]">See you again</p>
          <h2 className="mt-10 font-heading text-4xl leading-tight">
            Let&apos;s work together
          </h2>
          <p className="mx-auto mt-2 max-w-[46ch] text-lg text-[#d9dbf0]">
            Have a project in mind or just want to say hi? My inbox is always
            open.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${email}`} className="btn break-all">
              {email}
            </a>
            <CopyEmail />
            <a
              href="/samir-khanal-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              Resume
            </a>
          </div>
          <div className="mt-6 flex justify-center gap-2">
            {socials.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="p-3 focus-visible:outline-[#fffdf7]"
              >
                <Icon className="size-6" />
              </a>
            ))}
          </div>
        </div>
        <div
          aria-hidden
          className="mt-10 h-1.5 bg-[repeating-linear-gradient(90deg,#f7c21b_0_44px,transparent_44px_88px)]"
        />
        <p className="mx-auto mt-6 max-w-5xl text-center text-[#d9dbf0]">
          &copy; {new Date().getFullYear()} Samir Khanal
        </p>
      </div>
    </footer>
  );
}
