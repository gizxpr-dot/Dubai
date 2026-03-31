/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { 
  ShoppingBag, 
  Star, 
  ShieldCheck, 
  Clock, 
  Sparkles, 
  ArrowRight, 
  Menu, 
  X,
  Instagram,
  Facebook,
  Twitter,
  ChevronDown,
  Filter,
  Search
} from "lucide-react";
import React, { useState, useEffect, useMemo } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation, useParams, useNavigate, useSearchParams } from "react-router-dom";

// --- Mock Data ---
const PERFUMES = [
  { id: 1, name: "Lattafa Khamrah", category: "unissex", price: 349.90, tier: "luxo", image: "https://m.media-amazon.com/images/I/71-Y+v+q+ML._SL1500_.jpg", gender: "feminino" },
  { id: 2, name: "Lattafa Asad", category: "masculino", price: 289.90, tier: "luxo", image: "https://m.media-amazon.com/images/I/61ZJ8+3L7hL._SL1500_.jpg", gender: "masculino" },
  { id: 3, name: "Lattafa Yara", category: "feminino", price: 249.90, tier: "luxo", image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=600", gender: "feminino" },
  { id: 4, name: "Lattafa Fakhar Black", category: "masculino", price: 199.90, tier: "low ticket", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=600", gender: "masculino" },
  { id: 5, name: "Lattafa Ameer Al Oudh", category: "unissex", price: 179.90, tier: "low ticket", image: "https://images.unsplash.com/photo-1585232351009-aa87416fca90?auto=format&fit=crop&q=80&w=600", gender: "masculino" },
  { id: 6, name: "Lattafa Pride Nebras", category: "feminino", price: 429.90, tier: "luxo", image: "https://images.unsplash.com/photo-1615484477778-ca3b77940c25?auto=format&fit=crop&q=80&w=600", gender: "feminino" },
  { id: 7, name: "Lattafa Bade'e Al Oud", category: "unissex", price: 259.90, tier: "luxo", image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=600", gender: "masculino" },
  { id: 8, name: "Lattafa Sheikh Al Shuyukh", category: "masculino", price: 149.90, tier: "low ticket", image: "https://images.unsplash.com/photo-1512789677070-60d5904c184a?auto=format&fit=crop&q=80&w=600", gender: "masculino" },
  { id: 9, name: "Lattafa Qaed Al Fursan", category: "masculino", price: 169.90, tier: "low ticket", image: "https://m.media-amazon.com/images/I/51p6W+Z+RLL._SL1000_.jpg", gender: "masculino" },
  { id: 10, name: "Lattafa Velvet Oud", category: "unissex", price: 219.90, tier: "luxo", image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=600", gender: "masculino" },
  { id: 11, name: "Lattafa Ana Abiyedh", category: "feminino", price: 159.90, tier: "low ticket", image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=600", gender: "feminino" },
  { id: 12, name: "Lattafa Oud For Glory", category: "masculino", price: 389.90, tier: "luxo", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=600", gender: "masculino" },
];

// --- Components ---

const Navbar = ({ cart }: { cart: any[] }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/categoria/todos?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  const categories = [
    { name: "Masculinos", path: "/categoria/masculino" },
    { name: "Femininos", path: "/categoria/feminino" },
    { name: "Low Ticket", path: "/categoria/low-ticket" },
    { name: "Luxo", path: "/categoria/luxo" },
    { name: "Todos os Perfumes", path: "/categoria/todos" },
  ];

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled || location.pathname !== "/" ? "py-4 glass" : "py-8 bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <span className="font-display text-2xl font-bold tracking-tighter text-gold">DUBAI</span>
          </Link>
          
          <div className="hidden lg:flex items-center gap-6 text-xs font-bold uppercase tracking-widest">
            <Link to="/" className="hover:text-gold transition-colors">Início</Link>
            {categories.map((cat) => (
              <Link key={cat.path} to={cat.path} className="hover:text-gold transition-colors whitespace-nowrap">
                {cat.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex lg:hidden items-center gap-4 text-[10px] font-bold uppercase tracking-[0.2em]">
            <Link to="/" className="hover:text-gold transition-colors">Início</Link>
            <div className="relative group">
              <button 
                className="flex items-center gap-1 hover:text-gold transition-colors uppercase"
                onMouseEnter={() => setDropdownOpen(true)}
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                Perfumes <ChevronDown size={12} />
              </button>
              <AnimatePresence>
                {(dropdownOpen) && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    onMouseLeave={() => setDropdownOpen(false)}
                    className="absolute top-full left-0 mt-4 w-56 glass rounded-2xl overflow-hidden py-2"
                  >
                    {categories.map((cat) => (
                      <Link 
                        key={cat.path} 
                        to={cat.path} 
                        className="block px-6 py-3 hover:bg-gold/10 hover:text-gold transition-colors text-xs"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <form onSubmit={handleSearch} className="relative block">
              <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-white/30" size={14} />
              <input 
                type="text" 
                placeholder="Buscar..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="glass bg-transparent pl-8 sm:pl-10 pr-3 sm:pr-4 py-1.5 sm:py-2 rounded-full text-[10px] sm:text-xs focus:outline-none focus:border-gold/50 w-20 sm:w-32 md:w-40 lg:w-48 transition-all focus:w-24 sm:focus:w-40 md:focus:w-48 lg:focus:w-64"
              />
            </form>
            <Link 
              to="/carrinho"
              className="relative flex items-center gap-2 bg-gold text-dark px-6 py-2.5 rounded-full font-bold text-sm hover:scale-105 transition-transform active:scale-95"
            >
              <ShoppingBag size={16} />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-white text-dark text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-gold font-black">
                  {cart.length}
                </span>
              )}
            </Link>
            <button 
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden absolute top-full left-0 right-0 glass overflow-hidden py-8 px-6 flex flex-col gap-6 text-center"
            >
              <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={16} />
                <input 
                  type="text" 
                  placeholder="Buscar perfume..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full glass bg-transparent pl-12 pr-6 py-3 rounded-full text-sm focus:outline-none"
                />
              </form>
              <Link to="/" className="text-lg font-medium">Início</Link>
              <a href="/#sobre" className="text-lg font-medium">Nossa História</a>
              <a href="/#depoimentos" className="text-lg font-medium">Depoimentos</a>
              <div className="flex flex-col gap-4">
                <p className="text-gold text-xs uppercase tracking-widest font-bold">Categorias</p>
                {categories.map((cat) => (
                  <Link key={cat.path} to={cat.path} className="text-lg font-medium">{cat.name}</Link>
                ))}
              </div>
              <Link 
                to="/carrinho"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-gold text-dark px-6 py-3 rounded-full font-bold flex items-center justify-center gap-2"
              >
                CARRINHO ({cart.length})
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black py-16 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="md:col-span-2">
          <span className="font-display text-3xl font-bold tracking-tighter text-gold mb-6 block">DUBAI</span>
          <p className="text-white/40 max-w-sm mb-8 leading-relaxed">
            Sua porta de entrada para o luxo olfativo do Oriente Médio. Representante oficial das melhores fragrâncias Lattafa no Brasil.
          </p>
          <div className="flex gap-4">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-gold transition-colors">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
        
        <div>
          <h4 className="font-bold mb-6 uppercase text-xs tracking-[0.2em] text-gold">Links Rápidos</h4>
          <ul className="space-y-4 text-sm text-white/50">
            <li><Link to="/" className="hover:text-white transition-colors">Início</Link></li>
            <li><Link to="/categoria/todos" className="hover:text-white transition-colors">Coleção</Link></li>
            <li><a href="/#sobre" className="hover:text-white transition-colors">Nossa História</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 uppercase text-xs tracking-[0.2em] text-gold">Contato</h4>
          <ul className="space-y-4 text-sm text-white/50">
            <li>contato@dubaiperfumaria.com.br</li>
            <li>+55 (11) 99999-9999</li>
            <li>São Paulo, SP - Brasil</li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-white/20">
        <p>© 2026 Dubai Perfumaria - Lattafa Collection. Todos os direitos reservados.</p>
        <p>Desenvolvido com sofisticação</p>
      </div>
    </footer>
  );
};

// --- Page Components ---

const Home = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <>
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-dark/40 via-dark/60 to-dark z-10" />
          <img 
            src="https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=1920" 
            alt="Luxury Perfume" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <div className="relative z-20 max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block text-gold font-medium tracking-[0.3em] uppercase mb-6 mt-5 text-sm">
              A Essência do Oriente
            </span>
            <h1 className="font-display text-6xl md:text-8xl font-bold mb-8 leading-[0.9] tracking-tighter text-balance">
              Perfumes Árabes <br /> <span className="italic text-gold">100% Originais</span>
            </h1>
            <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
              Seja lembrado(a) pelo seu cheiro. Entrega no mesmo dia na cidade do Rio de Janeiro e Niterói
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/categoria/todos" className="group relative bg-gold text-dark px-10 py-4 rounded-full font-bold text-lg overflow-hidden transition-all hover:pr-14">
                <span className="relative z-10">EXPLORAR FRAGRÂNCIAS</span>
                <ArrowRight className="absolute right-6 opacity-0 group-hover:opacity-100 transition-all duration-300" size={20} />
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white/30"
        >
          <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent mx-auto" />
        </motion.div>
      </section>

      <div className="py-12 border-y border-white/5 bg-white/[0.02] overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center gap-12 mx-6">
              <span className="text-4xl font-display font-bold text-white/10 uppercase tracking-widest">LATTAFA</span>
              <span className="w-2 h-2 rounded-full bg-gold/30" />
              <span className="text-4xl font-display font-bold text-white/10 uppercase tracking-widest">KHAMRAH</span>
              <span className="w-2 h-2 rounded-full bg-gold/30" />
              <span className="text-4xl font-display font-bold text-white/10 uppercase tracking-widest">ASAD</span>
              <span className="w-2 h-2 rounded-full bg-gold/30" />
              <span className="text-4xl font-display font-bold text-white/10 uppercase tracking-widest">YARA</span>
              <span className="w-2 h-2 rounded-full bg-gold/30" />
            </div>
          ))}
        </div>
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            animation: marquee 30s linear infinite;
          }
        `}</style>
      </div>

      <section id="diferenciais" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">A Dubai Perfumaria é a sua melhor escolha no Rio de Janeiro e Niterói</h2>
          <p className="text-white/50 max-w-xl mx-auto">Excelência e confiança é o que buscamos</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-auto md:h-[600px]">
          <motion.div whileHover={{ y: -5 }} className="md:col-span-2 md:row-span-2 bento-item group">
            <div className="absolute top-0 right-0 p-8 text-gold/20 group-hover:text-gold/40 transition-colors">
              <Sparkles size={120} strokeWidth={0.5} />
            </div>
            <div className="relative z-10 h-full flex flex-col justify-end">
              <div className="bg-gold/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6 text-gold">
                <Star size={24} />
              </div>
              <h3 className="text-3xl font-display font-bold mb-4">Perfumes Árabes autênticos</h3>
              <p className="text-white/60 leading-relaxed">
                Procuramos entregar as melhores ofertas do mercado, com preços imperdíveis.
              </p>
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -5 }} className="md:col-span-2 bento-item flex flex-col justify-center">
            <div className="flex items-start gap-6">
              <div className="bg-gold/10 w-12 h-12 rounded-xl flex items-center justify-center shrink-0 text-gold">
                <Clock size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Fixação 24 Horas</h3>
                <p className="text-white/60 text-sm">
                  A alta concentração de óleos essenciais permite que a fragrância acompanhe você do amanhecer ao anoitecer.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -5 }} className="bento-item flex flex-col justify-center">
            <div className="bg-gold/10 w-10 h-10 rounded-lg flex items-center justify-center mb-4 text-gold">
              <ShieldCheck size={20} />
            </div>
            <h3 className="font-bold mb-2">100% Original</h3>
            <p className="text-white/60 text-xs">Garantia de procedência em todos os produtos Lattafa.</p>
          </motion.div>

          <motion.div whileHover={{ y: -5 }} className="bento-item flex flex-col justify-center bg-gold/5 border-gold/20">
            <div className="bg-gold w-10 h-10 rounded-lg flex items-center justify-center mb-4 text-dark">
              <ShoppingBag size={20} />
            </div>
            <h3 className="font-bold mb-2 text-gold">Envio Premium</h3>
            <p className="text-white/60 text-xs">Embalagem de luxo e entrega expressa para todo o Brasil.</p>
          </motion.div>
        </div>
      </section>

      <section id="sobre" className="py-24 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-gold/10 rounded-full blur-3xl" />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden border border-white/10"
            >
              <img 
                src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=1000" 
                alt="Perfume Detail" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl hidden md:block">
              <p className="text-gold font-display text-4xl font-bold">15+</p>
              <p className="text-xs uppercase tracking-widest text-white/50">Anos de Tradição</p>
            </div>
          </div>

          <div>
            <span className="text-gold font-medium tracking-widest uppercase text-sm mb-4 block">Nossa História</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 leading-tight">A Arte da Perfumaria Árabe em suas Mãos</h2>
            <p className="text-white/60 mb-6 leading-relaxed">
              A Dubai Perfumaria nasceu da paixão pelo extraordinário. Especializados na curadoria da Lattafa, trazemos para o Brasil o que há de mais sofisticado no mundo das fragrâncias de nicho do Oriente Médio.
            </p>
            <p className="text-white/60 mb-10 leading-relaxed">
              Cada frasco conta uma história de opulência, tradição e modernidade. Não vendemos apenas perfumes; entregamos uma nova forma de expressar sua personalidade e elegância.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-2xl font-bold text-white mb-1">50k+</p>
                <p className="text-sm text-white/40 uppercase tracking-tighter">Clientes Satisfeitos</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white mb-1">100%</p>
                <p className="text-sm text-white/40 uppercase tracking-tighter">Satisfação Garantida</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="depoimentos" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">Vozes da Elegância</h2>
          <p className="text-white/50">O que nossos clientes dizem sobre a experiência Dubai Perfumaria.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Mariana Silva", role: "Colecionadora", text: "O Khamrah é divino. A fixação passou de 12h. Atendimento impecável." },
            { name: "Ricardo Mendes", role: "Empresário", text: "O Asad impõe respeito. Chegou rápido e a qualidade é absurda." },
            { name: "Clara Oliveira", role: "Influenciadora", text: "Embalagem de luxo. Produto premium em cada detalhe. Recomendo!" }
          ].map((review, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-3xl relative"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, star) => <Star key={star} size={16} className="fill-gold text-gold" />)}
              </div>
              <p className="text-white/70 italic mb-8 leading-relaxed">"{review.text}"</p>
              <div>
                <p className="font-bold text-white">{review.name}</p>
                <p className="text-xs text-gold/60 uppercase tracking-widest">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
};

const CategoryPage = ({ onAddToCart, onBuyNow }: { onAddToCart: (p: any) => void, onBuyNow: (p: any) => void }) => {
  const { categoryId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const queryParam = searchParams.get("q") || "";
  
  const [searchTerm, setSearchTerm] = useState(queryParam);
  const [sortBy, setSortBy] = useState("featured");
  const [filteredPerfumes, setFilteredPerfumes] = useState(PERFUMES);

  // Sync state with URL query param
  useEffect(() => {
    setSearchTerm(queryParam);
  }, [queryParam]);

  useEffect(() => {
    let result = [...PERFUMES];

    // Category Filter
    if (categoryId === "low-ticket") {
      result = result.filter(p => p.tier === "low ticket");
    } else if (categoryId === "luxo") {
      result = result.filter(p => p.tier === "luxo");
    } else if (categoryId !== "todos") {
      result = result.filter(p => p.gender === categoryId || p.category === categoryId);
    }

    // Search Filter
    if (searchTerm) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sorting
    if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name-asc") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    setFilteredPerfumes(result);
  }, [categoryId, searchTerm, sortBy]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchTerm(val);
    if (val) {
      setSearchParams({ q: val });
    } else {
      setSearchParams({});
    }
  };

  const titles: Record<string, string> = {
    "masculino": "Perfumes Masculinos",
    "feminino": "Perfumes Femininos",
    "low-ticket": "Acessíveis (Low Ticket)",
    "luxo": "Coleção de Luxo",
    "todos": "Todos os Perfumes"
  };

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <span className="text-gold font-medium tracking-widest uppercase text-xs mb-2 block">Dubai Perfumaria</span>
          <h1 className="font-display text-4xl md:text-6xl font-bold">{titles[categoryId || "todos"]}</h1>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 glass px-4 py-2 rounded-full">
            <Filter size={14} className="text-gold" />
            <select 
              className="bg-transparent text-sm focus:outline-none cursor-pointer"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="featured" className="bg-dark">Destaques</option>
              <option value="price-asc" className="bg-dark">Menor Preço</option>
              <option value="price-desc" className="bg-dark">Maior Preço</option>
              <option value="name-asc" className="bg-dark">Nome (A-Z)</option>
            </select>
          </div>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={16} />
            <input 
              type="text" 
              placeholder="Buscar fragrância..." 
              value={searchTerm}
              onChange={handleSearchChange}
              className="glass bg-transparent pl-12 pr-6 py-2 rounded-full text-sm focus:outline-none focus:border-gold/50 w-full md:w-64"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredPerfumes.map((perfume) => (
          <motion.div 
            key={perfume.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10 }}
            className="group"
          >
            <div className="block relative aspect-[3/4] rounded-3xl overflow-hidden mb-6 glass">
              <img 
                src={perfume.image} 
                alt={perfume.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4 gap-2">
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    onAddToCart(perfume);
                  }}
                  className="w-full bg-white/10 backdrop-blur-md text-white py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-widest transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 hover:bg-white hover:text-dark"
                >
                  Adicionar ao Carrinho
                </button>
                <motion.button 
                  onClick={(e) => {
                    e.preventDefault();
                    onBuyNow(perfume);
                  }}
                  animate={{ scale: [1, 1.03, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  whileHover={{ scale: 1.05 }}
                  className="w-full bg-gold text-dark py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-widest transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 hover:bg-white"
                >
                  Comprar Agora
                </motion.button>
              </div>
              {perfume.tier === "luxo" && (
                <div className="absolute top-4 right-4 glass px-3 py-1 rounded-full text-[10px] font-bold text-gold uppercase tracking-widest">
                  Luxo
                </div>
              )}
            </div>
            <Link to={`/produto/${perfume.id}`}>
              <h3 className="font-display text-xl font-bold mb-1 hover:text-gold transition-colors">{perfume.name}</h3>
            </Link>
            <p className="text-white/40 text-xs uppercase tracking-widest mb-3">{perfume.category}</p>
            <p className="text-gold font-bold text-lg">R$ {perfume.price.toFixed(2)}</p>
          </motion.div>
        ))}
      </div>

      {filteredPerfumes.length === 0 && (
        <div className="py-24 text-center">
          <p className="text-white/30 text-xl">Nenhum perfume encontrado para sua busca.</p>
          <button 
            onClick={() => {setSearchTerm(""); setSortBy("featured");}}
            className="mt-4 text-gold underline underline-offset-4"
          >
            Limpar filtros
          </button>
        </div>
      )}
    </div>
  );
};

const ProductDetail = ({ onAddToCart, onBuyNow }: { onAddToCart: (p: any) => void, onBuyNow: (p: any) => void }) => {
  const { productId } = useParams();
  const perfume = PERFUMES.find(p => p.id === Number(productId));

  if (!perfume) return <div className="pt-40 text-center text-white/50">Produto não encontrado.</div>;

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-3xl overflow-hidden glass border border-white/10"
        >
          <img 
            src={perfume.image} 
            alt={perfume.name} 
            className="w-full h-auto"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="text-gold font-medium tracking-widest uppercase text-xs mb-4 block">Lattafa Collection</span>
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-6">{perfume.name}</h1>
          <div className="flex items-center gap-4 mb-8">
            <p className="text-3xl font-bold text-gold">R$ {perfume.price.toFixed(2)}</p>
            <span className="glass px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
              {perfume.tier}
            </span>
          </div>
          
          <p className="text-white/60 text-lg leading-relaxed mb-10">
            Uma fragrância extraordinária que captura a essência do luxo árabe. Com notas de saída vibrantes e um fundo amadeirado persistente, este perfume é ideal para quem busca marcar presença com elegância e sofisticação.
          </p>

          <div className="space-y-6 mb-12">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full glass flex items-center justify-center text-gold">
                <Clock size={18} />
              </div>
              <div>
                <p className="font-bold text-sm">Longa Duração</p>
                <p className="text-xs text-white/40">Fixação superior a 12 horas na pele.</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full glass flex items-center justify-center text-gold">
                <ShieldCheck size={18} />
              </div>
              <div>
                <p className="font-bold text-sm">Originalidade Garantida</p>
                <p className="text-xs text-white/40">Selo de autenticidade Dubai Perfumaria.</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => onAddToCart(perfume)}
              className="flex-1 glass text-white py-5 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all active:scale-[0.98] flex items-center justify-center gap-3"
            >
              ADICIONAR AO CARRINHO <ShoppingBag size={20} />
            </button>
            <motion.button 
              onClick={() => onBuyNow(perfume)}
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.05 }}
              className="flex-1 bg-gold text-dark py-5 rounded-2xl font-bold text-lg transition-all active:scale-[0.98] flex items-center justify-center gap-3"
            >
              COMPRAR AGORA <ArrowRight size={20} />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const CartPage = ({ cart, onRemoveFromCart }: { cart: any[], onRemoveFromCart: (id: number) => void }) => {
  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="pt-32 pb-24 px-6 max-w-5xl mx-auto min-h-[70vh]">
      <div className="mb-12">
        <span className="text-gold font-medium tracking-widest uppercase text-xs mb-2 block">Seu Pedido</span>
        <h1 className="font-display text-4xl md:text-6xl font-bold">Carrinho de Compras</h1>
      </div>

      {cart.length === 0 ? (
        <div className="glass rounded-3xl p-16 text-center flex flex-col items-center justify-center gap-6">
          <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center text-white/20">
            <ShoppingBag size={48} />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-2">Seu carrinho está vazio</h2>
            <p className="text-white/40">Parece que você ainda não escolheu sua fragrância ideal.</p>
          </div>
          <Link to="/categoria/todos" className="bg-gold text-dark px-10 py-4 rounded-full font-bold hover:scale-105 transition-transform">
            VOLTAR À LOJA
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item, index) => (
              <motion.div 
                key={`${item.id}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass rounded-2xl p-6 flex gap-6 items-center group"
              >
                <div className="w-24 h-32 rounded-xl overflow-hidden shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-lg">{item.name}</h3>
                      <p className="text-xs text-white/40 uppercase tracking-widest">{item.category}</p>
                    </div>
                    <button 
                      onClick={() => onRemoveFromCart(index)}
                      className="text-white/20 hover:text-red-500 transition-colors"
                    >
                      <X size={20} />
                    </button>
                  </div>
                  <div className="flex justify-between items-end">
                    <p className="text-gold font-bold text-xl">R$ {item.price.toFixed(2)}</p>
                    <div className="text-[10px] text-white/20 uppercase tracking-widest">Original Lattafa</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="glass rounded-3xl p-8 sticky top-32">
              <h3 className="font-bold text-xl mb-8 uppercase tracking-widest text-gold text-center">Resumo do Pedido</h3>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-white/50">Subtotal</span>
                  <span>R$ {cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/50">Frete</span>
                  <span className="text-green-500 font-bold uppercase tracking-widest text-[10px]">Grátis</span>
                </div>
                <div className="pt-4 border-t border-white/10 flex justify-between items-end">
                  <span className="font-bold uppercase tracking-widest text-xs">Total</span>
                  <span className="text-3xl font-bold text-gold">R$ {cartTotal.toFixed(2)}</span>
                </div>
              </div>
              <button className="w-full bg-gold text-dark py-5 rounded-2xl font-bold text-lg hover:scale-[1.02] transition-transform active:scale-[0.98]">
                FINALIZAR COMPRA
              </button>
              <div className="mt-6 flex items-center justify-center gap-4 opacity-30">
                <ShieldCheck size={20} />
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Pagamento 100% Seguro</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [cart, setCart] = useState<any[]>([]);
  const [toast, setToast] = useState<{ message: string; visible: boolean }>({ message: "", visible: false });
  const navigate = useNavigate();

  const addToCart = (product: any) => {
    setCart(prev => [...prev, product]);
    setToast({ message: `${product.name} adicionado ao carrinho!`, visible: true });
    setTimeout(() => setToast(prev => ({ ...prev, visible: false })), 3000);
  };

  const buyNow = (product: any) => {
    setCart(prev => [...prev, product]);
    navigate('/carrinho');
  };

  const removeFromCart = (index: number) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen selection:bg-gold selection:text-dark flex flex-col">
      <Navbar cart={cart} />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categoria/:categoryId" element={<CategoryPage onAddToCart={addToCart} onBuyNow={buyNow} />} />
          <Route path="/produto/:productId" element={<ProductDetail onAddToCart={addToCart} onBuyNow={buyNow} />} />
          <Route path="/carrinho" element={<CartPage cart={cart} onRemoveFromCart={removeFromCart} />} />
        </Routes>
      </main>
      <Footer />

      {/* Toast Notification */}
        <AnimatePresence>
          {toast.visible && (
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] glass px-8 py-4 rounded-2xl border border-gold/30 flex items-center gap-3"
            >
              <div className="bg-gold text-dark p-1 rounded-full"><ShieldCheck size={16} /></div>
              <span className="font-bold text-sm">{toast.message}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
}
