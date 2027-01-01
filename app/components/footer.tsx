import ContactCard from "./contact-card";
import Item from "./item";
import NotOnHome from "./not-on-home";

export default function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-4 pb-10 pt-16">
      <NotOnHome>
        <Item className="mx-auto mb-10 max-w-xl">
          <ContactCard className="md:rotate-[0.8deg]" />
        </Item>
      </NotOnHome>
      <Item>
        <p className="text-center text-[var(--on-table)]">
          &copy; {new Date().getFullYear()} Samir Khanal
        </p>
      </Item>
    </footer>
  );
}
