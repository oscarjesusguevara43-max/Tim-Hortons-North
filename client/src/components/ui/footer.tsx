
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Clock } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="bg-white pt-16 pb-8 border-t border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold text-primary">Tim Hortons</h3>
            <p className="text-muted-foreground leading-relaxed">
              Una experiencia culinaria auténtica en el corazón del norte. 
              Sabores tradicionales con un toque contemporáneo.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="p-2 rounded-full bg-secondary/10 text-secondary hover:bg-secondary hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 rounded-full bg-secondary/10 text-secondary hover:bg-secondary hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="p-2 rounded-full bg-secondary/10 text-secondary hover:bg-secondary hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-foreground">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li><a href="#hero" className="text-muted-foreground hover:text-primary transition-colors">Inicio</a></li>
              <li><a href="#menu" className="text-muted-foreground hover:text-primary transition-colors">Menú</a></li>
              <li><a href="#reservations" className="text-muted-foreground hover:text-primary transition-colors">Reservaciones</a></li>
              <li><a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">Contacto</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-foreground">Newsletter</h4>
            <p className="text-muted-foreground text-sm">
              Recibe nuestras promociones especiales y noticias del chef.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Tu email" 
                className="flex-1 px-4 py-2 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
              <button className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors">
                Suscribir
              </button>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2026 Tim Hortons Pond Inlet. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4">
             <span className="flex items-center gap-2">Aceptamos: </span>
             {/* Payment Icons Simulation */}
             <div className="flex gap-2">
               <div className="w-8 h-5 bg-gray-200 rounded flex items-center justify-center text-[10px] font-bold text-gray-500">VISA</div>
               <div className="w-8 h-5 bg-gray-200 rounded flex items-center justify-center text-[10px] font-bold text-gray-500">MC</div>
               <div className="w-8 h-5 bg-gray-200 rounded flex items-center justify-center text-[10px] font-bold text-gray-500">PAY</div>
             </div>
          </div>
          <p>Diseñado con pasión.</p>
        </div>
      </div>
    </footer>
  );
}
