import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Sun,
  Snowflake,
  Check,
  ArrowRight,
  Calendar,
  AlertTriangle,
  Shield,
  Clock,
  Droplets,
} from 'lucide-react';

const OpeningClosing = () => {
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
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const openingSteps = [
    {
      title: 'Remove & Store Cover',
      description: 'Carefully remove winter cover, clean and dry it, then store properly to prevent damage.',
    },
    {
      title: 'Reconnect Equipment',
      description: 'Reconnect pump, filter, heater, and all plumbing lines removed for winter.',
    },
    {
      title: 'Start-Up Chemical Treatment',
      description: 'Shock the pool and add initial chemicals to establish proper sanitizer levels.',
    },
    {
      title: 'Equipment Inspection',
      description: 'Thoroughly inspect pump, filter, heater, and automation systems for winter damage.',
    },
    {
      title: 'Full Water Balance',
      description: 'Test and adjust pH, alkalinity, calcium hardness, and stabilizer to safe levels.',
    },
    {
      title: 'Final Systems Check',
      description: 'Run all equipment, check for leaks, and ensure everything operates properly.',
    },
  ];

  const closingSteps = [
    {
      title: 'Final Chemical Treatment',
      description: 'Shock the pool and add winterizing chemicals to prevent algae growth.',
    },
    {
      title: 'Lower Water Level',
      description: 'Drain water to proper winter level to prevent freeze damage to skimmers.',
    },
    {
      title: 'Blow Out Lines',
      description: 'Use compressed air to remove all water from plumbing lines and prevent freezing.',
    },
    {
      title: 'Plug Returns',
      description: 'Install winterizing plugs in all returns and skimmers to keep water out.',
    },
    {
      title: 'Equipment Winterization',
      description: 'Drain pump, filter, heater, and remove/store sensitive components.',
    },
    {
      title: 'Cover Installation',
      description: 'Install winter cover securely to keep debris out and protect the pool.',
    },
  ];

  const openingIncludes = [
    'Remove and clean winter cover',
    'Store cover properly',
    'Reconnect all equipment',
    'Inspect pump and motor',
    'Inspect filter system',
    'Check heater operation',
    'Start-up chemical shock',
    'Full water balance',
    'Systems operation test',
    'Written condition report',
  ];

  const closingIncludes = [
    'Final water testing',
    'Winter chemical treatment',
    'Lower water to winter level',
    'Blow out all lines',
    'Plug returns and skimmers',
    'Drain pump and filter',
    'Winterize heater',
    'Remove/store fittings',
    'Install winter cover',
    'Written condition report',
  ];

  return (
    <div className="w-full pt-20">
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 bg-[#0B1B2D]">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/images/pool_closing.jpg"
            alt="Pool closing"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4 bg-[#00C3FF]/20 text-[#00C3FF] border-[#00C3FF]/30">
              Seasonal Services
            </Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-['Montserrat'] mb-6">
              Opening & Closing Services
            </h1>
            <p className="text-lg text-gray-300 mb-8">
              Proper seasonal care protects your investment and ensures a trouble-free 
              pool season. Trust Ontario's freeze-thaw experts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-[#00C3FF] hover:bg-[#0088CC] text-white font-semibold px-8">
                  Book Opening
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white text-white hover:bg-white/10 font-semibold px-8"
                >
                  Book Closing
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Urgency Banner */}
      <section className="py-4 bg-[#00C3FF]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-center">
            <AlertTriangle className="w-5 h-5 text-[#0B1B2D]" />
            <span className="font-semibold text-[#0B1B2D]">
              Book your pool opening early — spots fill up fast each spring!
            </span>
          </div>
        </div>
      </section>

      {/* Opening Service */}
      <section ref={sectionRef} className="py-16 lg:py-20 bg-sky">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <div className="animate-on-scroll opacity-0">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 rounded-full bg-[#00C3FF]/10 flex items-center justify-center">
                  <Sun className="w-7 h-7 text-[#00C3FF]" />
                </div>
                <div>
                  <Badge className="mb-1 bg-green-500 text-white">Spring Service</Badge>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2D] font-['Montserrat']">
                    Pool Opening
                  </h2>
                </div>
              </div>

              <p className="text-gray-600 mb-6 text-lg">
                We'll open your pool the right way. Our comprehensive opening service 
                ensures your first swim is safe, clean, and worry-free.
              </p>

              <div className="mb-8">
                <h3 className="font-bold text-[#0B1B2D] mb-4">What's Included:</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {openingIncludes.map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <Button className="bg-[#00C3FF] hover:bg-[#0088CC] text-white font-semibold px-8">
                    Book Opening
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>

              <div className="mt-6 flex items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Best time: May–June
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  Service time: 2–3 hours
                </span>
              </div>
            </div>

            {/* Image */}
            <div className="animate-on-scroll opacity-0 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-card">
                <img
                  src="/images/opening_water_closeup.jpg"
                  alt="Clear pool water"
                  className="w-full h-[400px] lg:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B2D]/60 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <Card className="bg-white/95 backdrop-blur-sm border-0">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#00C3FF] flex items-center justify-center">
                          <Droplets className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-bold text-[#0B1B2D]">Starting from $299</p>
                          <p className="text-sm text-gray-500">Price varies by pool size</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Opening Process Steps */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-4">
              Our Opening Process
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Every step is designed to get your pool from winterized to swim-ready safely and efficiently.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {openingSteps.map((step, index) => (
              <Card key={index} className="border-0 shadow-card bg-[#E8F6FC]">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-[#00C3FF] text-white flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                    <h3 className="font-bold text-[#0B1B2D]">{step.title}</h3>
                  </div>
                  <p className="text-sm text-gray-600">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Service */}
      <section className="py-16 lg:py-20 bg-[#0B1B2D]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image */}
            <div className="order-2 lg:order-1 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-card">
                <img
                  src="/images/pool_closing.jpg"
                  alt="Pool winterization"
                  className="w-full h-[400px] lg:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B2D]/60 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <Card className="bg-white/95 backdrop-blur-sm border-0">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#00C3FF] flex items-center justify-center">
                          <Shield className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-bold text-[#0B1B2D]">Starting from $349</p>
                          <p className="text-sm text-gray-500">Protects against freeze damage</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 rounded-full bg-[#00C3FF]/20 flex items-center justify-center">
                  <Snowflake className="w-7 h-7 text-[#00C3FF]" />
                </div>
                <div>
                  <Badge className="mb-1 bg-blue-500 text-white">Fall Service</Badge>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white font-['Montserrat']">
                    Pool Closing & Winterization
                  </h2>
                </div>
              </div>

              <p className="text-gray-300 mb-6 text-lg">
                Proper winterization is critical in Ontario. Our closing service protects 
                your pool from freeze-thaw cycles and prevents costly spring repairs.
              </p>

              <div className="mb-8">
                <h3 className="font-bold text-white mb-4">What's Included:</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {closingIncludes.map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-[#00C3FF] flex-shrink-0" />
                      <span className="text-sm text-gray-300">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <Button className="bg-[#00C3FF] hover:bg-[#0088CC] text-white font-semibold px-8">
                    Book Closing
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>

              <div className="mt-6 flex items-center gap-4 text-sm text-gray-400">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Best time: September–October
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  Service time: 2–4 hours
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Process Steps */}
      <section className="py-16 lg:py-20 bg-sky">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-4">
              Our Closing Process
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Every step protects your pool from Ontario's harsh winters and ensures an easy opening next spring.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {closingSteps.map((step, index) => (
              <Card key={index} className="border-0 shadow-card bg-white">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-[#0B1B2D] text-white flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                    <h3 className="font-bold text-[#0B1B2D]">{step.title}</h3>
                  </div>
                  <p className="text-sm text-gray-600">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Proper Winterization Matters */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-4">
                Why Proper Winterization Matters
              </h2>
              <p className="text-gray-600">
                Ontario winters are harsh. Here's what can go wrong without professional closing.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Freeze Damage',
                  description: 'Water left in pipes and equipment expands when frozen, causing cracks and expensive repairs.',
                  cost: '$500–$2,000+',
                },
                {
                  title: 'Algae Growth',
                  description: 'Improper chemical balance over winter leads to green, swampy water in spring.',
                  cost: '$200–$500+',
                },
                {
                  title: 'Cover Damage',
                  description: 'Poorly secured covers tear or sink, allowing debris and contaminants into the pool.',
                  cost: '$300–$800+',
                },
              ].map((item, index) => (
                <Card key={index} className="border-0 shadow-card bg-red-50">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-red-700 mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">{item.description}</p>
                    <div className="flex items-center gap-2 text-red-600">
                      <span className="text-sm font-medium">Potential cost:</span>
                      <span className="font-bold">{item.cost}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-lg text-gray-700 mb-6">
                Professional closing costs a fraction of potential repairs. 
                Protect your investment with expert winterization.
              </p>
              <Link to="/contact">
                <Button size="lg" className="bg-[#00C3FF] hover:bg-[#0088CC] text-white font-semibold px-10">
                  Book Your Closing Today
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bundle Offer */}
      <section className="py-16 lg:py-20 bg-[#00C3FF]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-6">
              Bundle & Save
            </h2>
            <p className="text-lg text-[#0B1B2D]/80 mb-8">
              Book your opening and closing together and save 15%. Plus, get priority 
              scheduling for both services—guaranteeing your preferred dates.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-[#0B1B2D] hover:bg-[#1a2d42] text-white font-semibold px-10">
                  Book Bundle & Save 15%
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OpeningClosing;
