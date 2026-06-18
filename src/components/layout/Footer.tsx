import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-background py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-primary" fill="currentColor" />
              <span className="font-serif text-lg font-bold tracking-tight text-primary">
                NuntaHub
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Casa nunții voastre. Planificați gratuit, găsiți cei mai buni furnizori și strângeți darul digital simplu și elegant.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Pentru Cupluri</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link to="/register" className="hover:text-primary transition-colors">Creează cont gratuit</Link></li>
              <li><Link to="/furnizori" className="hover:text-primary transition-colors">Găsește furnizori</Link></li>
              <li><Link to="/instrumente" className="hover:text-primary transition-colors">Instrumente planificare</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Pentru Furnizori</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link to="/register-vendor" className="hover:text-primary transition-colors">Devino partener</Link></li>
              <li><Link to="/vendor-login" className="hover:text-primary transition-colors">Autentificare furnizor</Link></li>
              <li><Link to="/preturi" className="hover:text-primary transition-colors">Pachete și prețuri</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link to="/termeni" className="hover:text-primary transition-colors">Termeni și condiții</Link></li>
              <li><Link to="/confidentialitate" className="hover:text-primary transition-colors">Politica de confidențialitate</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} NuntaHub. Toate drepturile rezervate.</p>
        </div>
      </div>
    </footer>
  );
}
