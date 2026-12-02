import { Instagram, MessageCircle } from "lucide-react";
import logo from "../assets/logoFooter.svg";

const Footer = () => (
  <footer className="bg-footer text-footer-foreground">
    {/* Green top bar */}
    <div className="h-2 bg-secondary" />
    <div className="container mx-auto px-4 py-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {/* Brand */}
        <div className="w-fit">
          <a href="#inicio" className="block w-fit group" aria-label="Tonio MiniMarket - Inicio">
            <img
              src={logo}
              alt="Tonio MiniMarket - Siempre cerca tuyo"
              className="h-20 w-auto rounded-md transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
            <p className="font-body text-sm text-footer-foreground/60 group-hover:text-secondary transition-colors mt-3 text-center">
              Almacén & Pollería
            </p>
          </a>
            <div className="flex items-center justify-center gap-3 mt-4">
            <a
              href="https://www.instagram.com/tonio.minimarket/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-footer-foreground/10 flex items-center justify-center hover:bg-secondary hover:text-white transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
            <a
              href="https://wa.me/543516527241"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-footer-foreground/10 flex items-center justify-center hover:bg-secondary hover:text-white transition-all duration-300"
              aria-label="WhatsApp"
            >
              <MessageCircle size={20} />
            </a>
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-heading text-sm font-bold text-footer-foreground mb-3 uppercase tracking-wider">
            Navegación
          </h4>
          <div className="flex flex-col gap-2">
            {[
              { label: "Inicio", href: "#inicio" },
              { label: "Ofertas", href: "#ofertas" },
              { label: "Catálogo", href: "#catalogo" },
              { label: "Horarios", href: "#horarios" },
              { label: "Preguntas Frecuentes", href: "#faq" }
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-body text-sm text-footer-foreground/70 hover:text-secondary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-heading text-sm font-bold text-footer-foreground mb-3 uppercase tracking-wider">
            Contacto
          </h4>
          <p className="font-body text-sm text-footer-foreground/70">Falucho 275, Bº Las Palmas, Córdoba Capital</p>
          <p className="font-body text-sm text-footer-foreground/70 mt-1">WhatsApp: 351 652-7241</p>
          <div className="flex flex-col gap-2 mt-4">
            <a
              href="https://wa.me/543516527241"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-heading text-sm font-bold text-secondary hover:underline"
            >
              Escribinos por WhatsApp →
            </a>
            <a
              href="https://www.instagram.com/tonio.minimarket/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-heading text-sm font-bold text-secondary hover:underline"
            >
              Seguinos en Instagram →
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-footer-foreground/10 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-2 md:pr-24">
        <p className="font-body text-xs text-footer-foreground/60 text-center md:text-left">
          © {new Date().getFullYear()} Tonio MiniMarket · Todos los derechos reservados
        </p>
        <p className="font-body text-xs text-footer-foreground/60 text-center">
          Diseño y desarrollo web:{" "}
          <a
            href="https://mafetech.net/?utm_source=toniominimarket&utm_medium=referral&utm_campaign=footer-credit"
            target="_blank"
            rel="noopener"
            className="font-bold text-[hsl(122_45%_55%)] hover:underline underline-offset-4"
          >MafeTech</a>
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;