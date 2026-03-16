import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Award,
  Shield,
  Users,
  MapPin,
  Clock,
  Heart,
  CheckCircle,
  ArrowRight,
  Star,
} from 'lucide-react';

const About = () => {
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

  const stats = [
    { value: '9+', label: 'Years in Business' },
    { value: '1,200+', label: 'Pools Serviced' },
    { value: '3', label: 'Certified Technicians' },
    { value: '100%', label: 'Local & Family Owned' },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Customer First',
      description: 'Every decision we make starts with what is best for our customers and their pools.',
    },
    {
      icon: Shield,
      title: 'Integrity Always',
      description: 'We recommend only what your pool truly needs—no upselling, no unnecessary treatments.',
    },
    {
      icon: Clock,
      title: 'Reliability Matters',
      description: 'We show up when we say we will. Consistency builds trust, and trust builds relationships.',
    },
    {
      icon: Award,
      title: 'Expertise Counts',
      description: 'Continuous training and certification ensure we deliver the best possible service.',
    },
  ];

  const differentiators = [
    'Same technician every visit—builds familiarity with your pool',
    'Plain-language explanations—no technical jargon',
    'Digital service reports—know exactly what was done',
    'Flexible scheduling—we work around your life',
    'Emergency service available—for urgent issues',
    'Local knowledge—we understand Ontario pool challenges',
  ];

  return (
    <div className="w-full pt-20">
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 bg-[#0B1B2D]">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/images/technician_service.jpg"
            alt="Pool technician"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4 bg-[#00C3FF]/20 text-[#00C3FF] border-[#00C3FF]/30">
              About Us
            </Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-['Montserrat'] mb-6">
              Hamilton's Pool Care Experts
            </h1>
            <p className="text-lg text-gray-300 mb-8">
              Locally owned, family operated, and committed to keeping Hamilton's pools 
              sparkling clean since 2015.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 bg-[#00C3FF]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-[#0B1B2D]/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section ref={sectionRef} className="py-16 lg:py-20 bg-sky">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <div className="animate-on-scroll opacity-0">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-6">
                Our Story
              </h2>
              
              <div className="space-y-4 text-gray-600">
                <p>
                  PoolClean! started with a simple observation: too many pool owners in Hamilton 
                  were frustrated with unreliable service, unclear pricing, and technicians who 
                  treated their pools like just another job.
                </p>
                <p>
                  In 2015, we set out to change that. Founded by a certified pool technician 
                  with a passion for customer service, PoolClean! was built on the principles 
                  of reliability, transparency, and genuine care for every pool we touch.
                </p>
                <p>
                  Today, we're proud to serve over 1,200 pools across Hamilton and the surrounding 
                  areas. Our team has grown, but our commitment to personalized service remains 
                  the same. When you choose PoolClean!, you're not just getting a service—you're 
                  getting a partner in pool care.
                </p>
              </div>

              <div className="mt-8 flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#00C3FF]" />
                  <span className="text-sm text-gray-600">Hamilton, Ontario</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#00C3FF]" />
                  <span className="text-sm text-gray-600">Family Owned</span>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="animate-on-scroll opacity-0">
              <div className="relative rounded-2xl overflow-hidden shadow-card">
                <img
                  src="/images/hero_backyard_pool.jpg"
                  alt="Beautiful pool"
                  className="w-full h-[400px] lg:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B2D]/40 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-4">
              Our Values
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              These principles guide every interaction, every service visit, and every decision we make.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="border-0 shadow-card bg-[#E8F6FC] hover:shadow-card-hover transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 rounded-full bg-[#00C3FF]/10 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-7 h-7 text-[#00C3FF]" />
                  </div>
                  <h3 className="font-bold text-[#0B1B2D] mb-2">{value.title}</h3>
                  <p className="text-sm text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 lg:py-20 bg-sky">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-4">
                Certified & Qualified
              </h2>
              <p className="text-gray-600">
                Our technicians hold industry certifications and undergo continuous training 
                to stay current with the latest pool care techniques and technologies.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: 'Certified Pool Operator (CPO)',
                  description: 'Industry-standard certification for pool and spa operation and maintenance.',
                },
                {
                  title: 'Water Chemistry Specialist',
                  description: 'Advanced training in water balance, chemical treatment, and problem resolution.',
                },
                {
                  title: 'Equipment Repair Certified',
                  description: 'Factory-authorized training on major pool equipment brands.',
                },
                {
                  title: 'Fully Insured',
                  description: 'Comprehensive liability coverage for your peace of mind.',
                },
              ].map((cert, index) => (
                <div key={index} className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-card">
                  <div className="w-10 h-10 rounded-full bg-[#00C3FF]/10 flex items-center justify-center flex-shrink-0">
                    <Award className="w-5 h-5 text-[#00C3FF]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0B1B2D] mb-1">{cert.title}</h3>
                    <p className="text-sm text-gray-600">{cert.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-16 lg:py-20 bg-[#0B1B2D]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white font-['Montserrat'] mb-6">
                What Makes Us Different
              </h2>
              
              <p className="text-gray-300 mb-8">
                We're not a big national chain. We're your neighbors. Here's what sets PoolClean! apart 
                from the larger, impersonal pool companies:
              </p>

              <div className="space-y-4">
                {differentiators.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#00C3FF] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonial */}
            <div>
              <Card className="border-0 bg-white/5 backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-lg text-white mb-6 italic">
                    "After years of dealing with big pool companies that sent different people 
                    every time, finding PoolClean was a breath of fresh air. Mike knows our pool, 
                    knows our family, and genuinely cares about keeping everything perfect."
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-[#00C3FF]/20 flex items-center justify-center">
                      <span className="font-bold text-[#00C3FF]">JD</span>
                    </div>
                    <div>
                      <p className="font-semibold text-white">Jennifer D.</p>
                      <p className="text-sm text-gray-400">Hamilton Mountain</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Ontario Climate Expertise */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-4">
                Ontario Climate Experts
              </h2>
              <p className="text-gray-600">
                Pool ownership in Ontario comes with unique challenges. We know them all.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Short Summers',
                  description: 'We maximize your swim season with efficient openings and proactive maintenance.',
                },
                {
                  title: 'Unpredictable Springs',
                  description: 'Late frosts and early heat waves—we adjust schedules and treatments accordingly.',
                },
                {
                  title: 'Harsh Winters',
                  description: 'Proper winterization is critical. We protect your pool from freeze-thaw damage.',
                },
              ].map((item, index) => (
                <Card key={index} className="border-0 shadow-card bg-[#E8F6FC]">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-[#0B1B2D] mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20 bg-[#00C3FF]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-6">
              Experience the PoolClean! Difference
            </h2>
            <p className="text-lg text-[#0B1B2D]/80 mb-8">
              Join hundreds of Hamilton homeowners who trust us with their pools. 
              Get your free quote today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-[#0B1B2D] hover:bg-[#1a2d42] text-white font-semibold px-10">
                  Get a Free Quote
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/services">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-[#0B1B2D] text-[#0B1B2D] hover:bg-[#0B1B2D] hover:text-white font-semibold px-10"
                >
                  Explore Our Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
