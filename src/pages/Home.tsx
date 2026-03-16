import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Shield, 
  Award, 
  Calendar, 
  Clock, 
  MapPin,
  Star,
  CheckCircle,
  ArrowRight,
  Droplets,
  Phone
} from 'lucide-react';

const Home = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Hero entrance animation
    const heroElements = heroRef.current?.querySelectorAll('.hero-animate');
    heroElements?.forEach((el, i) => {
      const element = el as HTMLElement;
      element.style.opacity = '0';
      element.style.transform = 'translateY(24px)';
      setTimeout(() => {
        element.style.transition = 'all 0.6s ease-out';
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
      }, 100 + i * 100);
    });
  }, []);

  const trustItems = [
    {
      icon: Award,
      title: 'Certified Technicians',
      description: 'Trained & qualified pool professionals',
    },
    {
      icon: Shield,
      title: 'Fully Insured',
      description: 'Complete liability coverage',
    },
    {
      icon: Calendar,
      title: 'Opening & Closing',
      description: 'Complete seasonal service',
    },
    {
      icon: Clock,
      title: 'Weekly Maintenance',
      description: 'Reliable scheduled care',
    },
    {
      icon: MapPin,
      title: 'Hamilton & Area',
      description: 'Local Ontario service',
    },
  ];

  const testimonials = [
    {
      name: 'Alicia M.',
      location: 'Hamilton',
      rating: 5,
      text: 'They show up. Every week. Our pool has never looked better. I used to stress about maintenance, but now I just enjoy it.',
    },
    {
      name: 'Marcus T.',
      location: 'Stoney Creek',
      rating: 5,
      text: 'Opening day used to stress me out. Now I just swim. PoolClean handles everything professionally and on time.',
    },
    {
      name: 'Priya K.',
      location: 'Ancaster',
      rating: 5,
      text: 'Honest about what needs fixing—and what doesn\'t. No upselling, just great service. Highly recommend!',
    },
  ];

  const services = [
    {
      title: 'Pool Opening',
      description: 'Complete spring opening service to get your pool ready for the season.',
      link: '/opening-closing',
    },
    {
      title: 'Weekly Maintenance',
      description: 'Regular cleaning, chemical balancing, and equipment checks.',
      link: '/maintenance-plans',
    },
    {
      title: 'Water Testing',
      description: 'Free professional water analysis and chemical adjustment.',
      link: '/water-testing',
    },
    {
      title: 'Pool Closing',
      description: 'Proper winterization to protect your pool through Ontario winters.',
      link: '/opening-closing',
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero_backyard_pool.jpg"
            alt="Beautiful backyard pool"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1B2D]/90 via-[#0B1B2D]/70 to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12 pt-20">
          <div className="max-w-3xl">
            <div className="hero-animate inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00C3FF]/20 border border-[#00C3FF]/30 mb-6">
              <Droplets className="w-4 h-4 text-[#00C3FF]" />
              <span className="text-sm font-medium text-white">Serving Hamilton Since 2015</span>
            </div>
            
            <h1 className="hero-animate text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white font-['Montserrat'] leading-tight mb-6">
              Hamilton's Pool
              <span className="block text-[#00C3FF]">Professionals</span>
            </h1>
            
            <p className="hero-animate text-lg sm:text-xl text-gray-200 mb-8 max-w-xl">
              Sparkling clean pools all season long. Expert opening, closing, and weekly 
              maintenance services you can count on.
            </p>
            
            <div className="hero-animate flex flex-col sm:flex-row gap-4 mb-8">
              <Link to="/contact">
                <Button size="lg" className="bg-[#00C3FF] hover:bg-[#0088CC] text-white font-semibold px-8 py-6 text-lg">
                  Get a Free Quote
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/services">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white text-white hover:bg-white/10 font-semibold px-8 py-6 text-lg"
                >
                  Our Services
                </Button>
              </Link>
            </div>
            
            <div className="hero-animate flex items-center gap-6 text-sm text-gray-300">
              <span className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#00C3FF]" />
                Licensed
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#00C3FF]" />
                Insured
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#00C3FF]" />
                Locally Owned
              </span>
            </div>
          </div>
        </div>

        {/* Seasonal Urgency Banner */}
        <div className="absolute bottom-0 left-0 right-0 z-10 bg-[#00C3FF] py-3">
          <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center">
              <span className="font-semibold text-[#0B1B2D]">
                🌊 Book your pool opening early — spots fill up fast each spring!
              </span>
              <Link to="/contact" className="text-[#0B1B2D] underline font-medium hover:no-underline">
                Reserve your date →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-16 lg:py-20 bg-sky">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-4">
              Why Hamilton Homeowners Choose Us
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Reliable, professional pool care that lets you focus on enjoying your pool, not maintaining it.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8">
            {trustItems.map((item, index) => (
              <div 
                key={index} 
                className="flex flex-col items-center text-center p-6 rounded-xl bg-white shadow-card hover:shadow-card-hover transition-shadow"
              >
                <div className="w-14 h-14 rounded-full bg-[#00C3FF]/10 flex items-center justify-center mb-4">
                  <item.icon className="w-7 h-7 text-[#00C3FF]" />
                </div>
                <h3 className="font-bold text-[#0B1B2D] mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-4">
                Our Services
              </h2>
              <p className="text-gray-600 max-w-xl">
                From seasonal openings to weekly maintenance, we handle every aspect of pool care 
                so you don't have to.
              </p>
            </div>
            <Link to="/services" className="mt-4 lg:mt-0 inline-flex items-center text-[#00C3FF] font-semibold hover:underline">
              View All Services
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Link key={index} to={service.link}>
                <Card className="h-full hover:shadow-card-hover transition-shadow border-0 shadow-card bg-[#E8F6FC]">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-[#0B1B2D] mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <span className="inline-flex items-center text-[#00C3FF] font-medium text-sm">
                      Learn more
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Free Water Testing CTA */}
      <section className="py-16 lg:py-20 bg-[#0B1B2D] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="/images/water_ripples_closeup.jpg"
            alt="Water background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00C3FF]/20 border border-[#00C3FF]/30 mb-6">
              <Droplets className="w-4 h-4 text-[#00C3FF]" />
              <span className="text-sm font-medium text-white">Limited Time Offer</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-['Montserrat'] mb-6">
              Free Water Testing
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Bring a water sample to us or schedule a visit. We'll analyze your pool's chemistry 
              and recommend the right treatments—completely free, no obligation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-[#00C3FF] hover:bg-[#0088CC] text-white font-semibold px-8">
                  Book a Free Test
                </Button>
              </Link>
              <a href="tel:9055550142">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white text-white hover:bg-white/10 font-semibold px-8"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  (905) 555-0142
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 lg:py-20 bg-sky">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-4">
              What Neighbors Say
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Don't just take our word for it—hear from pool owners across Hamilton and the surrounding areas.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-card bg-white">
                <CardContent className="p-6 lg:p-8">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#00C3FF]/10 flex items-center justify-center">
                      <span className="font-bold text-[#00C3FF]">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-[#0B1B2D]">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">{testimonial.location}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-6">
              Ready for a Stress-Free Pool Season?
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Get your free quote today. We'll assess your pool and recommend the perfect 
              maintenance plan for your needs and budget.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-[#00C3FF] hover:bg-[#0088CC] text-white font-semibold px-10 py-6 text-lg">
                  Get a Free Quote
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/maintenance-plans">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-[#0B1B2D] text-[#0B1B2D] hover:bg-[#0B1B2D] hover:text-white font-semibold px-10 py-6 text-lg"
                >
                  View Plans
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
