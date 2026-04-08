import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Package, Truck, Award, Zap, ShoppingCart, GlassWater, Pill,
  CheckCircle2, Cpu, Palette, Sparkles, Layers, FlaskConical, Droplets, Star, ChevronRight, MapPin, Mail, Phone
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import logoPath from "@assets/LOGOO_1775655652472.png";

const quoteSchema = z.object({
  projectName: z.string().min(2, "El nombre del proyecto o empresa es requerido"),
  name: z.string().min(2, "El nombre es requerido"),
  email: z.string().email("Correo electrónico inválido"),
  quantity: z.string().min(1, "La cantidad es requerida"),
  dimensions: z.string().min(1, "Las dimensiones son requeridas"),
  message: z.string().optional(),
});

type QuoteFormValues = z.infer<typeof quoteSchema>;

function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/584122574640?text=Hola%20Stickven,%20deseo%20una%20cotización"
      target="_blank"
      rel="noopener noreferrer"
      data-testid="button-whatsapp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-green-500 rounded-full shadow-lg hover:scale-110 hover:bg-green-600 transition-all duration-300"
      aria-label="Contactar por WhatsApp"
    >
      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.031 0C5.385 0 0 5.385 0 12.031c0 2.14.557 4.224 1.62 6.074L.203 24l6.046-1.587c1.782.977 3.791 1.493 5.864 1.493 6.646 0 12.031-5.385 12.031-12.031S18.677 0 12.031 0zm0 21.907c-1.802 0-3.568-.485-5.115-1.401l-.367-.217-3.805 1.002.997-3.712-.238-.378A9.972 9.972 0 0 1 1.996 12.03c0-5.534 4.504-10.035 10.035-10.035 5.532 0 10.034 4.501 10.034 10.035 0 5.533-4.502 10.034-10.034 10.034zm5.502-7.531c-.302-.151-1.785-.881-2.062-.981-.277-.101-.479-.151-.68.151-.201.302-.78 1.026-.956 1.238-.176.211-.352.238-.654.088-.302-.151-1.275-.469-2.428-1.332-.897-.671-1.503-1.502-1.68-1.804-.176-.302-.019-.465.132-.616.136-.136.302-.352.453-.528.151-.176.201-.302.302-.503.101-.201.05-.378-.025-.528-.075-.151-.68-1.636-.931-2.24-.245-.588-.496-.508-.68-.517-.176-.008-.378-.008-.579-.008-.201 0-.528.075-.805.378-.277.302-1.057 1.032-1.057 2.516 0 1.484 1.082 2.918 1.233 3.119.151.201 2.128 3.242 5.155 4.545.72.309 1.281.494 1.722.632.723.23 1.381.197 1.899.119.58-.088 1.785-.73 2.036-1.435.251-.705.251-1.309.176-1.435-.075-.126-.277-.201-.579-.352z" />
      </svg>
    </a>
  );
}

function SectionHeading({ title, subtitle, light = false, className = "" }: { title: string; subtitle?: string; light?: boolean; className?: string }) {
  return (
    <div className={`mb-12 ${className}`}>
      <h2 className={`text-3xl md:text-4xl font-bold tracking-tight mb-4 ${light ? "text-white" : "text-primary"}`}>{title}</h2>
      {subtitle && <p className={`text-lg max-w-2xl leading-relaxed ${light ? "text-white/70" : "text-muted-foreground"}`}>{subtitle}</p>}
      <div className={`w-20 h-1 mt-5 rounded-full ${light ? "bg-white/40" : "bg-primary/30"}`} />
    </div>
  );
}

export default function Home() {
  const { toast } = useToast();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const form = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      projectName: "",
      name: "",
      email: "",
      quantity: "",
      dimensions: "",
      message: "",
    },
  });

  const onSubmit = (data: QuoteFormValues) => {
    console.log(data);
    toast({
      title: "Presupuesto Solicitado",
      description: "Nos pondremos en contacto con usted a la brevedad. ¡Gracias!",
    });
    form.reset();
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">

      {/* ── NAVBAR ─────────────────────────────────────────── */}
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? "bg-white/96 backdrop-blur-sm shadow-sm py-3" : "bg-transparent py-5"}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <button onClick={() => scrollTo("hero")} className="flex items-center">
            <img src={logoPath} alt="Stickven logo" className={`h-9 w-auto transition-all duration-300 ${isScrolled ? "brightness-[0.2] saturate-0" : "brightness-0 invert"}`} />
          </button>

          <nav className="hidden md:flex items-center gap-8">
            {[
              { label: "Nosotros", id: "nosotros" },
              { label: "Productos", id: "productos" },
              { label: "Tecnología", id: "tecnologia" },
              { label: "Sectores", id: "sectores" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`text-sm font-medium tracking-wide transition-colors duration-200 hover:opacity-70 ${isScrolled ? "text-primary" : "text-white/90"}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <Button
            onClick={() => scrollTo("cotizar")}
            data-testid="button-cta-nav"
            className={`hidden md:inline-flex rounded-full px-6 text-sm font-semibold transition-all duration-200 ${isScrolled ? "bg-primary text-white hover:bg-primary/85" : "bg-white text-primary hover:bg-white/90"}`}
          >
            Solicitar Presupuesto
          </Button>
        </div>
      </header>

      {/* ── HERO ──────────────────────────────────────────── */}
      <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-primary">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0d1456] via-primary to-[#1a2a9e]" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1565793298595-6a879b1d9492?q=80&w=2071&auto=format&fit=crop')] bg-cover bg-center opacity-8 mix-blend-overlay" />
          <div className="absolute inset-0" style={{background: "radial-gradient(ellipse at 70% 50%, rgba(255,255,255,0.04) 0%, transparent 60%)"}} />
        </div>

        <div className="container mx-auto px-6 relative z-10 pt-32 pb-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 mb-8 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-widest text-white/90">Expertos en Etiquetado Industrial</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.05] mb-6">
              Etiquetas de<br />
              <span className="text-white/50">alta durabilidad</span><br />
              para su industria.
            </h1>

            <p className="text-lg text-white/75 mb-10 max-w-xl leading-relaxed">
              Fabricamos etiquetas en BOPP — resistentes al agua, aceites y refrigeración — y materiales térmicos para alimentos, licores y lubricantes.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => scrollTo("cotizar")}
                data-testid="button-hero-cta"
                size="lg"
                className="rounded-full px-8 h-13 text-base font-semibold bg-white text-primary hover:bg-white/90 transition-all duration-200 shadow-xl shadow-black/20"
              >
                Solicitar Presupuesto
              </Button>
              <Button
                onClick={() => scrollTo("productos")}
                variant="outline"
                size="lg"
                className="rounded-full px-8 h-13 text-base font-semibold bg-transparent border-white/30 text-white hover:bg-white/10 transition-all duration-200"
              >
                Ver Productos <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            <div className="mt-16 flex gap-10">
              {[
                { value: "+500", label: "Clientes atendidos" },
                { value: "100%", label: "BOPP de alta calidad" },
                { value: "24h", label: "Tiempo de respuesta" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-black text-white">{stat.value}</p>
                  <p className="text-xs text-white/50 font-medium mt-1 uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── NOSOTROS ──────────────────────────────────────── */}
      <section id="nosotros" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading
                title="Stickven G F C.A."
                subtitle="Especialistas en etiquetas de alta durabilidad para las industrias de alimentos, licores y lubricantes."
              />
              <p className="text-muted-foreground leading-relaxed mb-5">
                Entendemos que en estos sectores una etiqueta debe resistir condiciones extremas: humedad, aceites, refrigeración y manipulación constante. Por eso nuestro material protagonista es el BOPP — el polipropileno biorientado de mayor rendimiento disponible.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Operamos con tecnología de impresión digital HP Indigo y pronto incorporamos nuestra Flexo de 8 colores UV LED, para ofrecerle el más alto nivel de definición y color en cada lote.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { num: "100%", txt: "Calidad garantizada" },
                  { num: "+500", txt: "Clientes satisfechos" },
                  { num: "HP", txt: "Tecnología Indigo" },
                  { num: "8C", txt: "Flexo UV LED (pronto)" },
                ].map((s) => (
                  <div key={s.txt} className="border border-border p-5 rounded-2xl bg-muted/30 hover:border-primary/30 transition-colors duration-200">
                    <h4 className="text-3xl font-black text-primary mb-1">{s.num}</h4>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{s.txt}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1566274360959-b6a09ef9f2db?q=80&w=2070&auto=format&fit=crop"
                  alt="Rollos de polipropileno industrial"
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-primary p-6 rounded-2xl shadow-xl hidden md:block">
                <Award className="w-10 h-10 text-white mb-3" />
                <p className="font-bold text-white text-base">Calidad Premium</p>
                <p className="text-white/60 text-xs mt-1">Garantía total en cada lote</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PRODUCTOS ─────────────────────────────────────── */}
      <section id="productos" className="py-24 bg-muted/40 border-y border-border">
        <div className="container mx-auto px-6">
          <SectionHeading
            title="Nuestros Productos"
            subtitle="BOPP de alta durabilidad, materiales térmicos y servicios creativos para que su marca destaque en el anaquel."
            className="text-center flex flex-col items-center"
          />

          <div className="grid md:grid-cols-3 gap-8 mt-4">
            {/* BOPP Card */}
            <div className="group bg-white rounded-2xl p-8 border border-border hover:border-primary/40 hover:shadow-xl hover:shadow-primary/8 transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <div className="w-13 h-13 rounded-xl bg-primary/8 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Layers className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">Etiquetas BOPP</h3>
                <p className="text-sm text-muted-foreground mb-5 leading-relaxed">Polipropileno biorientado: resistente al agua, aceites, grasas y refrigeración.</p>
                <p className="text-xs font-semibold text-primary/60 uppercase tracking-wider mb-3">Sustratos</p>
                <ul className="space-y-2 mb-5">
                  {["Polipropileno Blanco", "Polipropileno Transparente", "Polipropileno Metalizado"].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-foreground/80">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
                <p className="text-xs font-semibold text-primary/60 uppercase tracking-wider mb-3">Acabados</p>
                <ul className="space-y-2">
                  {["Laminado Mate", "Laminado Brillante"].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-foreground/80">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Thermal Card */}
            <div className="group bg-white rounded-2xl p-8 border border-border hover:border-primary/40 hover:shadow-xl hover:shadow-primary/8 transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <div className="w-13 h-13 rounded-xl bg-primary/8 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <FlaskConical className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">Etiquetas Térmicas</h3>
                <p className="text-sm text-muted-foreground mb-5 leading-relaxed">Impresión térmica directa y por transferencia para logística, distribución y codificado en planta.</p>
                <p className="text-xs font-semibold text-primary/60 uppercase tracking-wider mb-3">Opciones</p>
                <ul className="space-y-2 mb-5">
                  {["Transferencia Térmica", "Térmico Directo"].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-foreground/80">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
                <p className="text-xs font-semibold text-primary/60 uppercase tracking-wider mb-3">Insumos Ribbon</p>
                <ul className="space-y-2">
                  {["Cinta Cera", "Cinta Resina", "Cinta Mixta"].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-foreground/80">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Servicios Creativos Card */}
            <div className="group bg-white rounded-2xl p-8 border border-border hover:border-primary/40 hover:shadow-xl hover:shadow-primary/8 transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <div className="w-13 h-13 rounded-xl bg-primary/8 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Palette className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">Servicios Creativos</h3>
                <p className="text-sm text-muted-foreground mb-5 leading-relaxed">Creación y renovación de identidad visual para productos nuevos y marcas en crecimiento.</p>

                <div className="space-y-4">
                  <div className="bg-muted/50 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <Sparkles className="w-4 h-4 text-primary" />
                      <p className="text-sm font-semibold text-primary">Diseño de Etiquetas</p>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">Creación de identidad visual completa para productos nuevos que quieren destacar desde el primer día.</p>
                  </div>
                  <div className="bg-muted/50 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <Star className="w-4 h-4 text-primary" />
                      <p className="text-sm font-semibold text-primary">Consultoría Estética</p>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">Reinventamos tu marca. Auditoría y renovación de etiquetas para destacar en el anaquel.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TECNOLOGÍA ────────────────────────────────────── */}
      <section id="tecnologia" className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-white/4 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-white/3 blur-2xl" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <SectionHeading
            title="Nuestra Tecnología"
            subtitle="Inversión constante en maquinaria de vanguardia para garantizar la más alta definición y capacidad productiva."
            light
          />

          <div className="grid md:grid-cols-2 gap-8 mt-4">
            {/* HP Indigo */}
            <div className="bg-white/8 border border-white/15 rounded-2xl p-8 hover:bg-white/12 transition-colors duration-300">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                  <Cpu className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">HP Indigo 4500ws</h3>
                  <p className="text-white/50 text-sm">Impresión Digital</p>
                </div>
              </div>
              <p className="text-white/70 leading-relaxed text-sm mb-5">
                Impresión digital de máxima definición para productos terminados. Calidad fotográfica, tiradas cortas y personalización variable sin sacrificar velocidad ni color.
              </p>
              <ul className="space-y-2">
                {[
                  "Hasta 7 tintas simultáneas",
                  "Resolución de 812 dpi",
                  "Tiradas cortas sin costo de preparación",
                  "Perfiles de color ICC certificados",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-white/80">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Flexo */}
            <div className="bg-white/8 border border-white/15 rounded-2xl p-8 hover:bg-white/12 transition-colors duration-300 relative overflow-hidden">
              <div className="absolute top-4 right-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                  Próximamente — Agosto
                </span>
              </div>
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Flexo 8 Colores UV LED</h3>
                  <p className="text-white/50 text-sm">Gran Lanzamiento</p>
                </div>
              </div>
              <p className="text-white/70 leading-relaxed text-sm mb-5">
                Nueva prensa flexográfica de 8 colores con curado UV LED. Mayor velocidad, colores más vivos y capacidad para tirajes de alto volumen.
              </p>
              <ul className="space-y-2">
                {[
                  "8 colores + barniz UV en línea",
                  "Curado instantáneo UV LED",
                  "Impresión en Film y Cartón",
                  "Empaques de medicinas y etiquetas farmacéuticas",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-white/80">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Wrap Around */}
            <div className="bg-white/8 border border-white/15 rounded-2xl p-8 hover:bg-white/12 transition-colors duration-300">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                  <Droplets className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Etiquetas Wrap Around</h3>
                  <p className="text-white/50 text-sm">Alta Capacidad</p>
                </div>
              </div>
              <p className="text-white/70 leading-relaxed text-sm">
                Producción de etiquetas Wrap Around en toneladas mensuales para bebidas, envases de licores y productos de consumo masivo. Registro automático de alta precisión para garantizar alineación perfecta en velocidades industriales.
              </p>
            </div>

            {/* Cold Foil */}
            <div className="bg-white/8 border border-white/15 rounded-2xl p-8 hover:bg-white/12 transition-colors duration-300">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Estampado en Frío (Cold Foil)</h3>
                  <p className="text-white/50 text-sm">Etiquetas Premium de Licores</p>
                </div>
              </div>
              <p className="text-white/70 leading-relaxed text-sm">
                Tecnología de estampado en frío para etiquetas premium de la industria licorera. Acabados metálicos de alto impacto visual sin los costos de la laminación tradicional. Perfecto para marcas que compiten en el segmento de lujo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTORES ──────────────────────────────────────── */}
      <section id="sectores" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <SectionHeading
            title="Sectores que Atendemos"
            subtitle="Adaptamos procesos, materiales y acabados a las normativas y exigencias visuales de cada industria."
            className="text-center flex flex-col items-center"
          />

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mt-4">
            {[
              { icon: ShoppingCart, name: "Alimentos" },
              { icon: GlassWater, name: "Bebidas" },
              { icon: Pill, name: "Farmacéutico" },
              { icon: Zap, name: "Licores" },
              { icon: Truck, name: "Logística" },
            ].map((market) => (
              <div
                key={market.name}
                className="flex flex-col items-center p-6 rounded-2xl border border-border bg-muted/30 hover:border-primary/40 hover:bg-primary/4 hover:shadow-md transition-all duration-300 group"
              >
                <market.icon className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
                <span className="font-semibold text-sm text-center text-foreground">{market.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VENTAJAS ──────────────────────────────────────── */}
      <section id="ventajas" className="py-24 bg-muted/30 border-y border-border">
        <div className="container mx-auto px-6">
          <SectionHeading
            title="Ventajas Competitivas"
            subtitle="¿Por qué las industrias venezolanas eligen a Stickven?"
          />

          <div className="grid md:grid-cols-3 gap-10 mt-4">
            {[
              {
                icon: Truck,
                title: "Entrega Rápida",
                text: "Procesos optimizados para mantener su línea de producción siempre abastecida, con los tiempos de entrega más competitivos del mercado.",
              },
              {
                icon: Package,
                title: "Variedad de Troqueles",
                text: "Catálogo extenso de formas y la capacidad de desarrollar cortes personalizados para cualquier tipo de envase o presentación.",
              },
              {
                icon: Award,
                title: "Impresión de Alta Definición",
                text: "Tecnología HP Indigo y Flexo UV que asegura colores exactos, textos nítidos y acabados de clase mundial en cada tirada.",
              },
            ].map((v) => (
              <div key={v.title} className="flex flex-col group">
                <div className="w-14 h-14 rounded-2xl bg-primary/8 flex items-center justify-center text-primary mb-5 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <v.icon className="w-7 h-7" />
                </div>
                <h4 className="text-lg font-bold text-primary mb-3">{v.title}</h4>
                <p className="text-muted-foreground leading-relaxed text-sm">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FORMULARIO ────────────────────────────────────── */}
      <section id="cotizar" className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="bg-white rounded-3xl shadow-2xl shadow-primary/10 overflow-hidden border border-border">
            <div className="grid md:grid-cols-5">
              <div className="md:col-span-2 bg-primary p-10 text-white flex flex-col justify-between">
                <div>
                  <h3 className="text-3xl font-black mb-4 leading-tight">Inicie su Proyecto</h3>
                  <p className="text-white/70 leading-relaxed mb-10 text-sm">
                    Complete el formulario con los detalles de su requerimiento y nuestro equipo industrial se pondrá en contacto en menos de 24 horas.
                  </p>

                  <div className="space-y-6">
                    <div>
                      <p className="text-xs text-white/40 font-semibold uppercase tracking-wider mb-1 flex items-center gap-1"><MapPin className="w-3 h-3" /> Dirección</p>
                      <p className="font-semibold text-white text-sm leading-snug">Centro de Servicios Plaza La Boyera,<br />Nivel NE, Local NE3</p>
                    </div>
                    <div>
                      <p className="text-xs text-white/40 font-semibold uppercase tracking-wider mb-1 flex items-center gap-1"><Mail className="w-3 h-3" /> Correo</p>
                      <a href="mailto:ventas@stickven.com" className="font-semibold text-white text-sm hover:text-white/70 transition-colors">ventas@stickven.com</a>
                    </div>
                    <div>
                      <p className="text-xs text-white/40 font-semibold uppercase tracking-wider mb-1 flex items-center gap-1"><Phone className="w-3 h-3" /> WhatsApp</p>
                      <a href="https://wa.me/584122574640?text=Hola%20Stickven,%20deseo%20una%20cotización" target="_blank" rel="noopener noreferrer" className="font-semibold text-white text-sm hover:text-white/70 transition-colors">+58 412 257 4640</a>
                    </div>
                  </div>
                </div>
                <div className="mt-10 pt-8 border-t border-white/15">
                  <p className="text-xs text-white/40">Empresa de impresión industrial de clase mundial.</p>
                </div>
              </div>

              <div className="md:col-span-3 p-10">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                    <FormField
                      control={form.control}
                      name="projectName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-semibold text-sm">Nombre de la Empresa o Proyecto *</FormLabel>
                          <FormControl>
                            <Input data-testid="input-project-name" placeholder="Ej. Distribuidora Los Andes" {...field} className="bg-muted/30 border-border focus:border-primary" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-semibold text-sm">Nombre y Apellido *</FormLabel>
                          <FormControl>
                            <Input data-testid="input-name" placeholder="Ej. Juan Pérez" {...field} className="bg-muted/30 border-border focus:border-primary" />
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
                          <FormLabel className="font-semibold text-sm">Correo Electrónico *</FormLabel>
                          <FormControl>
                            <Input data-testid="input-email" placeholder="ejemplo@empresa.com" {...field} className="bg-muted/30 border-border focus:border-primary" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="quantity"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-semibold text-sm">Cantidad Estimada *</FormLabel>
                            <FormControl>
                              <Input data-testid="input-quantity" placeholder="Ej. 10.000" {...field} className="bg-muted/30 border-border focus:border-primary" />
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
                            <FormLabel className="font-semibold text-sm">Dimensiones (Ancho x Alto) *</FormLabel>
                            <FormControl>
                              <Input data-testid="input-dimensions" placeholder="Ej. 10cm x 5cm" {...field} className="bg-muted/30 border-border focus:border-primary" />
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
                          <FormLabel className="font-semibold text-sm">Detalles Adicionales</FormLabel>
                          <FormControl>
                            <Textarea
                              data-testid="input-message"
                              placeholder="Material, acabado, sector industrial, tipo de envase..."
                              className="resize-none bg-muted/30 border-border focus:border-primary h-24"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      data-testid="button-submit-quote"
                      className="w-full h-12 text-base font-semibold rounded-xl bg-primary text-white hover:bg-primary/85 transition-colors duration-200"
                    >
                      Solicitar Presupuesto
                    </Button>
                  </form>
                </Form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────── */}
      <footer className="bg-primary pt-14 pb-8 text-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-10 mb-10">
            <div className="md:col-span-2">
              <img src={logoPath} alt="Stickven" className="h-8 w-auto mb-5 brightness-0 invert" />
              <p className="text-white/50 max-w-sm text-sm leading-relaxed">
                Especialistas en etiquetas BOPP de alta durabilidad para alimentos, licores y lubricantes en Venezuela.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-sm mb-4 uppercase tracking-wider text-white/60">Navegación</h4>
              <ul className="space-y-2">
                {[
                  { label: "Nosotros", id: "nosotros" },
                  { label: "Productos", id: "productos" },
                  { label: "Tecnología", id: "tecnologia" },
                  { label: "Sectores", id: "sectores" },
                ].map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => scrollTo(item.id)}
                      className="text-white/50 hover:text-white transition-colors text-sm"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-sm mb-4 uppercase tracking-wider text-white/60">Contacto</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2 text-white/60">
                  <MapPin className="w-4 h-4 text-white/40 shrink-0 mt-0.5" />
                  <span>Centro de Servicios Plaza La Boyera,<br />Nivel NE, Local NE3</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-white/40 shrink-0" />
                  <a href="mailto:ventas@stickven.com" className="text-white/60 hover:text-white transition-colors">ventas@stickven.com</a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-white/40 shrink-0" />
                  <a href="https://wa.me/584122574640?text=Hola%20Stickven,%20deseo%20una%20cotización" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">+58 412 257 4640</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/30">
            <p>© {new Date().getFullYear()} Stickven G F C.A. Todos los derechos reservados.</p>
            <p>Impresión industrial de clase mundial.</p>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
