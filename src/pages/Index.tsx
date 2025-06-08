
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
    document.documentElement.classList.toggle('dark');
  };

  const PricingCard = ({ plan, price, features, gradient = "gradient-card", isPopular = false }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
      <div 
        className={`${gradient} hover-3d cursor-pointer p-8 rounded-3xl transition-all duration-500 ${
          isPopular ? 'ring-4 ring-white/30' : ''
        }`}
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
      >
        <div className="scroll-reveal text-white">
          <h3 className="text-huge text-glow mb-4">{plan}</h3>
          <div className="text-mega text-glow mb-6">${price}</div>
          
          <div className={`transition-all duration-500 overflow-hidden ${
            isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}>
            <ul className="space-y-3 mb-8">
              {features.map((feature, index) => (
                <li key={index} className="text-big text-white/90 flex items-center">
                  <span className="text-white mr-3 text-xl">▶</span>
                  {feature}
                </li>
              ))}
            </ul>
            <button className="w-full glass-effect text-white py-4 px-8 text-big rounded-xl transition-all duration-300 hover:bg-white/20">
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
    <div className={`min-h-screen bg-white ${darkMode ? 'dark' : ''}`}>
      {/* Header */}
      <header className="sticky top-0 z-50 glass-effect">
        <div className="flex items-center justify-between p-6">
          <div className="scroll-reveal">
            <h1 className="text-huge text-gray-900 font-black">QUANTUM.GRID</h1>
          </div>
          <button 
            onClick={() => setDrawerOpen(true)}
            className="text-gray-900 hover:text-purple-600 transition-colors p-2"
          >
            <Menu size={32} />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="min-h-screen gradient-section flex items-center justify-center relative overflow-hidden">
        <div className="glass-effect p-16 max-w-4xl mx-8 text-center rounded-3xl">
          <div className="scroll-reveal">
            <h2 className="text-ultra text-white text-glow mb-8">
              FUTURE IS NOW
            </h2>
            <p className="text-big text-white/90 mb-12 text-glow">
              Advanced SaaS solutions for the next generation
            </p>
            <button className="glass-effect text-white py-6 px-12 text-big rounded-2xl transition-all duration-300 hover:bg-white/20 hover:scale-105">
              INITIALIZE SYSTEM
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-8">
          <div className="scroll-reveal text-center mb-16">
            <h3 className="text-mega text-gray-900 mb-6">SELECT PROTOCOL</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <PricingCard 
              plan="BASIC"
              price="29"
              features={["Core Systems", "Basic Support", "Standard Security"]}
              gradient="gradient-card"
            />
            <PricingCard 
              plan="PREMIUM"
              price="79"
              features={["Advanced Systems", "Priority Support", "Enhanced Security", "Analytics Dashboard"]}
              gradient="gradient-card-2"
              isPopular={true}
            />
            <PricingCard 
              plan="PRO"
              price="149"
              features={["Full Systems Access", "24/7 Support", "Maximum Security", "Custom Integration", "Dedicated Manager"]}
              gradient="gradient-card-3"
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 overflow-hidden bg-gray-50">
        <div className="scroll-reveal text-center mb-12">
          <h3 className="text-mega text-gray-900">USER FEEDBACK</h3>
        </div>
        
        <div className="relative">
          <div className="infinite-scroll flex space-x-8 whitespace-nowrap">
            {[...testimonials, ...testimonials].map((testimonial, index) => (
              <div key={index} className="gradient-card p-8 min-w-96 inline-block rounded-2xl">
                <p className="text-big text-white mb-6">"{testimonial.text}"</p>
                <div className="text-white/80 text-xl">
                  {testimonial.name} - {testimonial.role}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 bg-white">
        <div className="container mx-auto px-8 text-center">
          <div className="scroll-reveal space-y-12">
            <div className="grid md:grid-cols-4 gap-8">
              {['SYSTEMS', 'PROTOCOLS', 'SECURITY', 'SUPPORT'].map((section, index) => (
                <div key={index} className={`gradient-card-${(index % 3) + 1} p-8 rounded-2xl hover:scale-105 transition-all duration-300 cursor-pointer`}>
                  <h4 className="text-huge text-white mb-4">{section}</h4>
                  <div className="text-white/80 text-xl">Access {section.toLowerCase()}</div>
                </div>
              ))}
            </div>
            
            <div className="text-gray-600 text-xl">
              © 2024 QUANTUM.GRID - ALL SYSTEMS OPERATIONAL
            </div>
          </div>
        </div>
      </footer>

      {/* Fixed Controls */}
      <div className="fixed bottom-6 left-6 z-50 space-y-4">
        <button
          onClick={toggleDarkMode}
          className="glass-effect p-4 text-gray-900 hover:bg-white/20 transition-all rounded-2xl"
        >
          {darkMode ? <Sun size={24} /> : <Moon size={24} />}
        </button>
        
        <button
          onClick={() => setRocketPanelOpen(!rocketPanelOpen)}
          className="glass-effect p-4 text-gray-900 hover:bg-white/20 transition-all rounded-2xl"
        >
          <Rocket size={24} />
        </button>

        {/* Rocket Panel */}
        <div className={`rocket-panel rounded-2xl p-6 w-56 ${rocketPanelOpen ? 'open' : ''}`}>
          <div className="space-y-3">
            {[
              { icon: User, text: 'SIGNUP' },
              { icon: User, text: 'LOGIN' },
              { icon: CreditCard, text: 'REGISTER' },
              { icon: MessageCircle, text: 'ADMIN CHAT' }
            ].map((item, index) => (
              <button key={index} className="w-full flex items-center space-x-3 text-white hover:bg-white/10 p-3 rounded-xl transition-colors">
                <item.icon size={20} />
                <span className="text-lg">{item.text}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Drawer */}
      <div className={`fixed inset-0 z-50 ${drawerOpen ? '' : 'pointer-events-none'}`}>
        <div 
          className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity ${
            drawerOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setDrawerOpen(false)}
        />
        
        <div className={`absolute right-0 top-0 h-full w-96 glass-effect transform transition-transform ${
          drawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="p-8">
            <div className="flex items-center justify-between mb-12">
              <div className="flex items-center space-x-3">
                <Github size={24} className="text-gray-900" />
                <span className="text-huge text-gray-900 font-bold">CONTROL PANEL</span>
              </div>
              <button onClick={() => setDrawerOpen(false)} className="text-gray-900 p-2">
                <X size={24} />
              </button>
            </div>
            
            <nav className="space-y-6">
              {[
                { icon: User, text: 'User Profile', desc: 'Manage account settings' },
                { icon: CreditCard, text: 'Plans & Billing', desc: 'Subscription management' },
                { icon: Users, text: 'Teams', desc: 'Collaborate with others' },
              ].map((item, index) => (
                <div key={index} className="gradient-card p-6 rounded-2xl hover:scale-105 transition-all duration-300 cursor-pointer">
                  <div className="flex items-start space-x-4">
                    <item.icon size={24} className="text-white mt-1" />
                    <div>
                      <div className="text-white font-semibold text-xl">{item.text}</div>
                      <div className="text-white/80 text-lg">{item.desc}</div>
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
