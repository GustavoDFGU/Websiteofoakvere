import React, { useState, useEffect } from "react";
import { 
  Menu, X, Phone, Mail, Instagram, Facebook, 
  ChevronRight, ArrowRight, ShieldCheck, Settings, 
  UserCheck, Check, Calendar, Clock, MapPin
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ShaderAnimation } from "@/components/ui/shader-animation";
import { Hero as AnimatedHero } from "@/components/ui/animated-hero";

// Types
type Page = "home" | "services" | "projects" | "about" | "contact";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Top Info Bar */}
      <div className="bg-black text-white py-2 text-[9px] font-bold uppercase tracking-[0.4em] text-center z-[60] relative">
        Calidad Artesanal desde 2014 • Estándares de Exportación • Diseño Premium
      </div>

      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-black backdrop-blur-md shadow-md py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-12 flex justify-between items-center">
          <div 
            className="cursor-pointer flex items-center"
            onClick={() => navigateTo("home")}
          >
            <span className={`text-2xl font-bold tracking-tight uppercase ${scrolled ? "text-white" : "text-white"}`}>
              OAKVERA<span className="text-white">MX</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10">
            <MenuLink label="Inicio" active={currentPage === "home"} onClick={() => navigateTo("home")} scrolled={scrolled} />
            <MenuLink label="Servicios" active={currentPage === "services"} onClick={() => navigateTo("services")} scrolled={scrolled} />
            <MenuLink label="Proyectos" active={currentPage === "projects"} onClick={() => navigateTo("projects")} scrolled={scrolled} />
            <MenuLink label="Nosotros" active={currentPage === "about"} onClick={() => navigateTo("about")} scrolled={scrolled} />
            <button 
              onClick={() => navigateTo("contact")}
              className={`px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] transition-all hover:bg-opacity-90 ${
                scrolled 
                  ? "bg-white text-ink" 
                  : "bg-ink text-white"
              }`}
            >
              Cotizar Proyecto
            </button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className={scrolled || isMenuOpen ? "text-black" : "text-white"} />
            ) : (
              <Menu className={scrolled ? "text-black" : "text-white"} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-black pt-24 px-8 md:hidden text-white"
          >
            <div className="flex flex-col gap-6 text-xl font-serif">
              <button onClick={() => navigateTo("home")} className="text-left border-b border-white/10 pb-4">Inicio</button>
              <button onClick={() => navigateTo("services")} className="text-left border-b border-white/10 pb-4">Servicios</button>
              <button onClick={() => navigateTo("projects")} className="text-left border-b border-white/10 pb-4">Proyectos</button>
              <button onClick={() => navigateTo("about")} className="text-left border-b border-white/10 pb-4">Nosotros</button>
              <button onClick={() => navigateTo("contact")} className="text-left text-white font-bold italic">Cotizar Proyecto</button>
            </div>
            <div className="mt-12 flex gap-4 text-white/50">
              <Instagram size={24} />
              <Facebook size={24} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {currentPage === "home" && <HomePage navigateTo={navigateTo} />}
          {currentPage === "services" && <ServicesPage navigateTo={navigateTo} />}
          {currentPage === "projects" && <ProjectsPage />}
          {currentPage === "about" && <AboutPage />}
          {currentPage === "contact" && <ContactPage />}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-black text-white py-8 border-t border-gray-900">
        <div className="max-w-7xl mx-auto px-12 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold tracking-[0.2em] uppercase">
          <div className="flex items-center gap-2">
            <span>&copy; {new Date().getFullYear()} Oakveramx</span>
            <span className="text-gray-600">|</span>
            <span className="text-gray-400">Carpintería Fina</span>
          </div>
          
          <div className="flex gap-10 text-gray-400">
            <span className="hover:text-white transition-colors cursor-default">Garantía de 10 Años</span>
            <span className="hover:text-white transition-colors cursor-default">Materiales Premium</span>
            <span className="hover:text-white transition-colors cursor-default">Instalación Profesional</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

// --- Components ---

function MenuLink({ label, active, onClick, scrolled }: { label: string, active: boolean, onClick: () => void, scrolled: boolean }) {
  return (
    <button 
      onClick={onClick}
      className={`text-[10px] font-bold uppercase tracking-[0.2em] transition-all relative py-1 ${
        scrolled 
          ? active ? "text-ink border-b border-black" : "text-gray-500 hover:text-black" 
          : active ? "text-white border-b border-white" : "text-white/60 hover:text-white"
      }`}
    >
      {label}
    </button>
  );
}

function SocialIcon({ icon }: { icon: React.ReactNode }) {
  return (
    <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-wood-dark transition-all">
      {icon}
    </a>
  );
}

// --- Page Components ---

function HomePage({ navigateTo }: { navigateTo: (p: Page) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Animated Hero Section */}
      <section className="relative pt-20 overflow-hidden bg-oak-brown wood-texture">
        <AnimatedHero navigateTo={navigateTo} />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-atmore-brown to-transparent" />
      </section>

      {/* Value Proposition */}
      <section className="py-24 bg-oak-brown wood-texture">
        <div className="max-w-7xl mx-auto px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <ValueCard 
              icon={<ShieldCheck className="text-white" size={32} />}
              title="Durabilidad"
              description="Nuestros diseños cuentan con una garantía de hasta 10 años, respaldando la calidad de cada ensamble."
            />
            <ValueCard 
              icon={<Settings className="text-white" size={32} />}
              title="Estándares EE.UU."
              description="Utilizamos técnicas modernas de herrajes y acabados premium que superan las expectativas del mercado."
            />
            <ValueCard 
              icon={<UserCheck className="text-white" size={32} />}
              title="Personalizado"
              description="Cada mueble es diseñado desde cero para adaptarse perfectamente a tus espacios y estilo de vida."
            />
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-atmore-brown overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <h4 className="text-white/60 font-bold tracking-[0.3em] uppercase text-[10px] mb-4">Nuestros Servicios</h4>
              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight">Soluciones integrales para cada rincón</h2>
            </div>
            <button 
              onClick={() => navigateTo("services")}
              className="text-white font-bold uppercase text-[11px] tracking-[0.2em] flex items-center gap-2 hover:gap-3 transition-all"
            >
              Ver todos los servicios <ArrowRight size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <ServicePreviewCard title="Closets" image="https://images.unsplash.com/photo-1595428774223-ef52624120ec?auto=format&fit=crop&q=80&w=600" />
            <ServicePreviewCard title="Vestidores" image="https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&q=80&w=600" />
            <ServicePreviewCard title="Cocinas" image="https://images.unsplash.com/photo-1556911220-e15224bbaf40?auto=format&fit=crop&q=80&w=600" />
            <ServicePreviewCard title="Bares" image="https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&q=80&w=600" />
            <ServicePreviewCard title="Gabinetes" image="https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&q=80&w=600" />
          </div>
        </div>
      </section>

      {/* Featured Projects Grid */}
      <section className="py-24 bg-oak-brown">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4 text-white">Proyectos Destacados</h2>
            <div className="w-24 h-1 bg-white/20 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ProjectCardLarge 
              title="Residencia Chapultepec" 
              category="Cocina Integral" 
              image="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=1200"
            />
            <div className="grid grid-cols-1 gap-8">
              <ProjectCardSmall 
                title="Symmetry Closet" 
                category="Organización" 
                image="https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&q=80&w=800"
              />
              <ProjectCardSmall 
                title="Bar Polanco" 
                category="Social" 
                image="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Innovation & Tools Section */}
      <section className="py-24 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-12">
          <div className="max-w-4xl mx-auto space-y-12 text-center">
            <div>
              <h4 className="label-bold mb-4 text-white/50">Nuestra Tecnología</h4>
              <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight mb-8">
                Innovación en cada herramienta
              </h2>
              <p className="text-white/60 leading-relaxed font-light text-lg max-w-2xl mx-auto">
                No solo dependemos del talento humano; invertimos en maquinaria de última generación y herramientas de precisión que nos permiten ejecutar diseños complejos con una exactitud milimétrica.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
              <ToolThumbnail 
                title="Sierras Milwaukee" 
                image="https://images.unsplash.com/photo-1503387762-592dea58ef21?auto=format&fit=crop&q=80&w=400" 
              />
              <ToolThumbnail 
                title="Fresa CNC" 
                image="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=400" 
              />
              <ToolThumbnail 
                title="Acabado UV" 
                image="https://images.unsplash.com/photo-1541888941255-65801829c327?auto=format&fit=crop&q=80&w=400" 
              />
              <ToolThumbnail 
                title="Medición Digital" 
                image="https://images.unsplash.com/photo-1565153205128-4ce3683f23a9?auto=format&fit=crop&q=80&w=400" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-white relative overflow-hidden text-oak-brown">
        <div className="absolute inset-0 opacity-5 wood-texture bg-white" />
        <div className="relative max-w-4xl mx-auto px-12 text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">Diseñamos el espacio que imaginas</h2>
          <p className="text-xl opacity-70 mb-12 font-light">Permítenos transformar tu visión en una realidad duradera con calidad excepcional.</p>
          <button 
            onClick={() => navigateTo("contact")}
            className="px-12 py-5 bg-oak-brown text-white text-xs font-bold uppercase tracking-widest hover:bg-opacity-90 transition-all shadow-2xl"
          >
            Cotizar ahora
          </button>
        </div>
      </section>
    </motion.div>
  );
}

function ValueCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="border-l-2 border-white pl-6 py-2 group">
      <div className="mb-4 text-white">
        {icon}
      </div>
      <h3 className="text-sm font-bold uppercase tracking-[0.1em] mb-2">{title}</h3>
      <p className="text-xs text-white/60 leading-relaxed font-light">{description}</p>
    </div>
  );
}

function ServicePreviewCard({ title, image }: { title: string, image: string }) {
  return (
    <div className="relative h-96 group overflow-hidden rounded-2xl cursor-pointer">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute bottom-6 left-6">
        <h3 className="text-white text-xl font-serif">{title}</h3>
      </div>
    </div>
  );
}

function ProjectCardLarge({ title, category, image }: { title: string, category: string, image: string }) {
  return (
    <div className="group relative h-[600px] overflow-hidden cursor-pointer border-r border-white/10">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-10">
        <span className="text-white font-bold tracking-[0.2em] uppercase text-[10px] mb-2">{category}</span>
        <h3 className="text-white text-3xl font-bold tracking-tight">{title}</h3>
      </div>
    </div>
  );
}

function ProjectCardSmall({ title, category, image }: { title: string, category: string, image: string }) {
  return (
    <div className="group relative h-[284px] overflow-hidden cursor-pointer border border-white/5">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
        <span className="text-white font-bold tracking-[0.2em] uppercase text-[10px] mb-1">{category}</span>
        <h3 className="text-white text-xl font-bold tracking-tight">{title}</h3>
      </div>
    </div>
  );
}

function ToolThumbnail({ title, image }: { title: string, image: string }) {
  return (
    <div className="relative h-32 group overflow-hidden border border-white/10">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-60 group-hover:opacity-100" 
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-black/20" />
      <div className="absolute bottom-3 left-3">
        <p className="text-[10px] font-bold uppercase tracking-widest text-white">{title}</p>
      </div>
    </div>
  );
}

function ServicesPage({ navigateTo }: { navigateTo: (p: Page) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24 bg-oak-brown"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <div className="mb-4">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white">Nuestro Catálogo</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6 text-white">Nuestros Servicios</h1>
          <p className="text-xl text-white/60 max-w-2xl mx-auto italic font-serif">
            "Soluciones funcionales, elegantes y duraderas para tu hogar"
          </p>
        </div>

        <div className="space-y-32">
          <ServiceSection 
            title="Closets" 
            tagline="Organización moderna y eficiente"
            description="Diseñamos sistemas de almacenamiento inteligentes que maximizan cada centímetro. Desde interiores personalizados hasta puertas con acabados de alta gama."
            image="https://images.unsplash.com/photo-1595428774223-ef52624120ec?auto=format&fit=crop&q=80&w=1000"
            reverse={false}
          />
          <ServiceSection 
            title="Vestidores" 
            tagline="Elegancia personalizada"
            description="Crea el vestidor de tus sueños. Espacios diseñados para exhibir tu colección con iluminación integrada, espejos premium y acabados aterciopelados."
            image="https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&q=80&w=1000"
            reverse={true}
          />
          <ServiceSection 
            title="Cocinas" 
            tagline="Diseño moderno y resistente"
            description="El corazón del hogar merece materiales de primera. Fabricamos cocinas resistentes a la humedad y el uso rudo, con herrajes de cierre suave y estética impecable."
            image="https://images.unsplash.com/photo-1556911220-e15224bbaf40?auto=format&fit=crop&q=80&w=1000"
            reverse={false}
          />
          <ServiceSection 
            title="Bares" 
            tagline="Espacios sociales con estilo"
            description="Diseñamos áreas de entretenimiento que se convierten en el punto focal de tus reuniones. Cavas integradas, barras sólidas y gabinetes especializados."
            image="https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&q=80&w=1000"
            reverse={true}
          />
          <ServiceSection 
            title="Gabinetes" 
            tagline="Soluciones totalmente personalizadas"
            description="Muebles de TV, libreros, y gabinetes de baño. Cualquier necesidad de almacenamiento la transformamos en una pieza de diseño funcional."
            image="https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&q=80&w=1000"
            reverse={false}
          />
        </div>
      </div>
    </motion.div>
  );
}

function ServiceSection({ title, tagline, description, image, reverse }: { title: string, tagline: string, description: string, image: string, reverse: boolean }) {
  return (
    <div className={`flex flex-col ${reverse ? "md:flex-row-reverse" : "md:flex-row"} items-center gap-12 md:gap-20`}>
      <div className="flex-1 space-y-6">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">{title}</h2>
        <p className="text-white/60 font-bold uppercase text-[10px] tracking-[0.2em]">{tagline}</p>
        <p className="text-white/80 leading-relaxed text-lg font-light">{description}</p>
        <div className="pt-4">
          <ul className="space-y-3">
            {["Materiales Premium", "Instalación Profesional", "Diseño a Medida"].map((item) => (
              <li key={item} className="flex items-center gap-3 text-white text-sm font-medium">
                <Check size={18} className="text-white" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="flex-1 w-full h-[500px] overflow-hidden shadow-2xl border-t-8 border-white">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover" 
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  );
}

function ProjectsPage() {
  const [filter, setFilter] = useState("Todos");
  const categories = ["Todos", "Cocinas", "Closets", "Social", "Residencial"];
  
  const projects = [
    { title: "Villa Esmeralda", category: "Cocinas", image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d" },
    { title: "Symmetry Closet", category: "Closets", image: "https://images.unsplash.com/photo-1595428774223-ef52624120ec" },
    { title: "Bar Polanco", category: "Social", image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b" },
    { title: "Apartamento Reforma", category: "Residencial", image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6" },
    { title: "Cocina Contemporánea", category: "Cocinas", image: "https://images.unsplash.com/photo-1556911220-e15224bbaf40" },
    { title: "Vestidor Master", category: "Closets", image: "https://images.unsplash.com/photo-1558997519-83ea9252edf8" },
  ];

  const filteredProjects = filter === "Todos" ? projects : projects.filter(p => p.category === filter);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24 bg-oak-brown"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h1 className="text-5xl font-serif mb-4 text-white">Nuestro Trabajo</h1>
          <p className="text-white/60 text-lg">Cada proyecto refleja calidad y detalle</p>
        </div>

        <div className="flex flex-wrap gap-4 mb-12">
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                filter === cat ? "bg-white text-oak-brown" : "border border-white/20 hover:border-white text-white/70"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div 
              layout
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="group relative h-80 overflow-hidden rounded-2xl cursor-pointer"
            >
              <img 
                src={`${project.image}?auto=format&fit=crop&q=80&w=800`} 
                alt={project.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
                <span className="text-wood-light text-xs uppercase tracking-widest mb-1">{project.category}</span>
                <h3 className="text-white text-xl font-serif">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function AboutPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-20 items-center mb-32">
          <div className="flex-1 order-2 md:order-1">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1581450233633-59698df4f6d3?auto=format&fit=crop&q=80&w=800" 
                alt="Madera y Herramientas" 
                className="rounded-3xl shadow-2xl w-full" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-10 -right-10 bg-white text-oak-brown p-12 rounded-2xl hidden md:block">
                <span className="text-6xl font-serif block mb-2">10+</span>
                <span className="text-sm uppercase tracking-widest opacity-70">Años de maestría</span>
              </div>
            </div>
          </div>
          <div className="flex-1 space-y-8 order-1 md:order-2 text-white">
            <h1 className="text-5xl font-serif">Sobre Nosotros</h1>
            <p className="text-xl opacity-80 leading-relaxed font-light">
              En Oakveramx combinamos la experiencia de la carpintería mexicana con técnicas modernas de Estados Unidos para crear muebles duraderos y de alta calidad.
            </p>
            <p className="opacity-60 leading-relaxed">
              Nuestra pasión por la madera nos ha llevado a perfeccionar procesos que garantizan la longevidad de cada pieza. No solo fabricamos muebles; creamos soluciones a medida que transforman casas en hogares.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
              <div>
                <h4 className="text-white font-serif text-2xl mb-2">Equipo de Expertos</h4>
                <p className="text-sm opacity-60">2 Maestros especialistas en alta precisión.</p>
              </div>
              <div>
                <h4 className="text-white font-serif text-2xl mb-2">Pasión por el Detalle</h4>
                <p className="text-sm opacity-60">Selección manual de maderas y herrajes.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <section className="bg-white/5 rounded-[3rem] p-12 md:p-24 backdrop-blur-sm border border-white/5">
          <h2 className="text-4xl font-serif mb-16 text-center text-white">¿Por qué elegir Oakveramx?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12">
            <SimpleBenefit icon={<ShieldCheck />} title="Garantía 10 años" />
            <SimpleBenefit icon={<Check />} title="Materiales premium" />
            <SimpleBenefit icon={<UserCheck />} title="Instalación profesional" />
            <SimpleBenefit icon={<Settings />} title="Diseño personalizado" />
            <SimpleBenefit icon={<ArrowRight />} title="Acabados modernos" />
          </div>
        </section>

        {/* Technology Foundation */}
        <section className="mt-32 border-t border-white/10 pt-24 mb-12">
          <div className="max-w-3xl mx-auto text-center">
            <span className="label-bold mb-4 block text-white">Nuestra Infraestructura</span>
            <h2 className="text-4xl font-bold tracking-tight mb-8 text-white">Precisión Digital en Cada Corte</h2>
            <p className="text-white/60 leading-relaxed mb-12 font-light">
              Así como seleccionamos la mejor madera, elegimos la infraestructura más sólida para nuestro diseño digital. 
              Utilizamos estándares de vanguardia para garantizar que su experiencia sea tan impecable como nuestros acabados.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center uppercase tracking-widest leading-relaxed">
              <div className="p-8 bg-black/10 border border-white/5">
                <h4 className="font-bold text-xs mb-3 text-white">Shadcn Structure</h4>
                <p className="text-[10px] text-white/50">Componentes modulares y reutilizables bajo estándares de arquitectura moderna.</p>
              </div>
              <div className="p-8 bg-black/10 border border-white/5">
                <h4 className="font-bold text-xs mb-3 text-white">Tailwind CSS</h4>
                <p className="text-[10px] text-white/50">Estilizado de alta velocidad y diseño responsivo sin compromisos estéticos.</p>
              </div>
              <div className="p-8 bg-black/10 border border-white/5">
                <h4 className="font-bold text-xs mb-3 text-white">TypeScript</h4>
                <p className="text-[10px] text-white/50">Tipado fuerte y precisión lógica para un sitio web robusto y libre de errores.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </motion.div>
  );
}

function SimpleBenefit({ icon, title }: { icon: React.ReactNode, title: string }) {
  return (
    <div className="text-center space-y-4">
      <div className="w-16 h-16 bg-white/10 border border-white/10 rounded-2xl shadow-sm flex items-center justify-center text-white mx-auto">
        {React.isValidElement(icon) ? React.cloneElement(icon as React.ReactElement<any>, { size: 28 }) : null}
      </div>
      <h4 className="font-medium text-white">{title}</h4>
    </div>
  );
}

function ContactPage() {
  const [bookingStep, setBookingStep] = useState(1);
  const [formData, setFormData] = useState({
    nombre: "", telefono: "", correo: "", proyecto: "Closets", mensaje: "", fecha: "", hora: ""
  });

  const availableHours = ["09:00 AM", "11:00 AM", "01:00 PM", "04:00 PM", "06:00 PM"];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24 bg-oak-brown text-white"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h1 className="text-5xl font-serif mb-4">Comienza tu proyecto hoy</h1>
            <p className="text-xl opacity-70 mb-12 font-light">Cuéntanos sobre tu espacio y programemos una visita para cotizar sin compromiso.</p>
            
            <div className="space-y-8">
              <ContactInfo icon={<Phone />} label="Llámanos" value="+52 (555) 123-4567" />
              <ContactInfo icon={<Mail />} label="Escríbenos" value="hola@oakveramx.com" />
              <ContactInfo icon={<MapPin />} label="Estamos en" value="Ciudad de México y Área Metropolitana" />
            </div>

            <div className="mt-16 p-8 bg-white/5 rounded-2xl border border-white/10">
              <h4 className="font-serif text-xl mb-4 italic">Nuestro compromiso</h4>
              <p className="opacity-60 text-sm leading-relaxed">
                Respondemos a todas las solicitudes en menos de 24 horas hábiles. Tu privacidad y el detalle de tu proyecto son nuestra prioridad.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-ink">
            <div className="mb-10 flex justify-between items-center">
              <h3 className="text-2xl font-serif">Agendar Cita</h3>
              <div className="flex gap-1">
                {[1, 2, 3].map(s => (
                  <div key={s} className={`w-8 h-1 rounded-full ${bookingStep >= s ? "bg-oak-brown" : "bg-gray-100"}`} />
                ))}
              </div>
            </div>

            {bookingStep === 1 && (
              <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-bold text-gray-400">Nombre</label>
                    <input 
                      type="text" 
                      placeholder="Tu nombre completo"
                      className="w-full px-4 py-3 bg-gray-50 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-oak-brown outline-none transition-all placeholder:text-gray-400"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-bold text-gray-400">Tipo de Proyecto</label>
                    <select className="w-full px-4 py-3 bg-gray-50 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-oak-brown outline-none appearance-none">
                      <option>Closets</option>
                      <option>Cocinas</option>
                      <option>Vestidores</option>
                      <option>Bares</option>
                      <option>Gabinetes / Otros</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-gray-400">Correo Electrónico</label>
                  <input type="email" placeholder="ejemplo@correo.com" className="w-full px-4 py-3 bg-gray-50 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-oak-brown outline-none placeholder:text-gray-400" />
                </div>
                <button 
                  onClick={() => setBookingStep(2)}
                  className="w-full py-4 bg-ink text-white text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-oak-brown transition-all"
                >
                  Continuar
                </button>
              </motion.div>
            )}

            {bookingStep === 2 && (
              <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-8">
                <div className="space-y-2 text-center">
                  <label className="text-xs uppercase tracking-widest font-bold text-gray-400 block mb-4">Seleccionar Fecha</label>
                  <div className="inline-flex items-center gap-3 p-4 bg-gray-50 rounded-2xl">
                    <Calendar className="text-oak-brown" />
                    <input type="date" className="bg-transparent outline-none font-medium" />
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="text-xs uppercase tracking-widest font-bold text-gray-400 block text-center">Horarios Disponibles</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {availableHours.map(h => (
                      <button 
                        key={h} 
                        onClick={() => setFormData({...formData, hora: h})}
                        className={`py-3 rounded-xl text-sm font-medium border ${formData.hora === h ? "bg-oak-brown text-white border-oak-brown" : "border-gray-200 hover:border-oak-brown"}`}
                      >
                        {h}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex gap-4">
                  <button onClick={() => setBookingStep(1)} className="flex-1 py-4 border border-gray-200 rounded-xl font-medium hover:bg-gray-50 transition-colors">Atrás</button>
                  <button onClick={() => setBookingStep(3)} className="flex-[2] py-4 bg-black text-white text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-oak-brown transition-all">Confirmar Cita</button>
                </div>
              </motion.div>
            )}

            {bookingStep === 3 && (
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-10 space-y-6">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check size={40} strokeWidth={3} />
                </div>
                <h3 className="text-3xl font-serif">¡Solicitud Enviada!</h3>
                <p className="text-gray-500">Nos pondremos en contacto contigo pronto para confirmar los detalles finales.</p>
                <button 
                  onClick={() => { setBookingStep(1); setFormData({...formData, hora: ""}) }} 
                  className="px-8 py-3 text-oak-brown font-bold hover:underline"
                >
                  Enviar otra solicitud
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ContactInfo({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="flex items-center gap-6 text-white">
      <div className="w-12 h-12 bg-white/10 rounded-xl shadow-sm border border-white/10 flex items-center justify-center">
        {React.isValidElement(icon) ? React.cloneElement(icon as React.ReactElement<any>, { size: 24 }) : null}
      </div>
      <div>
        <span className="text-xs uppercase tracking-[0.2em] font-bold opacity-50 block mb-1">{label}</span>
        <span className="text-lg font-serif">{value}</span>
      </div>
    </div>
  );
}
