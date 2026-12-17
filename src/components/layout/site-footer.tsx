import Link from "next/link";
import { Brand } from "@/components/ui/brand";
import { Container } from "@/components/ui/container";
import { siteContent as c } from "@/content/landing-page";
export function SiteFooter() {
  return (
    <footer className="footer">
      <Container className="footer-grid">
        <div>
          <Brand />
          <p>
            Uma apresentação institucional preparada para receber as informações
            comerciais oficiais da Energy.
          </p>
        </div>
        <div>
          <strong>Navegação</strong>
          {c.navigation.map((x) => (
            <Link key={x.href} href={x.href}>
              {x.label}
            </Link>
          ))}
        </div>
        <div>
          <strong>Contato</strong>
          <a
            href={c.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp: {c.contact.whatsappLabel}
          </a>
          <a href={`mailto:${c.contact.email}`}>{c.contact.email}</a>
          {c.contact.locations.map((location) => (
            <span key={location.name}>
              {location.name}: {location.address} — {location.cep}
            </span>
          ))}
        </div>
        <div>
          <strong>Informações</strong>
          <Link href="/privacidade">Privacidade</Link>
          <Link href="/termos">Termos de uso</Link>
        </div>
      </Container>
      <Container>
        <p className="copyright">
          © {new Date().getFullYear()} Energy. Todos os direitos reservados.
        </p>
      </Container>
    </footer>
  );
}
