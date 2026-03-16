import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Sun,
  Snowflake,
  Calendar,
  Beaker,
  Filter,
  Wrench,
  Brush,
  AlertTriangle,
  Layers,
  Settings,
  Sparkles,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';

const Services = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = sectionRef.current?.querySelectorAll('.service-card');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: Sun,
      title: 'Seasonal Pool Opening',
      shortDesc: 'Get your pool ready for summer the right way.',
      fullDesc: 'Our comprehensive opening service removes and stores your pool cover, reconnects all equipment, performs start-up chemical treatment, inspects pumps, filters, and heaters, and ensures full water balance. You get a pool that is safe, clean, and ready for swimming from day one.',
      benefits: ['Equipment inspection', 'Chemical startup', 'Water balancing', 'Cover storage'],
      link: '/opening-closing',
      featured: true,
    },
    {
      icon: Snowflake,
      title: 'Seasonal Pool Closing & Winterization',
      shortDesc: 'Protect your investment through Ontario winters.',
      fullDesc: 'Proper winterization is critical in Ontario. We perform final chemical treatment, blow out lines to prevent freezing, plug returns, winterize all equipment, install your cover securely, and provide a written report of anything needing attention before next season.',
      benefits: ['Freeze protection', 'Line blowout', 'Equipment winterization', 'Written report'],
      link: '/opening-closing',
      featured: true,
    },
    {
      icon: Calendar,
      title: 'Weekly & Biweekly Maintenance Plans',
      shortDesc: 'Consistent care that keeps your pool perfect.',
      fullDesc: 'Choose a schedule that works for you. Our maintenance visits include skimming, brushing, vacuuming, water testing, chemical balancing, and equipment checks. You get a clean pool without lifting a finger—and weekly reports so you always know what was done.',
      benefits: ['Scheduled visits', 'Chemical balancing', 'Equipment checks', 'Weekly reports'],
      link: '/maintenance-plans',
      featured: true,
    },
    {
      icon: Beaker,
      title: 'Pool Water Balancing & Chemical Treatments',
      shortDesc: 'Perfect chemistry for safe, comfortable swimming.',
      fullDesc: 'We test and adjust pH, chlorine, alkalinity, calcium hardness, and stabilizer levels. Our technicians explain every treatment in plain language so you understand what was done and why. No guesswork, no harsh chemical smells—just balanced, comfortable water.',
      benefits: ['pH balancing', 'Chlorine management', 'Alkalinity control', 'Safe treatments'],
      link: '/water-testing',
      featured: false,
    },
    {
      icon: Filter,
      title: 'Filter Cleaning & Inspection',
      shortDesc: 'Keep your filtration system running efficiently.',
      fullDesc: 'A clean filter is essential for clear water. We perform deep filter cleaning, inspect for damage or wear, check pressure readings, and advise on replacement schedules. Regular filter maintenance extends equipment life and reduces energy costs.',
      benefits: ['Deep cleaning', 'Pressure testing', 'Damage inspection', 'Efficiency optimization'],
      link: '/contact',
      featured: false,
    },
    {
      icon: Wrench,
      title: 'Pump & Equipment Repair',
      shortDesc: 'Fast, honest repairs by certified technicians.',
      fullDesc: 'When equipment fails, you need it fixed fast. Our certified technicians diagnose issues quickly, provide upfront pricing, and perform repairs using quality parts. If replacement is more cost-effective, we will explain why—no pressure, just honest advice.',
      benefits: ['Fast diagnosis', 'Upfront pricing', 'Quality parts', 'Honest recommendations'],
      link: '/contact',
      featured: false,
    },
    {
      icon: Brush,
      title: 'Pool Vacuuming & Brushing',
      shortDesc: 'Thorough cleaning that prevents algae and stains.',
      fullDesc: 'Regular vacuuming and brushing prevent algae growth, remove debris, and keep surfaces looking new. Our technicians meticulously clean walls, floors, and waterlines—areas that automatic cleaners often miss. Your pool stays cleaner, longer.',
      benefits: ['Wall brushing', 'Floor vacuuming', 'Waterline cleaning', 'Debris removal'],
      link: '/maintenance-plans',
      featured: false,
    },
    {
      icon: AlertTriangle,
      title: 'Green Pool Recovery & Algae Treatment',
      shortDesc: 'Transform your green pool back to crystal clear.',
      fullDesc: 'Green pool? Do not panic. We have seen it all and fixed it all. Our algae treatment protocol includes shock treatment, algaecide application, thorough brushing and vacuuming, and filtration optimization. Most green pools clear up within 24–48 hours.',
      benefits: ['Shock treatment', 'Algaecide application', 'Filtration optimization', 'Follow-up care'],
      link: '/contact',
      featured: false,
    },
    {
      icon: Layers,
      title: 'Liner Inspection & Repair',
      shortDesc: 'Protect your pool liner and prevent costly leaks.',
      fullDesc: 'Your liner is a critical barrier. We inspect for tears, wrinkles, fading, and separation. Minor repairs can often extend liner life significantly. When replacement is needed, we provide measurements, recommendations, and installation referrals.',
      benefits: ['Tear detection', 'Wrinkle removal', 'Leak prevention', 'Replacement guidance'],
      link: '/contact',
      featured: false,
    },
    {
      icon: Settings,
      title: 'Pool Equipment Installation & Upgrades',
      shortDesc: 'Modern equipment for better performance and savings.',
      fullDesc: 'From energy-efficient pumps to smart automation systems, we install and configure equipment that makes pool ownership easier. We help you choose the right products for your pool size and budget, then handle professional installation and setup.',
      benefits: ['Energy efficiency', 'Smart automation', 'Professional install', 'System setup'],
      link: '/contact',
      featured: false,
    },
    {
      icon: Sparkles,
      title: 'One-Time Clean-Up Services',
      shortDesc: 'Get a neglected pool back in shape.',
      fullDesc: 'Life happens—pools get neglected. Our one-time clean-up service tackles heavy debris, algae, staining, and imbalanced water. Whether you are preparing to sell, recovering from a storm, or just getting back on track, we will restore your pool to swimmable condition.',
      benefits: ['Heavy debris removal', 'Deep cleaning', 'Water restoration', 'Equipment check'],
      link: '/contact',
      featured: false,
    },
  ];

  return (
    <div className="w-full pt-20">
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 bg-[#0B1B2D]">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/images/water_ripples_closeup.jpg"
            alt="Water background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-['Montserrat'] mb-6">
              Our Services
            </h1>
            <p className="text-lg text-gray-300 mb-8">
              Complete pool care for Hamilton homeowners. From seasonal openings to weekly 
              maintenance, we handle everything so you can just enjoy your pool.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-[#00C3FF] hover:bg-[#0088CC] text-white font-semibold px-8">
                  Get a Free Quote
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/maintenance-plans">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white text-white hover:bg-white/10 font-semibold px-8"
                >
                  View Maintenance Plans
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-16 lg:py-20 bg-sky">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 rounded-full bg-[#00C3FF]/10 text-[#00C3FF] text-sm font-medium mb-4">
              Most Popular
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2D] font-['Montserrat']">
              Featured Services
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
            {services.filter(s => s.featured).map((service, index) => (
              <Card key={index} className="border-0 shadow-card hover:shadow-card-hover transition-all bg-white overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-[#00C3FF] to-[#0088CC]" />
                <CardContent className="p-6 lg:p-8">
                  <div className="w-14 h-14 rounded-full bg-[#00C3FF]/10 flex items-center justify-center mb-6">
                    <service.icon className="w-7 h-7 text-[#00C3FF]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0B1B2D] mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.shortDesc}</p>
                  <ul className="space-y-2 mb-6">
                    {service.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-[#00C3FF] flex-shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <Link to={service.link}>
                    <Button variant="outline" className="w-full border-[#00C3FF] text-[#00C3FF] hover:bg-[#00C3FF] hover:text-white">
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* All Services Grid */}
      <section ref={sectionRef} className="py-16 lg:py-20 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-4">
              Complete Service List
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Every service you need to keep your pool in perfect condition, all season long.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card 
                key={index} 
                className="service-card opacity-0 border-0 shadow-card hover:shadow-card-hover transition-all bg-[#E8F6FC]"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[#00C3FF]/10 flex items-center justify-center flex-shrink-0">
                      <service.icon className="w-6 h-6 text-[#00C3FF]" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#0B1B2D] mb-2">{service.title}</h3>
                      <p className="text-sm text-gray-600 mb-3">{service.fullDesc}</p>
                      <Link 
                        to={service.link} 
                        className="inline-flex items-center text-sm text-[#00C3FF] font-medium hover:underline"
                      >
                        Learn more
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-20 bg-[#0B1B2D]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white font-['Montserrat'] mb-6">
              Not Sure What You Need?
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Every pool is different. Contact us for a free assessment and personalized 
              recommendation based on your pool's size, equipment, and condition.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-[#00C3FF] hover:bg-[#0088CC] text-white font-semibold px-10">
                  Get a Free Assessment
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <a href="tel:9055550142">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white text-white hover:bg-white/10 font-semibold px-10"
                >
                  Call (905) 555-0142
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
