import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle,
  AlertTriangle,
  Droplets
} from 'lucide-react';

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    poolType: '',
    poolSize: '',
    service: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    // In a real app, you would send the data to your backend here
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="w-full pt-20">
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 bg-[#0B1B2D]">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/images/testing_lifestyle_pool.jpg"
            alt="Contact"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4 bg-[#00C3FF]/20 text-[#00C3FF] border-[#00C3FF]/30">
              Contact Us
            </Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-['Montserrat'] mb-6">
              Book Your Visit
            </h1>
            <p className="text-lg text-gray-300 mb-8">
              Tell us about your pool and we'll get back to you with availability 
              and pricing—usually within one business day.
            </p>
          </div>
        </div>
      </section>

      {/* Seasonal Urgency Banner */}
      <section className="py-4 bg-[#00C3FF]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-center">
            <AlertTriangle className="w-5 h-5 text-[#0B1B2D]" />
            <span className="font-semibold text-[#0B1B2D]">
              Opening season books quickly — early booking recommended to secure your preferred date!
            </span>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 lg:py-20 bg-sky">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
              {/* Contact Info */}
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-6">
                  Get in Touch
                </h2>
                <p className="text-gray-600 mb-8">
                  Have questions or ready to book? Reach out however is most convenient for you. 
                  We typically respond within a few hours during business hours.
                </p>

                <div className="space-y-6">
                  <a 
                    href="tel:9055550142"
                    className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-card hover:shadow-card-hover transition-shadow"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#00C3FF]/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-[#00C3FF]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Call or Text</p>
                      <p className="text-lg font-bold text-[#0B1B2D]">(905) 555-0142</p>
                      <p className="text-sm text-gray-500">Fastest response</p>
                    </div>
                  </a>

                  <a 
                    href="mailto:hello@poolclean.ca"
                    className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-card hover:shadow-card-hover transition-shadow"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#00C3FF]/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-[#00C3FF]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Email</p>
                      <p className="text-lg font-bold text-[#0B1B2D]">hello@poolclean.ca</p>
                      <p className="text-sm text-gray-500">Response within 24hrs</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-card">
                    <div className="w-12 h-12 rounded-full bg-[#00C3FF]/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-[#00C3FF]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Service Area</p>
                      <p className="text-lg font-bold text-[#0B1B2D]">Hamilton, Ontario</p>
                      <p className="text-sm text-gray-500">& surrounding areas</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-card">
                    <div className="w-12 h-12 rounded-full bg-[#00C3FF]/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-[#00C3FF]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Business Hours</p>
                      <p className="font-bold text-[#0B1B2D]">Mon–Fri: 8am–6pm</p>
                      <p className="font-bold text-[#0B1B2D]">Sat: 9am–2pm</p>
                      <p className="text-sm text-gray-500">Sun: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form */}
              <div className="lg:col-span-3">
                <Card className="border-0 shadow-card bg-white">
                  <CardContent className="p-6 lg:p-8">
                    {isSubmitted ? (
                      <div className="text-center py-12">
                        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                          <CheckCircle className="w-10 h-10 text-green-500" />
                        </div>
                        <h3 className="text-2xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-4">
                          Message Sent!
                        </h3>
                        <p className="text-gray-600 mb-6">
                          Thank you for reaching out. We'll review your request and get back to you 
                          within one business day with availability and pricing.
                        </p>
                        <div className="flex items-center justify-center gap-2 text-[#00C3FF]">
                          <Droplets className="w-5 h-5" />
                          <span className="font-medium">PoolClean! Team</span>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit}>
                        <div className="flex items-center gap-2 mb-6">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00C3FF] to-[#0088CC] flex items-center justify-center">
                            <Droplets className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h3 className="font-bold text-[#0B1B2D]">Request a Quote</h3>
                            <p className="text-sm text-gray-500">Fill out the form below</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                          <div className="space-y-2">
                            <Label htmlFor="name">Full Name *</Label>
                            <Input
                              id="name"
                              placeholder="John Smith"
                              required
                              value={formData.name}
                              onChange={(e) => handleInputChange('name', e.target.value)}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="phone">Phone Number *</Label>
                            <Input
                              id="phone"
                              type="tel"
                              placeholder="(905) 555-0123"
                              required
                              value={formData.phone}
                              onChange={(e) => handleInputChange('phone', e.target.value)}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                          <div className="space-y-2">
                            <Label htmlFor="email">Email Address *</Label>
                            <Input
                              id="email"
                              type="email"
                              placeholder="john@example.com"
                              required
                              value={formData.email}
                              onChange={(e) => handleInputChange('email', e.target.value)}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="address">Pool Address *</Label>
                            <Input
                              id="address"
                              placeholder="123 Main St, Hamilton"
                              required
                              value={formData.address}
                              onChange={(e) => handleInputChange('address', e.target.value)}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                          <div className="space-y-2">
                            <Label htmlFor="poolType">Pool Type *</Label>
                            <Select
                              value={formData.poolType}
                              onValueChange={(value) => handleInputChange('poolType', value)}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select type" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="inground">Inground</SelectItem>
                                <SelectItem value="above-ground">Above Ground</SelectItem>
                                <SelectItem value="not-sure">Not Sure</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="poolSize">Approximate Size</Label>
                            <Select
                              value={formData.poolSize}
                              onValueChange={(value) => handleInputChange('poolSize', value)}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select size" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="small">Small (up to 15ft)</SelectItem>
                                <SelectItem value="medium">Medium (16-24ft)</SelectItem>
                                <SelectItem value="large">Large (25ft+)</SelectItem>
                                <SelectItem value="not-sure">Not Sure</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="service">Service Interested In *</Label>
                            <Select
                              value={formData.service}
                              onValueChange={(value) => handleInputChange('service', value)}
                              required
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select service" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="opening">Pool Opening</SelectItem>
                                <SelectItem value="closing">Pool Closing</SelectItem>
                                <SelectItem value="weekly-maintenance">Weekly Maintenance</SelectItem>
                                <SelectItem value="biweekly-maintenance">Biweekly Maintenance</SelectItem>
                                <SelectItem value="one-time-cleanup">One-Time Cleanup</SelectItem>
                                <SelectItem value="equipment-repair">Equipment Repair</SelectItem>
                                <SelectItem value="water-testing">Water Testing</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="space-y-2 mb-6">
                          <Label htmlFor="message">Additional Details</Label>
                          <Textarea
                            id="message"
                            placeholder="Tell us about your pool, any specific concerns, or preferred scheduling..."
                            rows={4}
                            value={formData.message}
                            onChange={(e) => handleInputChange('message', e.target.value)}
                          />
                        </div>

                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                          <p className="text-xs text-gray-500">
                            We'll never share your info. Unsubscribe anytime.
                          </p>
                          <Button 
                            type="submit" 
                            size="lg"
                            className="bg-[#00C3FF] hover:bg-[#0088CC] text-white font-semibold px-8"
                          >
                            <Send className="w-4 h-4 mr-2" />
                            Request a Quote
                          </Button>
                        </div>
                      </form>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { value: '24h', label: 'Typical Response Time' },
                { value: '1,200+', label: 'Happy Customers' },
                { value: '100%', label: 'Satisfaction Guarantee' },
                { value: '9+', label: 'Years Experience' },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-[#00C3FF] font-['Montserrat'] mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
