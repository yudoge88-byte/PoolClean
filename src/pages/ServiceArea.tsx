import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, ArrowRight, Check, Phone, Clock } from 'lucide-react';

const ServiceArea = () => {
  const primaryAreas = [
    'Hamilton',
    'Stoney Creek',
    'Ancaster',
    'Dundas',
    'Binbrook',
    'Waterdown',
  ];

  const secondaryAreas = [
    'Flamborough',
    'Glanbrook',
    'Caledonia',
    'Mount Hope',
    'Winona',
    'Grimsby',
    'Beamsville',
    'Smithville',
    'Caistor Centre',
    'Cayuga',
    'Hagersville',
    'Jarvis',
  ];

  const hamiltonNeighborhoods = [
    'Ancaster Heights',
    'Ancaster Meadows',
    'Ancaster Village',
    'Berrisfield',
    'Binbrook',
    'Bruleville',
    'Chedoke Park',
    'Cootes Paradise',
    'Corktown',
    'Crown Point',
    'Dundas Valley',
    'Dundas',
    'East Hamilton',
    'Fessenden',
    'Glanbrook',
    'Greenford',
    'Hamilton Mountain',
    'Jerome',
    'Kirkendall',
    'Lawfield',
    'Limeridge',
    'Mount Hope',
    'Mountview',
    'Normanhurst',
    'Raleigh',
    'Riverdale',
    'Rosedale',
    'Rural Hamilton',
    'Ryckmans Corners',
    'Sherwood',
    'Southam',
    'St. Clair',
    'Stoney Creek Mountain',
    'Stoney Creek',
    'Strathcona',
    'Trenholme',
    'Waterdown',
    'Westcliffe',
    'Westdale',
    'Winona',
  ];

  return (
    <div className="w-full pt-20">
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 bg-[#0B1B2D]">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/images/hero_backyard_pool.jpg"
            alt="Service area"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4 bg-[#00C3FF]/20 text-[#00C3FF] border-[#00C3FF]/30">
              Service Area
            </Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-['Montserrat'] mb-6">
              Hamilton & Surrounding Areas
            </h1>
            <p className="text-lg text-gray-300 mb-8">
              We're based in Hamilton and proudly serve pools across the region. 
              If you're not sure if we cover your area, just ask!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-[#00C3FF] hover:bg-[#0088CC] text-white font-semibold px-8">
                  Check Your Area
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

      {/* Primary Service Areas */}
      <section className="py-16 lg:py-20 bg-sky">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-4">
                Primary Service Areas
              </h2>
              <p className="text-gray-600">
                These communities are at the heart of our service area. We visit them daily.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {primaryAreas.map((area, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center gap-2 p-4 bg-white rounded-xl shadow-card"
                >
                  <MapPin className="w-4 h-4 text-[#00C3FF]" />
                  <span className="font-medium text-[#0B1B2D]">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Extended Service Area */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-4">
                Extended Service Area
              </h2>
              <p className="text-gray-600">
                We also serve these surrounding communities on scheduled routes.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {secondaryAreas.map((area, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 p-3 bg-[#E8F6FC] rounded-lg"
                >
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-[#0B1B2D]">{area}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-amber-50 rounded-lg border border-amber-200">
              <p className="text-sm text-amber-800 text-center">
                <strong>Note:</strong> Some outlying areas may have limited service days. 
                Contact us to confirm availability for your location.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Hamilton Neighborhoods */}
      <section className="py-16 lg:py-20 bg-sky">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-4">
                Hamilton Neighborhoods We Serve
              </h2>
              <p className="text-gray-600">
                From the Mountain to the waterfront, we cover all Hamilton neighborhoods.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {hamiltonNeighborhoods.map((neighborhood, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 p-2 bg-white rounded-lg text-sm"
                >
                  <MapPin className="w-3 h-3 text-[#00C3FF] flex-shrink-0" />
                  <span className="text-gray-700 truncate">{neighborhood}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Info Cards */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="border-0 shadow-card bg-[#E8F6FC]">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 rounded-full bg-[#00C3FF]/10 flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-7 h-7 text-[#00C3FF]" />
                  </div>
                  <h3 className="font-bold text-[#0B1B2D] mb-2">Service Hours</h3>
                  <p className="text-sm text-gray-600">
                    Mon–Fri: 8am–6pm<br />
                    Sat: 9am–2pm<br />
                    Sun: Closed
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-card bg-[#E8F6FC]">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 rounded-full bg-[#00C3FF]/10 flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-7 h-7 text-[#00C3FF]" />
                  </div>
                  <h3 className="font-bold text-[#0B1B2D] mb-2">Base Location</h3>
                  <p className="text-sm text-gray-600">
                    Hamilton, Ontario<br />
                    Serving the GHA<br />
                    & surrounding areas
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-card bg-[#E8F6FC]">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 rounded-full bg-[#00C3FF]/10 flex items-center justify-center mx-auto mb-4">
                    <Phone className="w-7 h-7 text-[#00C3FF]" />
                  </div>
                  <h3 className="font-bold text-[#0B1B2D] mb-2">Contact</h3>
                  <p className="text-sm text-gray-600">
                    (905) 555-0142<br />
                    hello@poolclean.ca<br />
                    Response within 24hrs
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Not Sure If We Cover You? */}
      <section className="py-16 lg:py-20 bg-[#0B1B2D]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-['Montserrat'] mb-6">
              Not Sure If We Cover Your Area?
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Even if you don't see your community listed, reach out! We're always expanding 
              our service area and may be able to accommodate your location.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-[#00C3FF] hover:bg-[#0088CC] text-white font-semibold px-10">
                  Contact Us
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

export default ServiceArea;
