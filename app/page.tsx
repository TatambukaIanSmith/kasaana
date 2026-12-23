'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function LandingPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    setIsLoaded(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const megaMenus = {
    product: {
      sections: [
        {
          title: 'PRODUCT',
          items: [
            { name: 'Kasaana Herbal Drink', desc: 'Natural fermented beverage', href: '#product' },
            { name: 'Ingredients', desc: 'Premium natural herbs', href: '#ingredients' },
            { name: 'Benefits', desc: 'Health and wellness', href: '#benefits' },
          ]
        },
        {
          title: 'FEATURES',
          items: [
            { name: 'Natural Fermentation', desc: 'Traditional methods', href: '#' },
            { name: 'Quality Control', desc: 'Rigorous testing', href: '#' },
            { name: 'Sustainability', desc: 'Eco-friendly practices', href: '#' },
          ]
        }
      ]
    },
    story: {
      sections: [
        {
          title: 'ABOUT US',
          items: [
            { name: 'Our Story', desc: 'How we started', href: '#story' },
            { name: 'Mission', desc: 'Our purpose', href: '#' },
            { name: 'Values', desc: 'What we stand for', href: '#' },
          ]
        },
        {
          title: 'TEAM',
          items: [
            { name: 'Founders', desc: 'Meet the team', href: '#' },
            { name: 'Careers', desc: 'Join our team', href: '#' },
          ]
        }
      ]
    },
    benefits: {
      sections: [
        {
          title: 'HEALTH BENEFITS',
          items: [
            { name: 'Natural Energy', desc: 'Sustained vitality from herbs', href: '#benefits' },
            { name: 'Gut Health', desc: 'Fermented goodness', href: '#' },
            { name: 'Mental Clarity', desc: 'Zero alcohol, sharp focus', href: '#' },
          ]
        },
        {
          title: 'LIFESTYLE',
          items: [
            { name: 'Authentic Taste', desc: 'Complex natural flavors', href: '#' },
            { name: 'All Natural', desc: 'No artificial ingredients', href: '#' },
          ]
        }
      ]
    },
    retailers: {
      sections: [
        {
          title: 'FOR RETAILERS',
          items: [
            { name: 'Become a Retailer', desc: 'Partner with us', href: '#retailers' },
            { name: 'Wholesale Pricing', desc: 'Volume discounts', href: '#' },
            { name: 'Support', desc: 'Retailer resources', href: '#' },
          ]
        }
      ]
    },
    contact: {
      sections: [
        {
          title: 'GET IN TOUCH',
          items: [
            { name: 'Contact Us', desc: 'Send us a message', href: '#contact' },
            { name: 'Support', desc: 'Get help', href: '#' },
            { name: 'Sales Inquiry', desc: 'Bulk orders', href: '#' },
          ]
        },
        {
          title: 'LOCATIONS',
          items: [
            { name: 'Find Retailers', desc: 'Store locator', href: '#' },
            { name: 'Headquarters', desc: 'Visit us', href: '#' },
          ]
        }
      ]
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ backgroundColor: '#452210' }}>
      {/* Animated Ambilight Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-orange-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] bg-amber-600/15 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/3 left-1/2 w-80 h-80 bg-orange-500/15 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }} />
        
        {/* Gradient Overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-900/5 to-amber-900/5" />
      </div>

      {/* Navigation - GitHub Style with Mega Menu */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#452210]/95 backdrop-blur-2xl border-b border-orange-900/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-600 to-orange-500 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <span className="text-lg font-bold text-white">KASAANA</span>
            </div>

            {/* Nav Links - GitHub Style */}
            <div className="hidden md:flex items-center gap-1">
              <div 
                className="relative group"
                onMouseEnter={() => setActiveDropdown('product')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="px-4 py-2 text-sm font-medium text-orange-100 hover:text-white hover:bg-white/10 rounded-lg transition-all flex items-center gap-1">
                  Product
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
                
                {/* Mega Menu Dropdown */}
                {activeDropdown === 'product' && (
                  <div className="absolute left-0 top-full mt-1 w-screen max-w-screen-lg -translate-x-1/4 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="bg-[#2a1810] border border-orange-900/30 rounded-2xl shadow-2xl p-8 backdrop-blur-xl">
                      <div className="grid grid-cols-2 gap-8">
                        {megaMenus.product.sections.map((section, idx) => (
                          <div key={idx}>
                            <h3 className="text-xs font-bold text-orange-400 uppercase tracking-wider mb-4">{section.title}</h3>
                            <div className="space-y-2">
                              {section.items.map((item, i) => (
                                <a 
                                  key={i}
                                  href={item.href}
                                  className="block p-3 rounded-lg hover:bg-white/5 transition-colors group"
                                >
                                  <div className="font-semibold text-white group-hover:text-orange-400 transition-colors">{item.name}</div>
                                  <div className="text-sm text-orange-200/60 mt-0.5">{item.desc}</div>
                                </a>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div 
                className="relative group"
                onMouseEnter={() => setActiveDropdown('story')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="px-4 py-2 text-sm font-medium text-orange-100 hover:text-white hover:bg-white/10 rounded-lg transition-all flex items-center gap-1">
                  Our Story
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
                
                {activeDropdown === 'story' && (
                  <div className="absolute left-0 top-full mt-1 w-screen max-w-md -translate-x-1/4 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="bg-[#2a1810] border border-orange-900/30 rounded-2xl shadow-2xl p-8 backdrop-blur-xl">
                      <div className="grid grid-cols-2 gap-8">
                        {megaMenus.story.sections.map((section, idx) => (
                          <div key={idx}>
                            <h3 className="text-xs font-bold text-orange-400 uppercase tracking-wider mb-4">{section.title}</h3>
                            <div className="space-y-2">
                              {section.items.map((item, i) => (
                                <a 
                                  key={i}
                                  href={item.href}
                                  className="block p-3 rounded-lg hover:bg-white/5 transition-colors group"
                                >
                                  <div className="font-semibold text-white group-hover:text-orange-400 transition-colors">{item.name}</div>
                                  <div className="text-sm text-orange-200/60 mt-0.5">{item.desc}</div>
                                </a>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <a href="#benefits" className="px-4 py-2 text-sm font-medium text-orange-100 hover:text-white hover:bg-white/10 rounded-lg transition-all">
                Benefits
              </a>
              
              <div 
                className="relative group"
                onMouseEnter={() => setActiveDropdown('benefits')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="px-4 py-2 text-sm font-medium text-orange-100 hover:text-white hover:bg-white/10 rounded-lg transition-all flex items-center gap-1">
                  Benefits
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
                
                {activeDropdown === 'benefits' && (
                  <div className="absolute left-0 top-full mt-1 w-screen max-w-screen-lg -translate-x-1/4 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="bg-[#2a1810] border border-orange-900/30 rounded-2xl shadow-2xl p-8 backdrop-blur-xl">
                      <div className="grid grid-cols-2 gap-8">
                        {megaMenus.benefits.sections.map((section, idx) => (
                          <div key={idx}>
                            <h3 className="text-xs font-bold text-orange-400 uppercase tracking-wider mb-4">{section.title}</h3>
                            <div className="space-y-2">
                              {section.items.map((item, i) => (
                                <a 
                                  key={i}
                                  href={item.href}
                                  className="block p-3 rounded-lg hover:bg-white/5 transition-colors group"
                                >
                                  <div className="font-semibold text-white group-hover:text-orange-400 transition-colors">{item.name}</div>
                                  <div className="text-sm text-orange-200/60 mt-0.5">{item.desc}</div>
                                </a>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              <div 
                className="relative group"
                onMouseEnter={() => setActiveDropdown('retailers')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="px-4 py-2 text-sm font-medium text-orange-100 hover:text-white hover:bg-white/10 rounded-lg transition-all flex items-center gap-1">
                  Retailers
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
                
                {activeDropdown === 'retailers' && (
                  <div className="absolute left-0 top-full mt-1 w-80 -translate-x-1/4 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="bg-[#2a1810] border border-orange-900/30 rounded-2xl shadow-2xl p-8 backdrop-blur-xl">
                      {megaMenus.retailers.sections.map((section, idx) => (
                        <div key={idx}>
                          <h3 className="text-xs font-bold text-orange-400 uppercase tracking-wider mb-4">{section.title}</h3>
                          <div className="space-y-2">
                            {section.items.map((item, i) => (
                              <a 
                                key={i}
                                href={item.href}
                                className="block p-3 rounded-lg hover:bg-white/5 transition-colors group"
                              >
                                <div className="font-semibold text-white group-hover:text-orange-400 transition-colors">{item.name}</div>
                                <div className="text-sm text-orange-200/60 mt-0.5">{item.desc}</div>
                              </a>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div 
                className="relative group"
                onMouseEnter={() => setActiveDropdown('contact')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="px-4 py-2 text-sm font-medium text-orange-100 hover:text-white hover:bg-white/10 rounded-lg transition-all flex items-center gap-1">
                  Contact
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
                
                {activeDropdown === 'contact' && (
                  <div className="absolute left-0 top-full mt-1 w-screen max-w-screen-lg -translate-x-1/2 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="bg-[#2a1810] border border-orange-900/30 rounded-2xl shadow-2xl p-8 backdrop-blur-xl">
                      <div className="grid grid-cols-2 gap-8">
                        {megaMenus.contact.sections.map((section, idx) => (
                          <div key={idx}>
                            <h3 className="text-xs font-bold text-orange-400 uppercase tracking-wider mb-4">{section.title}</h3>
                            <div className="space-y-2">
                              {section.items.map((item, i) => (
                                <a 
                                  key={i}
                                  href={item.href}
                                  className="block p-3 rounded-lg hover:bg-white/5 transition-colors group"
                                >
                                  <div className="font-semibold text-white group-hover:text-orange-400 transition-colors">{item.name}</div>
                                  <div className="text-sm text-orange-200/60 mt-0.5">{item.desc}</div>
                                </a>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex items-center gap-3">
              <Link 
                href="/login"
                className="hidden sm:inline-flex px-4 py-2 text-sm font-medium text-orange-100 hover:text-white transition-colors"
              >
                Log in
              </Link>
              <Link 
                href="/login"
                className="px-4 py-2 bg-white hover:bg-orange-50 text-[#452210] text-sm font-medium rounded-lg transition-all"
              >
                Sign up
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Red Bull Style Full Width */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Full-width background image with overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-stone-900/70 via-stone-900/50 to-stone-900/70 z-10" />
          {/* You can replace this with an actual background image of production/brewing */}
          <div className="w-full h-full bg-gradient-to-br from-orange-900 via-amber-800 to-stone-900" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className={`space-y-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              {/* Headline - Red Bull Style */}
              <div className="space-y-4">
                <h1 className="text-6xl lg:text-8xl font-black text-white leading-none tracking-tighter">
                  KASAANA
                </h1>
                <p className="text-2xl lg:text-4xl text-orange-400 font-bold leading-tight">
                  Non-Alcoholic Fermented Beverage
                </p>
                <p className="text-lg lg:text-xl text-stone-300 leading-relaxed max-w-xl">
                  Premium herbal beverage crafted with traditional fermentation methods. Ready to drink, 250ml of natural excellence.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href="/login"
                  className="group px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-none transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 uppercase tracking-wider text-sm"
                >
                  <span>Access System</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>

                <button className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-none hover:bg-white hover:text-stone-900 transition-all duration-300 uppercase tracking-wider text-sm">
                  Discover More
                </button>
              </div>
            </div>

            {/* Right Side - Premium Bottle */}
            <div className={`relative transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="relative h-[600px] flex items-center justify-center">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-b from-orange-500/30 via-amber-500/40 to-orange-600/30 blur-[80px] scale-110 animate-pulse" />
                
                <Image
                  src="/images/kasaana_bottle.jpeg"
                  alt="Kasaana Non-Alcoholic Fermented Beverage"
                  width={400}
                  height={650}
                  className="relative z-10 drop-shadow-[0_30px_60px_rgba(0,0,0,0.5)] hover:scale-105 transition-transform duration-500 object-contain"
                  priority
                  quality={100}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-20">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white rounded-full animate-pulse" />
          </div>
        </div>

        {/* Seamless transition to next section */}
        <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-b from-transparent via-stone-900/40 to-stone-900 pointer-events-none z-15" />
      </section>

      {/* Full-Width Experience Section */}
      <section className="relative py-0 bg-stone-900 overflow-hidden">
        {/* Seamless transition from previous section */}
        <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-stone-900 via-stone-900/95 to-stone-900 pointer-events-none z-10" />
        
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        </div>

        <div className="relative">
          {/* Bold Statement Section */}
          <div className="py-32 px-6 lg:px-8 text-center">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-5xl lg:text-7xl font-black text-white mb-8 leading-tight">
                REVITALIZE YOUR
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-amber-400">
                  NATURAL ENERGY
                </span>
              </h2>
              <p className="text-xl lg:text-2xl text-orange-100 max-w-3xl mx-auto leading-relaxed">
                Experience the power of traditional herbal fermentation. KASAANA awakens your senses with nature's finest ingredients, crafted to fuel your day the natural way.
              </p>
            </div>
          </div>

          {/* Three Pillars Grid */}
          <div className="grid md:grid-cols-3 gap-0 border-t border-stone-800">
            {[
              {
                title: 'NATURALLY FERMENTED',
                desc: 'Time-honored brewing techniques unlock maximum flavor and natural benefits',
                stat: '100%',
                label: 'Natural',
              },
              {
                title: 'ZERO ALCOHOL',
                desc: 'All the refreshment, all the taste, zero compromise on clarity and performance',
                stat: '0%',
                label: 'Alcohol',
              },
              {
                title: 'HERBAL POWER',
                desc: 'Premium botanicals carefully selected for taste, aroma, and natural vitality',
                stat: '250ml',
                label: 'Pure Energy',
              },
            ].map((item, idx) => (
              <div key={idx} className="group relative p-12 border-r border-stone-800 last:border-r-0 hover:bg-stone-800/50 transition-all duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-600/0 to-orange-600/0 group-hover:from-orange-600/5 group-hover:to-transparent transition-all duration-500" />
                <div className="relative">
                  <div className="text-6xl font-black text-orange-500 mb-4">{item.stat}</div>
                  <div className="text-xs font-bold text-orange-400 uppercase tracking-widest mb-4">{item.label}</div>
                  <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-wide">{item.title}</h3>
                  <p className="text-stone-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Immersive Product Story Section */}
      <section className="relative py-32 bg-gradient-to-br from-stone-50 to-orange-50/30 overflow-hidden">
        {/* Decorative background */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-200/20 rounded-full blur-[200px]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-amber-200/20 rounded-full blur-[200px]" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            {/* Left - Story */}
            <div className="space-y-8">
              <div className="inline-block">
                <span className="px-4 py-2 bg-orange-600 text-white text-sm font-bold uppercase tracking-wider rounded-full">
                  The KASAANA Way
                </span>
              </div>
              
              <h2 className="text-5xl lg:text-6xl font-black text-stone-900 leading-tight">
                TRADITION MEETS
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-500">
                  INNOVATION
                </span>
              </h2>

              <div className="space-y-6 text-lg text-stone-700 leading-relaxed">
                <p>
                  Every bottle of KASAANA tells a story of heritage and craftsmanship. We've perfected the ancient art of herbal fermentation, blending time-tested wisdom with modern precision.
                </p>
                <p>
                  Our master brewers carefully select premium botanicals, allowing nature's fermentation process to unlock complex flavors and natural benefits that energize your body and refresh your spirit.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center gap-3 px-6 py-4 bg-white rounded-2xl shadow-lg border border-orange-100">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-orange-500 rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-stone-900">48hrs</div>
                    <div className="text-sm text-stone-600">Fermentation Time</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 px-6 py-4 bg-white rounded-2xl shadow-lg border border-orange-100">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-orange-500 rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-stone-900">12+</div>
                    <div className="text-sm text-stone-600">Premium Herbs</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Visual */}
            <div className="relative">
              <div className="relative bg-gradient-to-br from-white/80 to-white/60 backdrop-blur-xl rounded-[40px] p-16 shadow-2xl border border-white/60">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-100/40 to-amber-100/40 rounded-[40px]" />
                
                <div className="relative space-y-8">
                  {[
                    { icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4', title: 'Handcrafted Excellence', desc: 'Each batch carefully monitored by expert brewmasters' },
                    { icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', title: 'Quality Guaranteed', desc: 'Rigorous testing ensures every bottle meets our standards' },
                    { icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', title: 'Fresh Every Time', desc: 'Brewed in small batches for optimal freshness' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-4 group hover:translate-x-2 transition-transform duration-300">
                      <div className="w-14 h-14 bg-gradient-to-br from-orange-600 to-orange-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-orange-500/30 group-hover:shadow-orange-500/50 transition-shadow">
                        <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                        </svg>
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-stone-900 mb-2">{item.title}</h4>
                        <p className="text-stone-600 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid - Red Bull Style */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl lg:text-6xl font-black text-stone-900 mb-6">
              WHY CHOOSE
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-500">
                KASAANA?
              </span>
            </h2>
            <p className="text-xl text-stone-600 max-w-2xl mx-auto">
              More than just a beverage. It's a lifestyle choice for those who demand natural excellence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: 'M13 10V3L4 14h7v7l9-11h-7z',
                title: 'Natural Energy',
                desc: 'Sustained vitality from herbs, not chemicals',
                color: 'from-orange-600 to-orange-500',
              },
              {
                icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z',
                title: 'Gut Health',
                desc: 'Fermented goodness supports digestion',
                color: 'from-red-600 to-red-500',
              },
              {
                icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
                title: 'Mental Clarity',
                desc: 'Zero alcohol means sharp focus',
                color: 'from-amber-600 to-amber-500',
              },
              {
                icon: 'M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
                title: 'Authentic Taste',
                desc: 'Complex flavors from real ingredients',
                color: 'from-orange-700 to-orange-600',
              },
            ].map((item, idx) => (
              <div key={idx} className="group relative bg-gradient-to-br from-stone-50 to-white p-8 rounded-3xl border border-stone-200/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                <div className="relative">
                  <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                    </svg>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-stone-900 mb-3 uppercase tracking-tight">{item.title}</h3>
                  <p className="text-stone-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action - Bold */}
      <section className="relative py-32 bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500 overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.3) 0%, transparent 50%)' }} />
        </div>
        
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-5xl lg:text-7xl font-black text-white mb-8 leading-tight drop-shadow-lg">
            READY TO EXPERIENCE
            <span className="block">THE DIFFERENCE?</span>
          </h2>
          <p className="text-xl lg:text-2xl text-orange-50 mb-12 max-w-3xl mx-auto leading-relaxed">
            Join thousands who've discovered the natural way to revitalize. Available at premium retailers nationwide.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link
              href="/login"
              className="group px-10 py-5 bg-white text-orange-600 font-black text-lg uppercase tracking-wide rounded-2xl hover:bg-stone-900 hover:text-white transition-all duration-300 hover:scale-105 shadow-2xl flex items-center gap-3"
            >
              Access Dashboard
              <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
            
            <button className="px-10 py-5 bg-transparent text-white font-black text-lg uppercase tracking-wide rounded-2xl border-4 border-white hover:bg-white hover:text-orange-600 transition-all duration-300 hover:scale-105 shadow-2xl">
              Find Retailers
            </button>
          </div>
        </div>
      </section>
      <section id="product" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl lg:text-5xl font-bold text-stone-900 mb-6">
              Crafted for Excellence
            </h2>
            <p className="text-xl text-stone-600">
              KASAANA combines traditional herbal knowledge with modern fermentation techniques to create a premium non-alcoholic beverage.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Natural Ingredients',
                desc: 'Carefully selected herbs and botanicals',
                icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4',
              },
              {
                title: 'Traditional Craft',
                desc: 'Time-honored fermentation methods',
                icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
              },
              {
                title: 'Quality Assured',
                desc: 'Rigorous testing and quality control',
                icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
              },
            ].map((item, idx) => (
              <div key={idx} className="group p-8 bg-gradient-to-br from-stone-50 to-orange-50/30 rounded-3xl border border-stone-200/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-600 to-orange-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-orange-500/20">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-stone-900 mb-3">{item.title}</h3>
                <p className="text-stone-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-600 to-orange-500 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold">KASAANA</h3>
                  <p className="text-xs text-stone-400">Herbal Products</p>
                </div>
              </div>
              <p className="text-sm text-stone-400">Premium herbal beverage manufacturing management system.</p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-stone-400">
                <li><a href="#" className="hover:text-orange-500 transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Benefits</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Quality</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">System</h4>
              <ul className="space-y-2 text-sm text-stone-400">
                <li><Link href="/login" className="hover:text-orange-500 transition-colors">Sign In</Link></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Support</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-stone-400">
                <li><a href="#" className="hover:text-orange-500 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Privacy</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-stone-800 text-center text-sm text-stone-400">
            <p>© 2024 Kasaana Herbal Products. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
