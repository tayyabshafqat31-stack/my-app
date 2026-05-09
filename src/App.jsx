import React, { useState, useEffect, useRef } from 'react';

// --- INLINE SVG ICONS (Replaces lucide-react to fix import errors) ---
const ArrowRight = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
);
const Menu = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
);
const X = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
);
const Leaf = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8a7 7 0 0 1-10 10Z"/><path d="M19 2c-5.06 0-9.19 4.13-9.19 9.19 0 2.3.85 4.36 2.19 5.81"/><path d="M3 21h18"/></svg>
);
const HandHeart = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17"/><path d="m7 15 1.7-1.7C9 13.1 9.5 13 10 13h1"/><path d="M15 13h1c.5 0 1 .1 1.3.3l1.7 1.7"/><path d="m18 17-5.6-5.4a2 2 0 1 0-2.8 0L3 17"/><path d="M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18Z"/></svg>
);
const Recycle = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M7 19H4.8c-1.1 0-2-.9-2-2V7.4c0-1.1.9-2 2-2H7"/><path d="M11 16H9c-1.1 0-2-.9-2-2V4.4c0-1.1.9-2 2-2h2"/><path d="M17 19h2.2c1.1 0 2-.9 2-2V7.4c0-1.1-.9-2-2-2H17"/><path d="M13 16h2c1.1 0 2-.9 2-2V4.4c0-1.1-.9-2-2-2h-2"/></svg>
);
const HomeIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
);
const Briefcase = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
);
const Mountain = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg>
);
const Heart = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
);
const ChevronDown = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m6 9 6 6 6-6"/></svg>
);
const Mouse = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="14" height="20" x="5" y="2" rx="7" ry="7"/><path d="M12 6v4"/></svg>
);
const Sprout = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M7 20h10"/><path d="M10 20c5.5-2.5 8-6.4 8-12"/><path d="M13 6.1A10.1 10.1 0 0 1 12 10"/><path d="M2 11c5.5 1.5 9 4.2 9 8"/></svg>
);
const Palette = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.92 0 1.7-.61 1.92-1.45.16-.62.59-1.12 1.18-1.39.58-.27 1.25-.26 1.83.02.58.28 1.26.29 1.83.01.59-.28 1-.78 1.18-1.4.24-.86 1.05-1.45 1.95-1.45H22c0-5.5-4.5-10-10-10Z"/></svg>
);
const Scissors = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" x2="8.12" y1="4" y2="15.88"/><line x1="14.47" x2="20" y1="14.48" y2="20"/><line x1="8.12" x2="12" y1="8.12" y2="12"/></svg>
);
const Package = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16.5 9.4 7.55 4.24"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.27 6.96 8.73 5.05 8.73-5.05"/><path d="M12 22.08V12"/></svg>
);
const HeartHandshake = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17"/><path d="m7 15 1.7-1.7C9 13.1 9.5 13 10 13h1"/><path d="M15 13h1c.5 0 1 .1 1.3.3l1.7 1.7"/><path d="m18 17-5.6-5.4a2 2 0 1 0-2.8 0L3 17"/></svg>
);
const Globe = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
);
const Instagram = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);
const Twitter = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);
const Mail = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
);

const App = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [isNavbarVisible, setIsNavbarVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const heroImageRef = useRef(null);

  // Load Google Fonts
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-8');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Parallax and Navbar visibility
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Navbar visibility
      if (currentScrollY > 100) {
        setIsNavbarVisible(currentScrollY < lastScrollY);
      } else {
        setIsNavbarVisible(true);
      }
      setLastScrollY(currentScrollY);

      // Hero Parallax
      if (heroImageRef.current && currentScrollY < window.innerHeight) {
        const scale = 1 + currentScrollY * 0.0002;
        const translate = currentScrollY * 0.15;
        heroImageRef.current.style.transform = `scale(${scale}) translateY(${translate}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const handleWishlistClick = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    setIsSubscribed(true);
    setTimeout(() => setIsSubscribed(false), 4000);
  };

  const products = {
    home: [
      { id: 1, name: 'Relaxed Morning Set', price: '€128', tag: 'Organic Linen', img: 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&q=80&w=600' },
      { id: 2, name: 'Soft Wrap Cardigan', price: '€145', tag: 'Organic Cotton', img: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=600' },
      { id: 3, name: 'Wide Rest Trouser', price: '€98', tag: 'Hemp Blend', img: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=600' },
      { id: 4, name: 'Home Slip Dress', price: '€112', tag: 'Tencel™', img: 'Capture.PNG' },
    ],
    commute: [
      { id: 5, name: 'Minimal Tailored Blazer', price: '€215', tag: 'Organic Wool', img: 'https://images.unsplash.com/photo-1591047139829-d91aec16adbb?auto=format&fit=crop&q=80&w=600' },
      { id: 6, name: 'Straight Leg Trouser', price: '€118', tag: 'Organic Cotton', img: 'https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?auto=format&fit=crop&q=80&w=600' },
      { id: 7, name: 'Oversized Work Shirt', price: '€95', tag: 'Linen', img: 'https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?auto=format&fit=crop&q=80&w=600' },
      { id: 8, name: 'Everyday Tote', price: '€68', tag: 'Recycled Canvas', img: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600' },
    ],
    outdoor: [
      { id: 9, name: 'Field Jacket', price: '€248', tag: 'Waxed Organic Cotton', img: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=600' },
      { id: 10, name: 'Utility Cargo Trouser', price: '€135', tag: 'Hemp Canvas', img: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&q=80&w=600' },
      { id: 11, name: 'Base Layer Knit', price: '€105', tag: 'Organic Merino', img: 'https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4?auto=format&fit=crop&q=80&w=600' },
      { id: 12, name: 'Sun Bucket Hat', price: '€42', tag: 'Organic Linen', img: 'https://images.unsplash.com/photo-1521335629791-ce4aec67dd15?auto=format&fit=crop&q=80&w=600' },
    ]
  };

  return (
    <div className="bg-[#FAF7F2] text-[#5A4D42] font-sans antialiased selection:bg-[#5C6B4F] selection:text-[#FAF7F2]">
      {/* Subtle Paper Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[9999] opacity-[0.025]" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='400' height='400' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")` }}>
      </div>

      {/* Toast Notification */}
      <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] bg-[#2D4A3E] text-[#FAF7F2] px-6 py-3 rounded-full text-sm font-medium tracking-wide transition-all duration-500 shadow-xl ${showToast ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
        Added to your wishlist ♡
      </div>

      {/* Navigation */}
      <nav className={`fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-500 w-full flex justify-center ${isNavbarVisible ? 'top-5' : '-top-20'}`}>
        <div className="flex items-center gap-1 bg-[#FAF7F2]/80 backdrop-blur-xl border border-[#D4C5B2]/60 rounded-full px-2 py-1.5 shadow-[0_8px_40px_-12px_rgba(92,107,79,0.1)] mx-4">
          <a href="#" className="flex items-center gap-2 px-4 py-2">
            <span className="font-serif text-xl font-semibold text-[#2D4A3E] tracking-wider">TERREN</span>
          </a>
          
          <div className="hidden md:flex items-center gap-0.5">
            {['philosophy', 'collection', 'sustainability', 'community'].map((link) => (
              <a 
                key={link}
                href={`#${link}`} 
                className="group relative text-[11px] font-medium text-[#5A4D42]/70 hover:text-[#2D4A3E] px-4 py-2 tracking-widest transition-colors uppercase"
              >
                {link}
                <span className="absolute bottom-1 left-4 right-4 h-[1px] bg-[#2D4A3E] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
              </a>
            ))}
          </div>

          <a href="#collection" className="hidden md:flex items-center gap-2 bg-[#2D4A3E] text-[#FAF7F2] text-[11px] font-medium px-5 py-2.5 rounded-full hover:bg-[#5C6B4F] transition-all duration-300 tracking-widest">
            SHOP <ArrowRight size={14} />
          </a>

          <button onClick={() => setIsMenuOpen(true)} className="md:hidden flex items-center justify-center w-10 h-10 rounded-full hover:bg-[#E8DFD3]/50 transition-colors">
            <Menu size={20} className="text-[#5A4D42]" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-[60] bg-[#FAF7F2]/98 backdrop-blur-xl flex flex-col items-center justify-center gap-8 transition-all duration-500 ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <button onClick={() => setIsMenuOpen(false)} className="absolute top-8 right-8 w-12 h-12 flex items-center justify-center rounded-full border border-[#D4C5B2]/60 hover:bg-[#E8DFD3]/30 transition-colors">
          <X size={22} className="text-[#5A4D42]" />
        </button>
        {['philosophy', 'collection', 'sustainability', 'community'].map((item) => (
          <a 
            key={item}
            href={`#${item}`} 
            onClick={() => setIsMenuOpen(false)}
            className="font-serif text-4xl text-[#5A4D42] hover:text-[#2D4A3E] transition-colors capitalize"
          >
            {item}
          </a>
        ))}
        <a href="#collection" className="mt-4 bg-[#2D4A3E] text-[#FAF7F2] text-sm font-medium px-8 py-3.5 rounded-full tracking-widest">SHOP COLLECTION</a>
      </div>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            ref={heroImageRef}
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1920" 
            alt="Nature backdrop" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2] via-[#FAF7F2]/80 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAF7F2] via-transparent to-[#FAF7F2]/30"></div>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-32 pb-20">
          <div className="reveal opacity-0 translate-y-8 transition-all duration-1000 mb-8">
            <span className="inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.25em] text-[#5C6B4F] border border-[#5C6B4F]/30 rounded-full px-4 py-2 bg-[#FAF7F2]/50 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 bg-[#5C6B4F] rounded-full"></span>
              Sustainable Fashion since 2019
            </span>
          </div>

          <h1 className="max-w-3xl">
            <span className="reveal block font-serif text-5xl md:text-7xl lg:text-8xl font-light text-[#5A4D42] leading-[1.1] tracking-tight opacity-0 translate-y-8 transition-all duration-1000 delay-100">
              We dress for
            </span>
            <span className="reveal block font-serif text-5xl md:text-7xl lg:text-8xl font-light text-[#5A4D42] leading-[1.1] tracking-tight mt-1 opacity-0 translate-y-8 transition-all duration-1000 delay-200">
              the earth we
            </span>
            <span className="reveal block font-serif text-5xl md:text-7xl lg:text-8xl font-light leading-[1.1] tracking-tight mt-1 opacity-0 translate-y-8 transition-all duration-1000 delay-300">
              <span className="text-[#2D4A3E] italic">wish to inhabit.</span>
            </span>
          </h1>

          <div className="reveal mt-10 max-w-lg opacity-0 translate-y-8 transition-all duration-1000 delay-400">
            <p className="text-base md:text-lg text-[#8C7B6B] font-light leading-relaxed">
              TERREN creates garments from nature, for nature. Every thread traced, every fiber respected. Slow fashion for a living planet.
            </p>
          </div>

          <div className="reveal mt-10 flex flex-wrap items-center gap-4 opacity-0 translate-y-8 transition-all duration-1000 delay-500">
            <a href="#collection" className="group flex items-center gap-3 bg-[#2D4A3E] text-[#FAF7F2] text-sm font-medium px-8 py-4 rounded-full hover:bg-[#5C6B4F] transition-all duration-300 shadow-lg">
              Explore Collection
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={16} />
            </a>
            <a href="#philosophy" className="group flex items-center gap-3 text-sm font-medium text-[#5A4D42] border border-[#D4C5B2] px-8 py-4 rounded-full hover:border-[#5C6B4F] hover:text-[#2D4A3E] transition-all duration-300">
              Our Philosophy
              <ChevronDown className="group-hover:translate-y-1 transition-transform" size={16} />
            </a>
          </div>

          <div className="reveal mt-20 hidden md:flex items-center gap-3 text-[#8C7B6B]/50 opacity-0 translate-y-8 transition-all duration-1000 delay-600">
            <div className="animate-bounce">
              <Mouse size={18} />
            </div>
            <span className="text-[10px] uppercase tracking-[0.2em] font-medium">Scroll to discover</span>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section id="philosophy" className="py-24 md:py-40">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="reveal text-center mb-24 opacity-0 translate-y-8 transition-all duration-1000">
            <span className="inline-block text-[10px] font-medium uppercase tracking-[0.3em] text-[#5C6B4F] mb-6">Our Philosophy</span>
            <h2 className="font-serif text-3xl md:text-6xl font-light text-[#5A4D42] leading-tight max-w-3xl mx-auto">
              Fashion that honors <br/><span className="italic text-[#2D4A3E]">the hands that make it</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
            {[
              { Icon: Leaf, title: 'Material Honesty', desc: 'We source only certified organic fibers, responsibly harvested linen, and regenerative plant-dyed textiles.' },
              { Icon: HandHeart, title: 'Artisan Craft', desc: 'Each garment passes through the hands of skilled artisans. We preserve traditions that machines cannot replicate.' },
              { Icon: Recycle, title: 'Full Circle', desc: 'Designed to return to the earth. Biodegradable fibers, zero-waste patterns, and a take-back program.' }
            ].map((pillar, i) => (
              <div key={i} className={`reveal opacity-0 translate-y-8 transition-all duration-1000 group delay-${(i + 1) * 100}`}>
                <div className="w-16 h-16 rounded-2xl bg-[#E8DFD3]/40 border border-[#D4C5B2]/50 flex items-center justify-center mb-8 mx-auto md:mx-0 group-hover:bg-[#5C6B4F]/10 group-hover:border-[#5C6B4F]/20 transition-all duration-500">
                  <pillar.Icon className="text-[#5C6B4F]" size={28} />
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#5A4D42] mb-4">{pillar.title}</h3>
                <p className="text-[#8C7B6B] font-light leading-relaxed text-[15px]">{pillar.desc}</p>
                <button className="mt-6 flex items-center gap-2 text-[#5C6B4F] text-xs font-medium tracking-widest uppercase hover:gap-3 transition-all">
                  Learn more <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>

          <div className="reveal mt-32 relative opacity-0 translate-y-8 transition-all duration-1000">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-sm">
                <img src="https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=800" alt="Detail" className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s]" />
              </div>
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-sm md:translate-y-12">
                <img src="men.PNG" alt="Fabric" className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s]" />
              </div>
            </div>
            <div className="mt-20 md:mt-32 max-w-2xl mx-auto text-center">
              <blockquote className="font-serif text-2xl md:text-4xl font-light text-[#5A4D42]/80 italic leading-snug">
                "Nothing created by nature should be wasted by design."
              </blockquote>
              <p className="mt-8 text-[11px] uppercase tracking-[0.4em] text-[#8C7B6B]/60 font-semibold">— ELOISE RENNE, FOUNDER</p>
            </div>
          </div>
        </div>
      </section>

      {/* Collection Section */}
      <section id="collection" className="py-24 md:py-40 bg-[#F5F0E8]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="reveal text-center mb-16 opacity-0 translate-y-8 transition-all duration-1000">
            <span className="inline-block text-[10px] font-medium uppercase tracking-[0.3em] text-[#5C6B4F] mb-6">The Collection</span>
            <h2 className="font-serif text-3xl md:text-6xl font-light text-[#5A4D42] leading-tight">
              Dressed for <span className="italic text-[#2D4A3E]">living</span>
            </h2>
          </div>

          {/* Tabs */}
          <div className="reveal flex justify-center gap-8 md:gap-16 mb-16 border-b border-[#D4C5B2]/50 opacity-0 translate-y-8 transition-all duration-1000">
            {[
              { id: 'home', label: 'Home', Icon: HomeIcon },
              { id: 'commute', label: 'Commuting', Icon: Briefcase },
              { id: 'outdoor', label: 'Outdoor', Icon: Mountain }
            ].map((tab) => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 pb-6 text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 border-b-2 ${activeTab === tab.id ? 'border-[#2D4A3E] text-[#2D4A3E]' : 'border-transparent text-[#5A4D42]/40 hover:text-[#5A4D42]'}`}
              >
                <tab.Icon size={14} />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
            {products[activeTab].map((item) => (
              <div key={item.id} className="reveal group cursor-pointer opacity-0 translate-y-8 transition-all duration-1000">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-[#E8DFD3]/30 mb-6 relative">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleWishlistClick(); }}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/40"
                  >
                    <Heart size={18} />
                  </button>
                </div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#5C6B4F] font-bold mb-2">{item.tag}</p>
                <h4 className="font-serif text-xl text-[#5A4D42] transition-colors duration-300 group-hover:text-[#2D4A3E]">{item.name}</h4>
                <p className="text-sm text-[#8C7B6B] mt-1 font-light">{item.price}</p>
              </div>
            ))}
          </div>

          <div className="reveal text-center mt-20 opacity-0 translate-y-8 transition-all duration-1000">
            <a href="#" className="group inline-flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-[#2D4A3E] border-b border-[#2D4A3E]/30 pb-2 hover:border-[#2D4A3E] transition-all">
              View all pieces <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* Sustainability Section */}
      <section id="sustainability" className="py-24 md:py-40">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="reveal grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center mb-32 opacity-0 translate-y-8 transition-all duration-1000">
            <div>
              <span className="inline-block text-[10px] font-medium uppercase tracking-[0.3em] text-[#5C6B4F] mb-6">Sustainability</span>
              <h2 className="font-serif text-3xl md:text-6xl font-light text-[#5A4D42] leading-tight">
                Transparency is <br/><span className="italic text-[#2D4A3E]">not a feature.</span><br/>It's our foundation.
              </h2>
            </div>
            <p className="text-[#8C7B6B] font-light text-lg leading-relaxed">
              We believe you deserve to know exactly where your clothing comes from. Every TERREN garment comes with a traceability code that reveals its complete journey — from the field where the fiber grew to the hands that stitched it together.
            </p>
          </div>

          <div className="reveal grid grid-cols-2 md:grid-cols-4 gap-6 opacity-0 translate-y-8 transition-all duration-1000">
            {[
              { label: 'Organic Linen', cert: 'Certified European Flax®', img: 'suit.PNG' },
              { label: 'Organic Cotton', cert: 'GOTS Certified', img: 'cotton.PNG' },
              { label: 'Hemp', cert: 'Naturally Pest-Free', img: 'women.PNG' },
              { label: 'Tencel™ Lyocell', cert: 'Closed-Loop Process', img: 'https://images.unsplash.com/photo-1520006403909-838d6b92c22e?auto=format&fit=crop&q=80&w=600' }
            ].map((mat, i) => (
              <div key={i} className="group relative aspect-square rounded-3xl overflow-hidden cursor-pointer">
                <img src={mat.img} alt={mat.label} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#5A4D42]/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-white text-xs font-bold uppercase tracking-widest">{mat.label}</p>
                  <p className="text-white/70 text-[10px] mt-1 font-light tracking-wider">{mat.cert}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="reveal mt-32 grid grid-cols-1 md:grid-cols-5 gap-0 border border-[#D4C5B2]/50 rounded-3xl overflow-hidden bg-[#F5F0E8]/50 opacity-0 translate-y-8 transition-all duration-1000">
            {[
              { Icon: Sprout, num: '01', title: 'Seed & Soil', desc: 'Organic farms in Portugal & France' },
              { Icon: Palette, num: '02', title: 'Fiber & Dye', desc: 'Plant-based, zero chemical dyes' },
              { Icon: Scissors, num: '03', title: 'Cut & Sew', desc: 'Fair-wage artisan ateliers' },
              { Icon: Package, num: '04', title: 'Pack & Ship', desc: 'Plastic-free, carbon-neutral' },
              { Icon: HeartHandshake, num: '05', title: 'Wear & Return', desc: 'Composting take-back plan' }
            ].map((step, i) => (
              <div key={i} className={`p-8 lg:p-12 text-center group hover:bg-[#E8DFD3]/20 transition-all duration-500 ${i !== 4 ? 'border-b md:border-b-0 md:border-r border-[#D4C5B2]/50' : ''}`}>
                <div className="w-12 h-12 rounded-full bg-[#2D4A3E]/10 flex items-center justify-center mx-auto mb-6 text-[#2D4A3E] font-serif font-bold">{step.num}</div>
                <step.Icon size={24} className="text-[#5C6B4F] mx-auto mb-4" />
                <h4 className="font-serif text-lg text-[#5A4D42] mb-2">{step.title}</h4>
                <p className="text-[#8C7B6B] text-[11px] font-light leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="reveal mt-24 grid grid-cols-2 md:grid-cols-4 gap-12 border-t border-[#D4C5B2]/50 pt-16 opacity-0 translate-y-8 transition-all duration-1000">
            {[
              { val: '0%', label: 'Synthetic Fibers' },
              { val: '83%', label: 'Reduced Water Usage' },
              { val: '47', label: 'Artisan Partners' },
              { val: '100%', label: 'Biodegradable' }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="font-serif text-5xl md:text-6xl font-light text-[#2D4A3E]">{stat.val}</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#8C7B6B] mt-4 font-bold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Break */}
      <section className="relative h-[80vh] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1920" alt="Lookbook" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#5A4D42]/30"></div>
        <div className="absolute inset-0 flex items-center justify-center text-center px-6">
          <div className="reveal opacity-0 translate-y-8 transition-all duration-1000">
            <p className="text-white/70 text-[10px] uppercase tracking-[0.4em] font-bold mb-8">LOOKBOOK AW25</p>
            <h2 className="font-serif text-4xl md:text-7xl font-light text-white leading-tight italic max-w-4xl">
              Between the tide <br/>& the turning leaf
            </h2>
            <a href="#" className="group inline-flex items-center gap-3 mt-12 bg-white/10 backdrop-blur-md text-white text-xs font-bold uppercase tracking-widest px-10 py-5 rounded-full border border-white/30 hover:bg-white/20 transition-all">
              View Lookbook <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section id="community" className="py-24 md:py-40 bg-[#F5F0E8]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="reveal text-center mb-24 opacity-0 translate-y-8 transition-all duration-1000">
            <span className="inline-block text-[10px] font-medium uppercase tracking-[0.3em] text-[#5C6B4F] mb-6">Community</span>
            <h2 className="font-serif text-3xl md:text-6xl font-light text-[#5A4D42] leading-tight">
              Worn by <span className="italic text-[#2D4A3E]">real people</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { name: 'Mae A.', loc: 'Kyoto, Japan', handle: '#RelaxedMorningSet', img: 'japan.PNG' },
              { name: 'Leo M.', loc: 'Lisbon, Portugal', handle: '#FieldJacket', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=600' },
              { name: 'Suki L.', loc: 'Cornwall, UK', handle: '#SoftWrapCardigan', img: 'ceo.PNG' }
            ].map((person, i) => (
              <div key={i} className="reveal group opacity-0 translate-y-8 transition-all duration-1000">
                <div className="aspect-[3/4] rounded-3xl overflow-hidden mb-8 shadow-sm">
                  <img src={person.img} alt={person.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.5s]" />
                </div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#D4C5B2] overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?u=${person.name}`} alt={person.name} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#5A4D42]">{person.name}</p>
                    <p className="text-[10px] text-[#8C7B6B] tracking-wider uppercase">{person.loc}</p>
                  </div>
                </div>
                <p className="text-[#8C7B6B] text-[15px] font-light leading-relaxed italic">
                  "Finally, clothes that respect my values without sacrificing beauty. It becomes yours with every wash."
                </p>
                <p className="text-[10px] uppercase tracking-widest text-[#5C6B4F] font-bold mt-4">{person.handle}</p>
              </div>
            ))}
          </div>

          <div className="reveal text-center mt-20 opacity-0 translate-y-8 transition-all duration-1000">
            <p className="text-[#8C7B6B] text-sm font-light mb-6">Share your TERREN moments</p>
            <a href="#" className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-[#2D4A3E] border-b border-[#2D4A3E]/20 pb-2 hover:border-[#2D4A3E] transition-all">
              <Instagram size={18} /> @TERREN.COMMUNITY
            </a>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 md:py-40">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="reveal bg-[#2D4A3E] rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden opacity-0 translate-y-8 transition-all duration-1000">
            <div className="absolute inset-0 opacity-10">
              <img src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=1200" alt="" className="w-full h-full object-cover" />
            </div>
            <div className="relative z-10">
              <span className="inline-block text-[10px] font-medium uppercase tracking-[0.4em] text-white/50 mb-8">STAY GROUNDED</span>
              <h2 className="font-serif text-3xl md:text-6xl font-light text-white leading-tight mb-6">
                Letters from the earth
              </h2>
              <p className="text-white/60 font-light text-base md:text-lg max-w-md mx-auto mb-12 leading-relaxed">
                Slow dispatches — new collections, material stories, and the quiet moments that inspire us.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row items-center gap-4 max-w-md mx-auto">
                <input 
                  type="email" 
                  required 
                  placeholder="your@email.com" 
                  className="w-full flex-1 px-8 py-5 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-white/50 focus:bg-white/15 transition-all" 
                />
                <button type="submit" className="w-full sm:w-auto bg-white text-[#2D4A3E] text-xs font-bold uppercase tracking-widest px-10 py-5 rounded-full hover:bg-[#E8DFD3] transition-all whitespace-nowrap">
                  Subscribe
                </button>
              </form>
              <p className={`text-white/50 text-xs mt-6 transition-all duration-500 ${isSubscribed ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
                ✓ Welcome to the TERREN community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-[#D4C5B2]/50">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-16">
            <div className="col-span-2">
              <p className="font-serif text-3xl font-semibold text-[#2D4A3E] tracking-wider mb-8">TERREN</p>
              <p className="text-[#8C7B6B] text-base font-light leading-relaxed max-w-xs">
                Fashion from the earth,<br/>for the earth. Designed with care,<br/>made with respect.
              </p>
              <div className="flex items-center gap-5 mt-10">
                {[Instagram, Twitter, Mail].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-full border border-[#D4C5B2]/50 flex items-center justify-center text-[#5A4D42] hover:text-[#2D4A3E] hover:border-[#5C6B4F]/50 transition-all">
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            {['Shop', 'About', 'Help'].map((col) => (
              <div key={col}>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#5C6B4F] font-bold mb-8">{col}</p>
                <ul className="space-y-4">
                  {col === 'Shop' && ['New Arrivals', 'Home', 'Commute', 'Outdoor', 'Care'].map(l => <li key={l}><a href="#" className="text-sm text-[#8C7B6B] font-light hover:text-[#2D4A3E] transition-colors">{l}</a></li>)}
                  {col === 'About' && ['Story', 'Materials', 'Production', 'Journal', 'Careers'].map(l => <li key={l}><a href="#" className="text-sm text-[#8C7B6B] font-light hover:text-[#2D4A3E] transition-colors">{l}</a></li>)}
                  {col === 'Help' && ['Size Guide', 'Shipping', 'Returns', 'Garment Care', 'Contact'].map(l => <li key={l}><a href="#" className="text-sm text-[#8C7B6B] font-light hover:text-[#2D4A3E] transition-colors">{l}</a></li>)}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-24 pt-8 border-t border-[#D4C5B2]/30 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-[11px] text-[#8C7B6B]/50 font-medium tracking-wider uppercase">© 2025 TERREN. ALL RIGHTS RESERVED.</p>
            <div className="flex items-center gap-8">
              {['Privacy', 'Terms', 'Sustainability Report'].map(l => (
                <a key={l} href="#" className="text-[11px] text-[#8C7B6B]/50 font-medium uppercase tracking-wider hover:text-[#5C6B4F] transition-colors">{l}</a>
              ))}
            </div>
            <div className="flex items-center gap-3 text-[#8C7B6B]/40">
              <Globe size={14} />
              <select className="bg-transparent text-[11px] font-bold uppercase tracking-widest outline-none cursor-pointer">
                <option>EN</option>
                <option>FR</option>
                <option>DE</option>
              </select>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;