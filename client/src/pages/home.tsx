
import { Navbar } from "@/components/ui/navbar";
import { Footer } from "@/components/ui/footer";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Users, 
  Phone, 
  Mail, 
  MapPin, 
  Star, 
  Download, 
  Maximize2,
  ChefHat,
  Award,
  Smile,
  Instagram,
  Facebook
} from "lucide-react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { MENU_ITEMS, REVIEWS } from "@/lib/constants";
import { useToast } from "@/hooks/use-toast";

// Assets
import logoImg from "@assets/Screenshot_20260101-215805_(1)_1767320722868.jpg";
import menuBgImg from "@assets/Screenshot_20260101-215536_(1)_1767321725050.jpg";
import heroTextBg from "@assets/Screenshot_20260101-215532_(1)_1767321838524.jpg";
import chefImg from "@assets/Screenshot_20260101-222707_(1)_1767320964395.jpg";
import exteriorImg from "@assets/Screenshot_20260101-215548_(1)_1767321192275.jpg";
import personImg from "@assets/Screenshot_20260101-215550_(1)_1767321192443.jpg";
import donutImg from "@assets/Screenshot_20260101-215544_(1)_1767321192477.jpg";
import wrapImg from "@assets/Screenshot_20260101-215540_(1)_1767321192510.jpg";
import pieImg from "@assets/Screenshot_20260101-215538_(1)_1767321192543.jpg";
import coffeeStationImg from "@assets/Screenshot_20260101-215535_(1)_1767321192578.jpg";
import coffeeDonutImg from "@assets/Screenshot_20260101-215536_(1)_1767321192618.jpg";
import coldBrewImg from "@assets/Screenshot_20260101-215533_(1)_1767321192658.jpg";
import muffinImg from "@assets/Screenshot_20260101-215532_(1)_1767321192701.jpg";
import storefrontImg from "@assets/Screenshot_20260101-215528_(1)_1767321192744.jpg";
import sprinklesDonutImg from "@assets/Screenshot_20260101-215530_(1)_1767321192788.jpg";
import redCupImg from "@assets/Screenshot_20260101-215526_(1)_1767321192825.jpg";
import appleFritterImg from "@assets/Screenshot_20260101-215524_(1)_1767321192864.jpg";
import wrapDetailImg from "@assets/Screenshot_20260101-215447_(1)_1767321192906.jpg";
import heroBg from "@assets/generated_images/gourmet_breakfast_dish_hero_image.png";

const reservationSchema = z.object({
  date: z.date({ required_error: "La fecha es requerida" }),
  time: z.string({ required_error: "La hora es requerida" }),
  guests: z.string({ required_error: "El número de personas es requerido" }),
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  phone: z.string().min(10, "Teléfono inválido"),
  comments: z.string().optional(),
});

export default function Home() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof reservationSchema>>({
    resolver: zodResolver(reservationSchema),
  });

  function onSubmit(data: z.infer<typeof reservationSchema>) {
    console.log(data);
    toast({
      title: "¡Reservación Confirmada!",
      description: `Te esperamos el ${format(data.date, "dd/MM/yyyy")} a las ${data.time}.`,
      duration: 5000,
    });
    form.reset();
  }

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />

      {/* HERO SECTION */}
      <section id="hero" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          <div className="absolute inset-0 bg-black/40" /> {/* Overlay */}
        </div>

        <div className="container relative z-10 px-4 md:px-6 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative inline-block py-12 px-8 md:px-16"
          >
            {/* Background for the text content */}
            <div 
              className="absolute inset-0 z-0 rounded-3xl overflow-hidden opacity-30 blur-[2px]"
              style={{ 
                backgroundImage: `url(${heroTextBg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <div className="absolute inset-0 bg-black/40" />
            </div>

            <div className="relative z-10">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-tight drop-shadow-lg">
                Tu pausa perfecta <br /> comienza aquí
              </h1>
              <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10 font-light drop-shadow-md">
                Explora nuestro menú, reserva tu mesa y disfruta el sabor de lo auténtico en el corazón del norte.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="relative overflow-hidden bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg group"
                onClick={() => document.getElementById('reservations')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <img 
                  src={menuBgImg}
                  alt=""
                  className="absolute inset-0 z-0 w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-300"
                />
                <span className="relative z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] font-bold">Reserva tu mesa</span>
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="relative overflow-hidden bg-secondary/20 hover:bg-secondary hover:text-white text-white border-secondary rounded-full px-8 py-6 text-lg backdrop-blur-md group"
                onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <img 
                  src={menuBgImg}
                  alt=""
                  className="absolute inset-0 z-0 w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-300"
                />
                <span className="relative z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] font-bold">Ver menú</span>
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-white to-transparent mx-auto mb-2" />
          <span className="text-xs uppercase tracking-widest">Scroll</span>
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-20 md:py-32 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="space-y-6"
            >
              <h4 className="text-secondary font-bold tracking-widest uppercase text-sm">Nuestra Historia</h4>
              <h2 className="text-4xl md:text-5xl font-serif text-foreground leading-tight">
                Tradición culinaria <br /> en el ártico
              </h2>
              <div className="w-20 h-1 bg-primary" />
              <p className="text-muted-foreground text-lg leading-relaxed">
                Nacido del deseo de llevar sabores cálidos a las tierras del norte, Tim Hortons Pond Inlet no es solo un restaurante: es el corazón de la comunidad. En este rincón ártico, la cocina tradicional se fusiona con ingredientes locales frescos para ofrecer una experiencia auténtica y reconfortante.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Creemos en el poder de la comida que abraza el alma. Desde nuestro café recién tostado hasta nuestros platos emblemáticos, cada detalle ha sido cuidadosamente pensado para brindarte calidez en cada bocado, como un refugio en medio del hielo.
              </p>

              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border">
                <div className="text-center">
                  <div className="bg-secondary/10 p-3 rounded-full w-fit mx-auto mb-3">
                    <Clock className="text-secondary w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">15+</h3>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Años</p>
                </div>
                <div className="text-center">
                  <div className="bg-secondary/10 p-3 rounded-full w-fit mx-auto mb-3">
                    <Award className="text-secondary w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">12</h3>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Premios</p>
                </div>
                <div className="text-center">
                  <div className="bg-secondary/10 p-3 rounded-full w-fit mx-auto mb-3">
                    <Smile className="text-secondary w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">5k+</h3>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Clientes</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl relative z-10">
                <img src={chefImg} alt="Chef Ejecutivo" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8 text-white">
                  <h3 className="text-2xl font-serif font-bold">Chef Jackson Pérez</h3>
                  <p className="text-white/80">Chef Ejecutivo</p>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-secondary/20 rounded-full blur-2xl z-0" />
              <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-primary/10 rounded-full blur-3xl z-0" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* MENU SECTION */}
      <section id="menu" className="py-20 md:py-32 relative overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-10"
          style={{ backgroundImage: `url(${menuBgImg})` }}
        />
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="text-center mb-16 space-y-4">
            <h4 className="text-secondary font-bold tracking-widest uppercase text-sm">Descubre Sabores</h4>
            <h2 className="text-4xl md:text-5xl font-serif text-foreground">Nuestro Menú</h2>
            <div className="w-20 h-1 bg-primary mx-auto" />
          </div>

          <Tabs defaultValue="Entradas" className="w-full max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto p-1 bg-muted rounded-full mb-12">
              {Object.keys(MENU_ITEMS).map((category) => (
                <TabsTrigger 
                  key={category} 
                  value={category}
                  className="rounded-full py-3 data-[state=active]:bg-primary data-[state=active]:text-white transition-all font-serif"
                >
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>
            
            {Object.entries(MENU_ITEMS).map(([category, items]) => (
              <TabsContent key={category} value={category} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                  {items.map((item, index) => {
                    // Map category to images for display
                    let itemImg = donutImg;
                    if (category === "Platos Fuertes") itemImg = wrapImg;
                    if (category === "Postres") itemImg = pieImg;
                    if (category === "Bebidas") itemImg = redCupImg;

                    return (
                      <div key={index} className="group cursor-default flex gap-4">
                        <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden border border-border">
                          <img src={itemImg} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-baseline mb-1 border-b border-dashed border-border pb-1 group-hover:border-primary/30 transition-colors">
                            <h3 className="text-lg font-serif font-bold text-foreground group-hover:text-primary transition-colors">
                              {item.name}
                            </h3>
                            <span className="text-md font-bold text-secondary">{item.price}</span>
                          </div>
                          <p className="text-muted-foreground text-xs italic mb-1 line-clamp-2">{item.description}</p>
                          <div className="flex gap-2">
                            {item.tags.map((tag) => (
                              <span key={tag} className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-muted text-muted-foreground">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </TabsContent>
            ))}
          </Tabs>

          <div className="mt-16 text-center">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white transition-colors gap-2 rounded-full px-8">
              <Download size={18} />
              Descargar Menú Completo (PDF)
            </Button>
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section id="gallery" className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-4">Galería</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Un vistazo a nuestra atmósfera, nuestros platillos y los momentos que creamos.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[300px]">
            <Dialog>
              <DialogTrigger asChild>
                <div className="group relative overflow-hidden rounded-xl cursor-pointer md:col-span-2 row-span-2 h-full">
                  <img src={exteriorImg} alt="Restaurant Exterior" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Maximize2 className="text-white w-10 h-10" />
                  </div>
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-4xl p-0 overflow-hidden bg-transparent border-none shadow-none">
                 <img src={exteriorImg} alt="Restaurant Exterior" className="w-full h-auto rounded-lg" />
              </DialogContent>
            </Dialog>

            <Dialog>
              <DialogTrigger asChild>
                <div className="group relative overflow-hidden rounded-xl cursor-pointer h-full">
                  <img src={donutImg} alt="Donut" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Maximize2 className="text-white w-10 h-10" />
                  </div>
                </div>
              </DialogTrigger>
               <DialogContent className="max-w-4xl p-0 overflow-hidden bg-transparent border-none shadow-none">
                 <img src={donutImg} alt="Donut" className="w-full h-auto rounded-lg" />
              </DialogContent>
            </Dialog>

            <Dialog>
              <DialogTrigger asChild>
                <div className="group relative overflow-hidden rounded-xl cursor-pointer h-full">
                  <img src={wrapImg} alt="Wrap" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Maximize2 className="text-white w-10 h-10" />
                  </div>
                </div>
              </DialogTrigger>
               <DialogContent className="max-w-4xl p-0 overflow-hidden bg-transparent border-none shadow-none">
                 <img src={wrapImg} alt="Wrap" className="w-full h-auto rounded-lg" />
              </DialogContent>
            </Dialog>

             <Dialog>
              <DialogTrigger asChild>
                <div className="group relative overflow-hidden rounded-xl cursor-pointer md:col-span-3 h-full">
                  <img src={pieImg} alt="Pie" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Maximize2 className="text-white w-10 h-10" />
                  </div>
                </div>
              </DialogTrigger>
               <DialogContent className="max-w-4xl p-0 overflow-hidden bg-transparent border-none shadow-none">
                 <img src={pieImg} alt="Pie" className="w-full h-auto rounded-lg" />
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </section>

      {/* RESERVATION SECTION */}
      <section id="reservations" className="py-20 relative bg-fixed bg-cover bg-center" style={{ backgroundImage: `url(${menuBgImg})` }}>
        <div className="absolute inset-0 bg-black/60" /> {/* Overlay */}
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden">
            <div className="p-8 md:p-10">
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-2">Reservar una Mesa</h2>
                <p className="text-muted-foreground">Asegura tu lugar para una velada inolvidable</p>
              </div>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="date"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Fecha</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant={"outline"}
                                  className={cn(
                                    "w-full pl-3 text-left font-normal border-input hover:bg-accent/10",
                                    !field.value && "text-muted-foreground"
                                  )}
                                >
                                  {field.value ? (
                                    format(field.value, "PPP")
                                  ) : (
                                    <span>Selecciona una fecha</span>
                                  )}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) =>
                                  date < new Date() || date < new Date("1900-01-01")
                                }
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="time"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Hora</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Selecciona una hora" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {["17:00", "18:00", "19:00", "20:00", "21:00"].map((time) => (
                                <SelectItem key={time} value={time}>{time}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="guests"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Personas</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Número de personas" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                                <SelectItem key={num} value={num.toString()}>{num} Personas</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                     <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nombre Completo</FormLabel>
                          <FormControl>
                            <Input placeholder="Tu nombre" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                     <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Teléfono</FormLabel>
                          <FormControl>
                            <Input placeholder="+1 867-899-8848" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                     <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input placeholder="Tim Hortons@mail.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="comments"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Comentarios Especiales (Opcional)</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Alergias, ocasión especial, etc." className="resize-none" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex flex-col gap-4 pt-4">
                    <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white py-6 text-lg">
                      Confirmar Reservación
                    </Button>
                    <p className="text-center text-sm text-muted-foreground">o</p>
                    <Button variant="outline" type="button" className="w-full gap-2 text-foreground" onClick={() => window.location.href = 'tel:+18678998848'}>
                      <Phone size={18} />
                      Llamar para reservar (+1 867-899-8848)
                    </Button>
                  </div>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-4">Lo que dicen nuestros clientes</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((review, i) => (
              <Card key={i} className="bg-white border-none shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-8 flex flex-col items-center text-center h-full">
                  <div className="w-16 h-16 rounded-full overflow-hidden mb-4 border-2 border-primary/20">
                    <img src={review.avatar} alt={review.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={16} 
                        className={i < review.rating ? "text-primary fill-primary" : "text-gray-300"} 
                      />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic mb-6">"{review.text}"</p>
                  <h4 className="font-bold text-foreground mt-auto">{review.name}</h4>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button variant="ghost" className="text-primary hover:bg-primary/10">
              Déjanos tu reseña en Google
            </Button>
          </div>
        </div>
      </section>

      {/* LOCATION & CONTACT */}
      <section id="contact" className="py-0 flex flex-col md:flex-row min-h-[500px]">
        <div className="w-full md:w-1/2 h-[400px] md:h-auto relative">
          {/* Map Placeholder - using an iframe for real map or image */}
           <iframe 
             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1152.0284488583626!2d-77.96280452331557!3d72.69931388147854!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4e61011500000001%3A0x9c4f1c9c4c4c4c4c!2sTim%20Hortons!5e0!3m2!1ses!2sca!4v1704231500000!5m2!1ses!2sca" 
             width="100%" 
             height="100%" 
             style={{ border: 0 }} 
             allowFullScreen 
             loading="lazy"
           ></iframe>
        </div>
        <div className="w-full md:w-1/2 bg-foreground text-white p-10 md:p-20 flex flex-col justify-center">
          <h2 className="text-4xl font-serif font-bold mb-8">Visítanos</h2>
          
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <MapPin className="text-primary w-6 h-6 mt-1" />
              <div>
                <h4 className="font-bold text-lg">Dirección</h4>
                <p className="text-white/70">Northern, Pond Inlet, NU X0A 0S0, Canadá</p>
                <p className="text-xs text-secondary mt-1">Estacionamiento gratuito disponible en la parte trasera.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="text-primary w-6 h-6 mt-1" />
              <div>
                <h4 className="font-bold text-lg">Teléfono</h4>
                <a href="tel:+18678998848" className="text-white/70 hover:text-white transition-colors">+1 867-899-8848</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="text-primary w-6 h-6 mt-1" />
              <div>
                <h4 className="font-bold text-lg">Email</h4>
                <a href="mailto:TimHortons@mail.com" className="text-white/70 hover:text-white transition-colors">TimHortons@mail.com</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="text-primary w-6 h-6 mt-1" />
              <div>
                <h4 className="font-bold text-lg">Horario de Servicio</h4>
                <p className="text-white/70">Lun - Vie: 07:00 AM - 10:00 PM</p>
                <p className="text-white/70">Sáb - Dom: 08:00 AM - 11:00 PM</p>
              </div>
            </div>
          </div>

          <div className="flex gap-4 mt-12">
            <a href="#" className="p-3 bg-white/10 rounded-full hover:bg-primary transition-colors">
              <Instagram size={24} />
            </a>
            <a href="#" className="p-3 bg-white/10 rounded-full hover:bg-primary transition-colors">
              <Facebook size={24} />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
