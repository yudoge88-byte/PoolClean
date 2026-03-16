import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Check,
  X,
  ArrowRight,
  Droplets,
  Calendar,
  Star,
  Shield,
  Info,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

const MaintenancePlans = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'seasonal'>('monthly');

  const plans = [
    {
      name: 'Basic',
      icon: Droplets,
      description: 'Essential care for smaller pools and budget-conscious owners.',
      monthlyPrice: 79,
      seasonalPrice: 899,
      visitFrequency: 'Biweekly',
      features: [
        { text: 'Biweekly service visits', included: true },
        { text: 'Water testing & analysis', included: true },
        { text: 'Chemical balancing', included: true },
        { text: 'Surface skimming', included: true },
        { text: 'Email service reports', included: true },
        { text: 'Wall brushing', included: false },
        { text: 'Vacuuming', included: false },
        { text: 'Filter cleaning', included: false },
        { text: 'Equipment inspection', included: false },
        { text: 'Priority scheduling', included: false },
        { text: 'Seasonal opening', included: false },
        { text: 'Seasonal closing', included: false },
      ],
      cta: 'Choose Basic',
      popular: false,
    },
    {
      name: 'Standard',
      icon: Calendar,
      description: 'Our most popular plan—complete weekly care for crystal-clear water.',
      monthlyPrice: 109,
      seasonalPrice: 1249,
      visitFrequency: 'Weekly',
      features: [
        { text: 'Weekly service visits', included: true },
        { text: 'Water testing & analysis', included: true },
        { text: 'Chemical balancing', included: true },
        { text: 'Surface skimming', included: true },
        { text: 'Email service reports', included: true },
        { text: 'Wall brushing', included: true },
        { text: 'Vacuuming', included: true },
        { text: 'Filter cleaning', included: true },
        { text: 'Equipment inspection', included: false },
        { text: 'Priority scheduling', included: false },
        { text: 'Seasonal opening', included: false },
        { text: 'Seasonal closing', included: false },
      ],
      cta: 'Choose Standard',
      popular: true,
    },
    {
      name: 'Premium',
      icon: Star,
      description: 'Worry-free pool ownership with everything included.',
      monthlyPrice: 149,
      seasonalPrice: 1699,
      visitFrequency: 'Weekly + Seasonal',
      features: [
        { text: 'Weekly service visits', included: true },
        { text: 'Water testing & analysis', included: true },
        { text: 'Chemical balancing', included: true },
        { text: 'Surface skimming', included: true },
        { text: 'Email & text reports', included: true },
        { text: 'Wall brushing', included: true },
        { text: 'Vacuuming', included: true },
        { text: 'Filter cleaning', included: true },
        { text: 'Equipment inspection', included: true },
        { text: 'Priority scheduling', included: true },
        { text: 'Seasonal opening included', included: true },
        { text: 'Seasonal closing included', included: true },
      ],
      cta: 'Choose Premium',
      popular: false,
    },
  ];

  return (
    <div className="w-full pt-20">
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 bg-[#0B1B2D]">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/images/maintenance_person_pool.jpg"
            alt="Pool maintenance"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4 bg-[#00C3FF]/20 text-[#00C3FF] border-[#00C3FF]/30">
              Maintenance Plans
            </Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-['Montserrat'] mb-6">
              Pick a Plan That Fits
            </h1>
            <p className="text-lg text-gray-300 mb-8">
              Weekly visits that keep your pool ready to swim—without the guesswork. 
              All plans include professional chemicals and detailed service reports.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Toggle */}
      <section className="py-12 bg-sky">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="flex justify-center mb-12">
            <div className="inline-flex items-center gap-4 p-1.5 rounded-full bg-white shadow-card">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                  billingCycle === 'monthly'
                    ? 'bg-[#00C3FF] text-white'
                    : 'text-gray-600 hover:text-[#0B1B2D]'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('seasonal')}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                  billingCycle === 'seasonal'
                    ? 'bg-[#00C3FF] text-white'
                    : 'text-gray-600 hover:text-[#0B1B2D]'
                }`}
              >
                Full Season
                <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full">
                  Save 10%
                </span>
              </button>
            </div>
          </div>

          {/* Plans Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`relative border-0 shadow-card hover:shadow-card-hover transition-all overflow-hidden ${
                  plan.popular ? 'lg:scale-105 lg:-my-4 z-10' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#00C3FF] to-[#0088CC]" />
                )}
                {plan.popular && (
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-[#00C3FF] text-white">Most Popular</Badge>
                  </div>
                )}
                <CardContent className="p-6 lg:p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      plan.popular ? 'bg-[#00C3FF]' : 'bg-[#00C3FF]/10'
                    }`}>
                      <plan.icon className={`w-6 h-6 ${plan.popular ? 'text-white' : 'text-[#00C3FF]'}`} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#0B1B2D]">{plan.name}</h3>
                      <p className="text-sm text-gray-500">{plan.visitFrequency}</p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-[#0B1B2D]">
                        ${billingCycle === 'monthly' ? plan.monthlyPrice : plan.seasonalPrice}
                      </span>
                      <span className="text-gray-500">
                        /{billingCycle === 'monthly' ? 'visit' : 'season'}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mt-2">{plan.description}</p>
                  </div>

                  <div className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-3">
                        {feature.included ? (
                          <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                        ) : (
                          <X className="w-5 h-5 text-gray-300 flex-shrink-0" />
                        )}
                        <span className={feature.included ? 'text-gray-700' : 'text-gray-400'}>
                          {feature.text}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Link to="/contact">
                    <Button
                      className={`w-full ${
                        plan.popular
                          ? 'bg-[#00C3FF] hover:bg-[#0088CC] text-white'
                          : 'bg-gray-100 hover:bg-gray-200 text-[#0B1B2D]'
                      }`}
                    >
                      {plan.cta}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Pricing Note */}
          <div className="max-w-2xl mx-auto mt-12 text-center">
            <div className="flex items-start gap-3 p-4 rounded-lg bg-[#00C3FF]/10">
              <Info className="w-5 h-5 text-[#00C3FF] flex-shrink-0 mt-0.5" />
              <p className="text-sm text-gray-600 text-left">
                <strong>Pricing depends on pool size and equipment.</strong> Final quote provided 
                after a free on-site assessment. Seasonal pricing covers approximately 18-20 weeks 
                (May through September). All plans include professional-grade chemicals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-4">
                What's Included in Every Visit
              </h2>
              <p className="text-gray-600">
                No matter which plan you choose, you get professional service and crystal-clear results.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: Droplets,
                  title: 'Professional Chemicals',
                  description: 'All chemicals included—no hidden costs for balancing treatments.',
                },
                {
                  icon: Shield,
                  title: 'Licensed & Insured',
                  description: 'Certified technicians with full liability coverage.',
                },
                {
                  icon: Calendar,
                  title: 'Consistent Scheduling',
                  description: 'Same day, same time—so you always know when to expect us.',
                },
              ].map((item, index) => (
                <div key={index} className="flex flex-col items-center text-center p-6">
                  <div className="w-14 h-14 rounded-full bg-[#00C3FF]/10 flex items-center justify-center mb-4">
                    <item.icon className="w-7 h-7 text-[#00C3FF]" />
                  </div>
                  <h3 className="font-bold text-[#0B1B2D] mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 lg:py-20 bg-sky">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-4">
                How It Works
              </h2>
              <p className="text-gray-600">
                Getting started is easy. Here's what to expect.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                {
                  step: '1',
                  title: 'Free Assessment',
                  description: 'We visit your pool and evaluate its size, equipment, and condition.',
                },
                {
                  step: '2',
                  title: 'Choose a Plan',
                  description: 'Pick the maintenance plan that fits your needs and budget.',
                },
                {
                  step: '3',
                  title: 'Set a Schedule',
                  description: 'We agree on a consistent day and time for your service visits.',
                },
                {
                  step: '4',
                  title: 'Enjoy Your Pool',
                  description: 'We handle everything. You just swim and relax.',
                },
              ].map((item, index) => (
                <div key={index} className="relative">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-12 h-12 rounded-full bg-[#00C3FF] text-white flex items-center justify-center text-xl font-bold mb-4">
                      {item.step}
                    </div>
                    <h3 className="font-bold text-[#0B1B2D] mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                  {index < 3 && (
                    <div className="hidden md:block absolute top-6 left-[60%] w-[80%] h-0.5 bg-[#00C3FF]/20" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20 bg-[#0B1B2D]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-['Montserrat'] mb-6">
              Ready to Stop Worrying About Your Pool?
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Schedule your free assessment today. We'll recommend the perfect plan 
              for your pool and get you started right away.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-[#00C3FF] hover:bg-[#0088CC] text-white font-semibold px-10">
                  Schedule Free Assessment
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Dialog>
                <DialogTrigger asChild>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border-white text-white hover:bg-white/10 font-semibold px-10"
                  >
                    <Info className="w-5 h-5 mr-2" />
                    Have Questions?
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-lg">
                  <DialogHeader>
                    <DialogTitle>Questions About Our Plans?</DialogTitle>
                    <DialogDescription>
                      We're happy to help you choose the right plan for your pool.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 pt-4">
                    <p className="text-sm text-gray-600">
                      Call or text us at <a href="tel:9055550142" className="text-[#00C3FF] font-medium">(905) 555-0142</a> 
                      or send us an email at <a href="mailto:hello@poolclean.ca" className="text-[#00C3FF] font-medium">hello@poolclean.ca</a>.
                    </p>
                    <p className="text-sm text-gray-600">
                      Our team is available Monday through Friday, 8am–6pm, and Saturday 9am–2pm. 
                      We typically respond to inquiries within a few hours during business hours.
                    </p>
                    <Link to="/contact">
                      <Button className="w-full bg-[#00C3FF] hover:bg-[#0088CC] text-white">
                        Send Us a Message
                      </Button>
                    </Link>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MaintenancePlans;
