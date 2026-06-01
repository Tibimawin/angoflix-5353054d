import { Tv, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 font-display font-bold text-lg">
            <span className="size-8 grid place-items-center rounded-lg bg-gradient-primary">
              <Tv className="size-4 text-primary-foreground" />
            </span>
            StreamPro IPTV
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            O serviço de IPTV premium mais completo do Brasil.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-sm mb-3">Navegação</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#promocoes" className="hover:text-foreground">Promoções</a></li>
            <li><a href="#planos" className="hover:text-foreground">Planos</a></li>
            <li><a href="#canais" className="hover:text-foreground">Canais</a></li>
            <li><a href="#dispositivos" className="hover:text-foreground">Dispositivos</a></li>
            <li><a href="#faq" className="hover:text-foreground">FAQ</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-sm mb-3">Contato</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><Phone className="size-4 text-primary" /> +244 930 717 724</li>
            <li className="flex items-center gap-2"><Mail className="size-4 text-primary" /> contato@streampro.tv</li>
            <li className="flex items-center gap-2"><MapPin className="size-4 text-primary" /> Atendimento online · Brasil</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-sm mb-3">Pagamentos</h4>
          <p className="text-sm text-muted-foreground">
            Pix, cartão de crédito, boleto e transferência bancária.
          </p>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 text-xs text-muted-foreground text-center">
          © {new Date().getFullYear()} StreamPro IPTV. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
