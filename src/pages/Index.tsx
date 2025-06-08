
import React, { useState, useEffect } from 'react';
import { Menu, Moon, Sun, Rocket, User, Users, CreditCard, MessageCircle, X, Github } from 'lucide-react';

const Index = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [rocketPanelOpen, setRocketPanelOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Scroll reveal effect
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.scroll-reveal');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('light');
  };

  const PricingCard = ({ plan, price, features, isPopular = false }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
      <div 
        className={`crt-panel hover-3d cursor-pointer p-6 transition-all duration-300 ${
          isPopular ? 'bg-gradient-to-br from-accent/20 to-primary/10' : ''
        }`}
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
      >
        <div className="scroll-reveal">
          <h3 className="crt-text text-xl font-bold mb-2">{plan}</h3>
          <div className="crt-text text-3xl font-mono mb-4">${price}</div>
          
          <div className={`transition-all duration-300 overflow-hidden ${
            isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}>
            <ul className="space-y-2 mb-6">
              {features.map((feature, index) => (
                <li key={index} className="crt-text text-sm flex items-center">
                  <span className="text-primary mr-2">▶</span>
                  {feature}
                </li>
              ))}
            </ul>
            <button className="w-full bg-primary/20 hover:bg-primary/30 border border-primary crt-text py-2 px-4 transition-colors neon-glow">
              TRY NOW
            </button>
          </div>
        </div>
      </div>
    );
  };

  const testimonials = [
    { name: "Alex Chen", role: "CTO", text: "Revolutionary platform that transformed our workflow" },
    { name: "Sarah Kim", role: "Designer", text: "Intuitive interface with powerful capabilities" },
    { name: "Mike Rodriguez", role: "Developer", text: "Best SaaS solution we've ever implemented" },
    { name: "Lisa Wang", role: "Product Manager", text: "Exceptional performance and reliability" },
  ];

  return (
    <div className={`min-h-screen ${darkMode ? '' : 'light'}`}>
      {/* Header */}
      <header className="sticky top-0 z-50 crt-panel border-t-0 border-l-0 border-r-0">
        <div className="flex items-center justify-between p-4">
          <div className="scroll-reveal">
            <h1 className="crt-text text-2xl font-bold">QUANTUM.GRID</h1>
          </div>
          <button 
            onClick={() => setDrawerOpen(true)}
            className="crt-text hover:text-primary transition-colors"
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="h-screen grid-section flex items-center justify-center relative overflow-hidden">
        <div className="crt-panel p-12 max-w-2xl mx-4 text-center bg-gradient-to-br from-accent/20 to-primary/10">
          <div className="scroll-reveal">
            <h2 className="crt-text text-5xl font-bold mb-6">
              FUTURE IS NOW
            </h2>
            <p className="crt-text text-xl mb-8 opacity-80">
              Advanced SaaS solutions for the next generation
            </p>
            <button className="bg-primary/20 hover:bg-primary/30 border border-primary crt-text py-3 px-8 transition-colors neon-glow text-lg">
              INITIALIZE SYSTEM
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="grid-section py-16">
        <div className="container mx-auto px-4">
          <div className="scroll-reveal text-center mb-12">
            <h3 className="crt-text text-3xl font-bold mb-4">SELECT PROTOCOL</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-1 max-w-4xl mx-auto">
            <PricingCard 
              plan="BASIC"
              price="29"
              features={["Core Systems", "Basic Support", "Standard Security"]}
            />
            <PricingCard 
              plan="PREMIUM"
              price="79"
              features={["Advanced Systems", "Priority Support", "Enhanced Security", "Analytics Dashboard"]}
              isPopular={true}
            />
            <PricingCard 
              plan="PRO"
              price="149"
              features={["Full Systems Access", "24/7 Support", "Maximum Security", "Custom Integration", "Dedicated Manager"]}
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="grid-section py-16 overflow-hidden">
        <div className="scroll-reveal text-center mb-8">
          <h3 className="crt-text text-3xl font-bold">USER FEEDBACK</h3>
        </div>
        
        <div className="relative">
          <div className="infinite-scroll flex space-x-8 whitespace-nowrap">
            {[...testimonials, ...testimonials].map((testimonial, index) => (
              <div key={index} className="crt-panel p-6 min-w-80 inline-block">
                <p className="crt-text mb-4">"{testimonial.text}"</p>
                <div className="crt-text text-sm opacity-70">
                  {testimonial.name} - {testimonial.role}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="grid-section py-16 border-b-0">
        <div className="container mx-auto px-4 text-center">
          <div className="scroll-reveal space-y-8">
            <div className="grid md:grid-cols-4 gap-8">
              {['SYSTEMS', 'PROTOCOLS', 'SECURITY', 'SUPPORT'].map((section, index) => (
                <div key={index} className="crt-panel p-4 hover:neon-glow transition-all cursor-pointer">
                  <h4 className="crt-text font-bold mb-2">{section}</h4>
                  <div className="crt-text text-sm opacity-70">Access {section.toLowerCase()}</div>
                </div>
              ))}
            </div>
            
            <div className="crt-text opacity-60 text-sm">
              © 2024 QUANTUM.GRID - ALL SYSTEMS OPERATIONAL
            </div>
          </div>
        </div>
      </footer>

      {/* Fixed Controls */}
      <div className="fixed bottom-4 left-4 z-50 space-y-2">
        <button
          onClick={toggleDarkMode}
          className="crt-panel p-3 crt-text hover:neon-glow transition-all block"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        
        <button
          onClick={() => setRocketPanelOpen(!rocketPanelOpen)}
          className="crt-panel p-3 crt-text hover:neon-glow transition-all block"
        >
          <Rocket size={20} />
        </button>

        {/* Rocket Panel */}
        <div className={`rocket-panel crt-panel p-4 w-48 ${rocketPanelOpen ? 'open' : ''}`}>
          <div className="space-y-2">
            {[
              { icon: User, text: 'SIGNUP' },
              { icon: User, text: 'LOGIN' },
              { icon: CreditCard, text: 'REGISTER' },
              { icon: MessageCircle, text: 'ADMIN CHAT' }
            ].map((item, index) => (
              <button key={index} className="w-full flex items-center space-x-2 crt-text hover:bg-primary/10 p-2 transition-colors">
                <item.icon size={16} />
                <span className="text-sm">{item.text}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Drawer */}
      <div className={`fixed inset-0 z-50 ${drawerOpen ? '' : 'pointer-events-none'}`}>
        <div 
          className={`absolute inset-0 bg-background/80 backdrop-blur-sm transition-opacity ${
            drawerOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setDrawerOpen(false)}
        />
        
        <div className={`absolute right-0 top-0 h-full w-80 crt-panel border-l transform transition-transform ${
          drawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="p-6">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-2">
                <Github size={20} className="crt-text" />
                <span className="crt-text font-bold">CONTROL PANEL</span>
              </div>
              <button onClick={() => setDrawerOpen(false)} className="crt-text">
                <X size={20} />
              </button>
            </div>
            
            <nav className="space-y-4">
              {[
                { icon: User, text: 'User Profile', desc: 'Manage account settings' },
                { icon: CreditCard, text: 'Plans & Billing', desc: 'Subscription management' },
                { icon: Users, text: 'Teams', desc: 'Collaborate with others' },
              ].map((item, index) => (
                <div key={index} className="crt-panel p-4 hover:neon-glow transition-all cursor-pointer">
                  <div className="flex items-start space-x-3">
                    <item.icon size={20} className="crt-text mt-1" />
                    <div>
                      <div className="crt-text font-semibold">{item.text}</div>
                      <div className="crt-text text-sm opacity-70">{item.desc}</div>
                    </div>
                  </div>
                </div>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
