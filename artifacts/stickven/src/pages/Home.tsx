import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Package, Truck, Award, Zap, Factory, ShoppingCart, GlassWater, Pill, Box, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

const quoteSchema = z.object({
  name: z.string().min(2, "El nombre es requerido"),
  email: z.string().email("Correo electrónico inválido"),
  company: z.string().min(2, "La empresa es requerida"),
  quantity: z.string().min(1, "La cantidad es requerida"),
  dimensions: z.string().min(1, "Las dimensiones son requeridas"),
  message: z.string().optional(),
});

type QuoteFormValues = z.infer<typeof quoteSchema>;

function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/584121234567"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-green-500 rounded-full shadow-lg hover:scale-110 transition-transform duration-300"
      aria-label="Contactar por WhatsApp"
    >
      <svg
        className="w-8 h-8 text-white"
        fill="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12.031 0C5.385 0 0 5.385 0 12.031c0 2.14.557 4.224 1.62 6.074L.203 24l6.046-1.587c1.782.977 3.791 1.493 5.864 1.493 6.646 0 12.031-5.385 12.031-12.031S18.677 0 12.031 0zm0 21.907c-1.802 0-3.568-.485-5.115-1.401l-.367-.217-3.805 1.002.997-3.712-.238-.378A9.972 9.972 0 0 1 1.996 12.03c0-5.534 4.504-10.035 10.035-10.035 5.532 0 10.034 4.501 10.034 10.035 0 5.533-4.502 10.034-10.034 10.034zm5.502-7.531c-.302-.151-1.785-.881-2.062-.981-.277-.101-.479-.151-.68.151-.201.302-.78 1.026-.956 1.238-.176.211-.352.238-.654.088-.302-.151-1.275-.469-2.428-1.332-.897-.671-1.503-1.502-1.68-1.804-.176-.302-.019-.465.132-.616.136-.136.302-.352.453-.528.151-.176.201-.302.302-.503.101-.201.05-.378-.025-.528-.075-.151-.68-1.636-.931-2.24-.245-.588-.496-.508-.68-.517-.176-.008-.378-.008-.579-.008-.201 0-.528.075-.805.378-.277.302-1.057 1.032-1.057 2.516 0 1.484 1.082 2.918 1.233 3.119.151.201 2.128 3.242 5.155 4.545.72.309 1.281.494 1.722.632.723.23 1.381.197 1.899.119.58-.088 1.785-.73 2.036-1.435.251-.705.251-1.309.176-1.435-.075-.126-.277-.201-.579-.352z" />
      </svg>
    </a>
  );
}

function SectionHeading({ title, subtitle, className = "" }: { title: string; subtitle?: string; className?: string }) {
  return (
    <div className={`mb-16 ${className}`}>
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-primary mb-4">{title}</h2>
      {subtitle && <p className="text-lg text-muted-foreground max-w-2xl">{subtitle}</p>}
      <div className="w-24 h-1.5 bg-secondary mt-6 rounded-full" />
    </div>
  );
}

export default function Home() {
  const { toast } = useToast();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const form = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      quantity: "",
      dimensions: "",
      message: "",
    },
  });

  const onSubmit = (data: QuoteFormValues) => {
    console.log(data);
    toast({
      title: "Presupuesto Solicitado",
      description: "Nos pondremos en contacto con usted a la brevedad.",
    });
    form.reset();
  };

  const scrollToQuote = () => {
    document.getElementById("cotizar")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* Navbar */}
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? "bg-white/95 backdrop-blur-sm shadow-sm py-4" : "bg-transparent py-6"}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Factory className={`w-8 h-8 ${isScrolled ? "text-primary" : "text-white"}`} />
            <span className={`text-xl font-bold tracking-tight ${isScrolled ? "text-primary" : "text-white"}`}>
              Stickven
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            {["Nosotros", "Productos", "Sectores", "Ventajas"].map((item) => (
              <button
                key={item}
                onClick={() => document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: "smooth" })}
                className={`text-sm font-medium transition-colors hover:text-secondary ${isScrolled ? "text-muted-foreground" : "text-white/90"}`}
              >
                {item}
              </button>
            ))}
          </nav>
          <Button onClick={scrollToQuote} variant={isScrolled ? "default" : "secondary"} className="hidden md:inline-flex rounded-full px-6">
            Solicitar Presupuesto
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 lg:min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-primary">
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-primary/80 mix-blend-multiply" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1565793298595-6a879b1d9492?q=80&w=2071&auto=format&fit=crop')] bg-cover bg-center opacity-10 grayscale mix-blend-overlay" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white border border-white/20 mb-6 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-medium uppercase tracking-wider">Expertos en Soluciones de Etiquetado Industrial</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-6">
              Precisión industrial para marcas que <span className="text-secondary">destacan.</span>
            </h1>
            <p className="text-xl text-white/80 mb-10 max-w-2xl leading-relaxed">
              Fabricación de etiquetas autoadhesivas en BOPP (resistente al agua, aceites y refrigeración) y materiales térmicos. Soluciones de alta durabilidad para alimentos, licores y lubricantes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={scrollToQuote} size="lg" className="rounded-full px-8 h-14 text-base bg-secondary text-primary hover:bg-secondary/90 transition-all duration-300 shadow-lg shadow-secondary/20">
                Solicitar Presupuesto
              </Button>
              <Button onClick={() => document.getElementById("productos")?.scrollIntoView({ behavior: "smooth" })} variant="outline" size="lg" className="rounded-full px-8 h-14 text-base bg-transparent border-white/30 text-white hover:bg-white/10 transition-all duration-300">
                Ver Productos
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Identity / About */}
      <section id="nosotros" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading title="Stickven G F C.A." subtitle="Especialistas en etiquetas de alta durabilidad para la industria venezolana." />
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Somos especialistas en etiquetas de alta durabilidad para las industrias de alimentos, licores y lubricantes. Entendemos que en estos sectores, una etiqueta debe resistir condiciones extremas: humedad, aceites, refrigeración y manipulación constante.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Fabricamos sobre polipropileno biorientado (BOPP) con maquinaria de alta precisión, garantizando cortes perfectos, colores vibrantes y adhesivos de alto desempeño para los entornos más exigentes.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="border border-border p-6 rounded-2xl bg-card">
                  <h4 className="text-4xl font-bold text-primary mb-2">100%</h4>
                  <p className="text-sm font-medium text-muted-foreground">Calidad Garantizada</p>
                </div>
                <div className="border border-border p-6 rounded-2xl bg-card">
                  <h4 className="text-4xl font-bold text-primary mb-2">+500</h4>
                  <p className="text-sm font-medium text-muted-foreground">Clientes Satisfechos</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl relative">
                <img src="https://images.unsplash.com/photo-1566274360959-b6a09ef9f2db?q=80&w=2070&auto=format&fit=crop" alt="Rollos de polipropileno industrial" className="object-cover w-full h-full grayscale-[20%]" />
                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-secondary p-8 rounded-2xl shadow-xl hidden md:block">
                <Award className="w-12 h-12 text-primary mb-4" />
                <p className="font-bold text-primary text-xl">Calidad Premium</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="productos" className="py-24 bg-muted/50 border-y border-border">
        <div className="container mx-auto px-6">
          <SectionHeading 
            title="Nuestros Productos" 
            subtitle="Especializados en BOPP y materiales térmicos de alta durabilidad para las industrias más exigentes de Venezuela." 
            className="text-center flex flex-col items-center" 
          />
          
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="group bg-card rounded-2xl p-8 border border-border hover:border-secondary transition-all duration-300 hover:shadow-xl hover:shadow-secondary/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
                <Package className="w-24 h-24 text-primary" />
              </div>
              <div className="w-14 h-14 rounded-xl bg-primary/5 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <Package className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Etiquetas BOPP</h3>
              <p className="text-muted-foreground mb-6">Polipropileno biorientado: resistente al agua, aceites, grasas y refrigeración. Ideal para alimentos, licores y lubricantes.</p>
              <ul className="space-y-3">
                {["Mate", "Brillante", "Metalizado", "Transparente"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm font-medium text-primary/80">
                    <CheckCircle2 className="w-4 h-4 text-secondary" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="group bg-card rounded-2xl p-8 border border-border hover:border-secondary transition-all duration-300 hover:shadow-xl hover:shadow-secondary/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
                <Box className="w-24 h-24 text-primary" />
              </div>
              <div className="w-14 h-14 rounded-xl bg-primary/5 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <Box className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Etiquetas Térmicas</h3>
              <p className="text-muted-foreground mb-6">Soluciones de impresión térmica directa y transferencia para logística, distribución y codificado en planta.</p>
              <ul className="space-y-3">
                {["Térmica Directa", "Transferencia Térmica", "Fluorescente"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm font-medium text-primary/80">
                    <CheckCircle2 className="w-4 h-4 text-secondary" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="group bg-card rounded-2xl p-8 border border-border hover:border-secondary transition-all duration-300 hover:shadow-xl hover:shadow-secondary/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
                <Factory className="w-24 h-24 text-primary" />
              </div>
              <div className="w-14 h-14 rounded-xl bg-primary/5 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <Factory className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Insumos y Ribbons</h3>
              <p className="text-muted-foreground mb-6">Cintas Ribbon de transferencia térmica compatibles con las principales impresoras industriales de planta.</p>
              <ul className="space-y-3">
                {["Cinta Cera", "Cinta Resina", "Cinta Mixta"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm font-medium text-primary/80">
                    <CheckCircle2 className="w-4 h-4 text-secondary" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Markets */}
      <section id="sectores" className="py-24 bg-primary text-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Sectores que Atendemos</h2>
            <p className="text-lg text-white/70 max-w-2xl">Adaptamos nuestros procesos a las estrictas normativas y requerimientos visuales de cada industria.</p>
            <div className="w-24 h-1.5 bg-secondary mt-6 rounded-full" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {[
              { icon: ShoppingCart, name: "Alimentos" },
              { icon: GlassWater, name: "Bebidas" },
              { icon: Pill, name: "Farmacéutico" },
              { icon: Zap, name: "Licores" },
              { icon: Truck, name: "Logística" },
            ].map((market) => (
              <div key={market.name} className="flex flex-col items-center p-6 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors duration-300">
                <market.icon className="w-12 h-12 text-secondary mb-4" />
                <span className="font-semibold text-lg">{market.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section id="ventajas" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <SectionHeading title="Nuestras Ventajas Competitivas" subtitle="¿Por qué las industrias venezolanas eligen a Stickven?" />
          
          <div className="grid md:grid-cols-3 gap-12 mt-12">
            <div className="flex flex-col">
              <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center text-primary mb-6">
                <Zap className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-primary mb-3">Entrega Rápida</h4>
              <p className="text-muted-foreground leading-relaxed">Optimizamos nuestros procesos de producción para garantizar tiempos de entrega que mantienen su línea de producción siempre en movimiento.</p>
            </div>
            
            <div className="flex flex-col">
              <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center text-primary mb-6">
                <Box className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-primary mb-3">Variedad de Troqueles</h4>
              <p className="text-muted-foreground leading-relaxed">Contamos con un extenso catálogo de troqueles y la capacidad de desarrollar cortes personalizados para envases de cualquier forma.</p>
            </div>

            <div className="flex flex-col">
              <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center text-primary mb-6">
                <Award className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-primary mb-3">Impresión de Alta Definición</h4>
              <p className="text-muted-foreground leading-relaxed">Tecnología de impresión avanzada que asegura colores precisos, textos nítidos y acabados perfectos en cada etiqueta.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Form */}
      <section id="cotizar" className="py-24 bg-muted/30 border-t border-border">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="bg-card rounded-3xl shadow-xl overflow-hidden border border-border">
            <div className="grid md:grid-cols-5">
              <div className="md:col-span-2 bg-primary p-10 text-white flex flex-col justify-between">
                <div>
                  <h3 className="text-3xl font-bold mb-4">Inicie su Proyecto</h3>
                  <p className="text-white/80 leading-relaxed mb-8">Complete el formulario con los detalles de su requerimiento y nuestro equipo de ventas industriales se pondrá en contacto en menos de 24 horas.</p>
                  
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <Factory className="w-6 h-6 text-secondary" />
                      <div>
                        <p className="text-sm font-medium text-white/60">Planta Principal</p>
                        <p className="font-semibold">Caracas, Venezuela</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="md:col-span-3 p-10">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nombre y Apellido</FormLabel>
                            <FormControl>
                              <Input placeholder="Ej. Juan Pérez" {...field} className="bg-background" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="company"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Empresa</FormLabel>
                            <FormControl>
                              <Input placeholder="Nombre de su empresa" {...field} className="bg-background" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Correo Electrónico</FormLabel>
                          <FormControl>
                            <Input placeholder="ejemplo@empresa.com" {...field} className="bg-background" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="quantity"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Cantidad Estimada</FormLabel>
                            <FormControl>
                              <Input placeholder="Ej. 10.000" {...field} className="bg-background" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="dimensions"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Dimensiones (Ancho x Alto)</FormLabel>
                            <FormControl>
                              <Input placeholder="Ej. 10cm x 5cm" {...field} className="bg-background" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Detalles Adicionales (Opcional)</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Material preferido, colores, tipo de envase..." 
                              className="resize-none bg-background h-24" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button type="submit" className="w-full h-12 text-base rounded-xl bg-primary text-white hover:bg-primary/90">
                      Solicitar Presupuesto
                    </Button>
                  </form>
                </Form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary pt-16 pb-8 text-white border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <Factory className="w-8 h-8 text-secondary" />
                <span className="text-2xl font-bold tracking-tight">Stickven</span>
              </div>
              <p className="text-white/60 max-w-md mb-6 leading-relaxed">
                Especialistas en etiquetas BOPP de alta durabilidad para las industrias de alimentos, licores y lubricantes en Venezuela.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">Navegación</h4>
              <ul className="space-y-3">
                {["Nosotros", "Productos", "Sectores", "Ventajas"].map((item) => (
                  <li key={item}>
                    <button 
                      onClick={() => document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: "smooth" })}
                      className="text-white/60 hover:text-secondary transition-colors"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">Contacto</h4>
              <ul className="space-y-3 text-white/60">
                <li>Caracas, Venezuela</li>
                <li>info@stickven.com</li>
                <li>+58 412 1234567</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/40">
            <p>© {new Date().getFullYear()} Stickven G F C.A. Todos los derechos reservados.</p>
            <p>Diseñado con precisión industrial.</p>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}