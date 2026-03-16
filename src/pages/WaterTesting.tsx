import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Beaker,
  Droplets,
  Thermometer,
  Shield,
  CheckCircle,
  ArrowRight,
  AlertTriangle,
  Phone,
} from 'lucide-react';

const WaterTesting = () => {
  const parameters = [
    {
      name: 'pH Level',
      idealRange: '7.2 – 7.6',
      description: 'Measures how acidic or basic your water is. Proper pH prevents eye irritation and protects equipment.',
      tooLow: 'Corrosive water, eye irritation, equipment damage',
      tooHigh: 'Cloudy water, scale buildup, reduced sanitizer effectiveness',
    },
    {
      name: 'Free Chlorine',
      idealRange: '1.0 – 3.0 ppm',
      description: 'The sanitizer that kills bacteria and algae. Essential for safe swimming.',
      tooLow: 'Bacteria and algae growth, unsafe water',
      tooHigh: 'Skin and eye irritation, strong chemical smell',
    },
    {
      name: 'Total Alkalinity',
      idealRange: '80 – 120 ppm',
      description: 'Buffers pH changes, helping maintain stable water chemistry.',
      tooLow: 'pH swings, corrosion, staining',
      tooHigh: 'pH lock, cloudy water, scaling',
    },
    {
      name: 'Calcium Hardness',
      idealRange: '200 – 400 ppm',
      description: 'The amount of dissolved calcium. Prevents water from becoming corrosive.',
      tooLow: 'Corrosion of plaster, grout, and metal surfaces',
      tooHigh: 'Scale formation, cloudy water, heater damage',
    },
    {
      name: 'Cyanuric Acid',
      idealRange: '30 – 50 ppm',
      description: 'Stabilizer that protects chlorine from sunlight degradation.',
      tooLow: 'Chlorine burns off quickly in sunlight',
      tooHigh: 'Reduces chlorine effectiveness, may require partial drain',
    },
  ];

  const testingProcess = [
    {
      step: '1',
      title: 'Collect Sample',
      description: 'We collect a water sample from elbow-depth in your pool, away from returns.',
    },
    {
      step: '2',
      title: 'Professional Analysis',
      description: 'Using digital testing equipment, we measure all key parameters accurately.',
    },
    {
      step: '3',
      title: 'Explain Results',
      description: 'We explain your results in plain language—no confusing technical jargon.',
    },
    {
      step: '4',
      title: 'Recommend Treatments',
      description: 'If adjustments are needed, we recommend exactly what to add and why.',
    },
  ];

  return (
    <div className="w-full pt-20">
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 bg-[#0B1B2D]">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/images/water_ripples_closeup.jpg"
            alt="Water testing"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4 bg-[#00C3FF]/20 text-[#00C3FF] border-[#00C3FF]/30">
              Free Service
            </Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-['Montserrat'] mb-6">
              Free Water Testing
            </h1>
            <p className="text-lg text-gray-300 mb-8">
              Professional water analysis to keep your pool safe, comfortable, and crystal clear. 
              No obligation—just expert advice.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-[#00C3FF] hover:bg-[#0088CC] text-white font-semibold px-8">
                  Book a Free Test
                  <ArrowRight className="w-5 h-5 ml-2" />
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

      {/* Why Testing Matters */}
      <section className="py-16 lg:py-20 bg-sky">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-4">
                Why Water Testing Matters
              </h2>
              <p className="text-gray-600">
                Balanced water chemistry is the foundation of a healthy, enjoyable pool. 
                Here's what proper testing protects against:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: Shield,
                  title: 'Safe Swimming',
                  description: 'Proper sanitizer levels kill harmful bacteria and prevent waterborne illness.',
                },
                {
                  icon: Droplets,
                  title: 'Clear Water',
                  description: 'Balanced chemistry prevents cloudiness, algae, and unsightly water.',
                },
                {
                  icon: Thermometer,
                  title: 'Comfort',
                  description: 'The right pH and alkalinity prevent eye irritation and dry skin.',
                },
              ].map((item, index) => (
                <Card key={index} className="border-0 shadow-card bg-white">
                  <CardContent className="p-6 text-center">
                    <div className="w-14 h-14 rounded-full bg-[#00C3FF]/10 flex items-center justify-center mx-auto mb-4">
                      <item.icon className="w-7 h-7 text-[#00C3FF]" />
                    </div>
                    <h3 className="font-bold text-[#0B1B2D] mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Water Parameters */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-4">
                What We Test For
              </h2>
              <p className="text-gray-600">
                Our comprehensive water analysis covers all the key parameters that affect 
                your pool's health and your swimming experience.
              </p>
            </div>

            <div className="space-y-6">
              {parameters.map((param, index) => (
                <Card key={index} className="border-0 shadow-card bg-[#E8F6FC] overflow-hidden">
                  <CardContent className="p-0">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                      {/* Header */}
                      <div className="lg:col-span-3 p-6 bg-[#00C3FF]/10 flex flex-col justify-center">
                        <h3 className="text-lg font-bold text-[#0B1B2D] mb-1">{param.name}</h3>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-[#00C3FF] text-white">
                            Ideal: {param.idealRange}
                          </Badge>
                        </div>
                      </div>
                      
                      {/* Content */}
                      <div className="lg:col-span-9 p-6">
                        <p className="text-gray-600 mb-4">{param.description}</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="flex items-start gap-2">
                            <AlertTriangle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                            <div>
                              <span className="text-sm font-medium text-orange-700">Too Low:</span>
                              <p className="text-sm text-gray-600">{param.tooLow}</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <AlertTriangle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                            <div>
                              <span className="text-sm font-medium text-orange-700">Too High:</span>
                              <p className="text-sm text-gray-600">{param.tooHigh}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testing Process */}
      <section className="py-16 lg:py-20 bg-sky">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-4">
                How Our Testing Works
              </h2>
              <p className="text-gray-600">
                Simple, professional, and informative. Here's what to expect.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {testingProcess.map((item, index) => (
                <div key={index} className="relative">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-14 h-14 rounded-full bg-[#00C3FF] text-white flex items-center justify-center text-xl font-bold mb-4">
                      {item.step}
                    </div>
                    <h3 className="font-bold text-[#0B1B2D] mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                  {index < 3 && (
                    <div className="hidden lg:block absolute top-7 left-[60%] w-[80%] h-0.5 bg-[#00C3FF]/20" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DIY vs Professional */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-4">
                DIY Test Strips vs. Professional Testing
              </h2>
              <p className="text-gray-600">
                Test strips are convenient, but they have limitations. Here's how professional testing compares:
              </p>
            </div>

            <div className="overflow-hidden rounded-xl shadow-card">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#0B1B2D]">
                    <th className="px-6 py-4 text-left text-white font-semibold">Feature</th>
                    <th className="px-6 py-4 text-center text-white font-semibold">Test Strips</th>
                    <th className="px-6 py-4 text-center text-white font-semibold">Professional</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { feature: 'Accuracy', diy: '± 0.5–1.0 units', pro: '± 0.1–0.2 units' },
                    { feature: 'Parameters Tested', diy: '3–5 basic', pro: '7+ comprehensive' },
                    { feature: 'Interpretation', diy: 'Self-guided', pro: 'Expert analysis' },
                    { feature: 'Treatment Advice', diy: 'Generic', pro: 'Personalized' },
                    { feature: 'Cost', diy: '$15–30 for strips', pro: 'FREE with PoolClean!' },
                  ].map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-6 py-4 font-medium text-[#0B1B2D]">{row.feature}</td>
                      <td className="px-6 py-4 text-center text-gray-600">{row.diy}</td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center gap-1 text-green-600 font-medium">
                          <CheckCircle className="w-4 h-4" />
                          {row.pro}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* When to Test */}
      <section className="py-16 lg:py-20 bg-sky">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-4">
                When Should You Test Your Water?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-0 shadow-card bg-white">
                <CardContent className="p-6">
                  <h3 className="font-bold text-[#0B1B2D] mb-4 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    Regular Testing
                  </h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• Weekly during swim season</li>
                    <li>• After heavy rain or storms</li>
                    <li>• After high bather loads (parties)</li>
                    <li>• When adding fresh water</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-card bg-white">
                <CardContent className="p-6">
                  <h3 className="font-bold text-[#0B1B2D] mb-4 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-orange-500" />
                    Problem Signs
                  </h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• Cloudy or discolored water</li>
                    <li>• Strong chlorine smell</li>
                    <li>• Eye or skin irritation</li>
                    <li>• Visible algae growth</li>
                    <li>• Scale buildup on surfaces</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20 bg-[#0B1B2D]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00C3FF]/20 border border-[#00C3FF]/30 mb-6">
              <Beaker className="w-4 h-4 text-[#00C3FF]" />
              <span className="text-sm font-medium text-white">No Obligation</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white font-['Montserrat'] mb-6">
              Get Your Free Water Test Today
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Bring a sample to us or schedule a visit. We'll analyze your water, 
              explain the results, and recommend any needed treatments—completely free.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-[#00C3FF] hover:bg-[#0088CC] text-white font-semibold px-10">
                  Book a Free Test
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <a href="tel:9055550142">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white text-white hover:bg-white/10 font-semibold px-10"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  (905) 555-0142
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WaterTesting;
