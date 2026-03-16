import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Search, ArrowRight, HelpCircle, Phone } from 'lucide-react';

const FAQ = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const faqs = [
    {
      category: 'General',
      questions: [
        {
          q: 'How often should my pool be serviced?',
          a: 'For most residential pools in Ontario, we recommend weekly service during the swim season (May–September). This ensures consistent water balance, prevents algae growth, and catches equipment issues early. Pools with heavy use or surrounding trees may benefit from twice-weekly visits. During the off-season, biweekly checks are sufficient to maintain cover integrity and water chemistry.',
        },
        {
          q: 'What is included in a maintenance visit?',
          a: 'Our standard maintenance visit includes: water testing and chemical balancing, surface skimming to remove debris, brushing walls and steps to prevent algae, vacuuming the pool floor, emptying skimmer and pump baskets, and a visual inspection of all equipment. You receive a digital service report after each visit detailing what was done and any recommendations.',
        },
        {
          q: 'Do I need to be home when you service my pool?',
          a: 'No, you do not need to be home. Most of our customers provide gate or garage access so we can service their pool while they are at work or away. We respect your property, lock up when finished, and leave everything exactly as we found it. You will receive a service report via email after each visit.',
        },
      ],
    },
    {
      category: 'Seasonal',
      questions: [
        {
          q: 'When should I open my pool in Ontario?',
          a: 'In the Hamilton area, the ideal time to open your pool is late May to early June, when daytime temperatures consistently stay above 15°C (59°F). Opening too early can lead to algae growth in cold water, while opening too late means missing valuable swim days. We recommend booking your opening by mid-April to secure your preferred date, as our schedule fills up quickly.',
        },
        {
          q: 'When should I close my pool in Ontario?',
          a: 'Pool closing typically happens in late September to mid-October in Ontario, before the first hard frost. The exact timing depends on your pool type and whether you have a heater. We monitor weather patterns and recommend closing when nighttime temperatures consistently drop below 10°C (50°F). Proper winterization before freezing temperatures is critical to prevent costly damage.',
        },
        {
          q: 'What happens if I don\'t winterize my pool properly?',
          a: 'Improper winterization can lead to severe and expensive damage. When water freezes in pipes, pumps, filters, or heaters, it expands and can crack these components—repairs often cost $500–$2,000 or more. Additionally, uncovered or improperly covered pools accumulate debris, and unbalanced water can stain surfaces and promote algae growth that is difficult to clear in spring.',
        },
      ],
    },
    {
      category: 'Water Chemistry',
      questions: [
        {
          q: 'How do you handle a green pool?',
          a: 'Green pools are typically caused by algae growth due to low sanitizer levels or poor circulation. Our green-to-clean process involves: testing and balancing water chemistry, shocking the pool with a high dose of chlorine, brushing all surfaces to dislodge algae, running the filter continuously, and vacuuming to waste. Most green pools clear within 24–48 hours, though severe cases may take longer.',
        },
        {
          q: 'What chemicals do you use and are they safe?',
          a: 'We use professional-grade pool chemicals that are EPA-approved and safe when properly applied. Our primary chemicals include chlorine (for sanitization), pH adjusters (muriatic acid and soda ash), alkalinity increaser, calcium hardness increaser, and cyanuric acid (stabilizer). We always explain what we are adding and why, and we take care to handle and store all chemicals safely.',
        },
        {
          q: 'Why does my pool smell like chlorine?',
          a: 'Contrary to popular belief, a strong chlorine smell usually means there is not enough free chlorine in the pool. The odor comes from chloramines—compounds formed when chlorine combines with contaminants like sweat and oils. The solution is typically to shock the pool with a high dose of chlorine to break down these compounds and restore proper sanitizer levels.',
        },
      ],
    },
    {
      category: 'Equipment & Repairs',
      questions: [
        {
          q: 'What happens if my pump or equipment breaks during a visit?',
          a: 'If we discover equipment issues during a routine visit, we will immediately inform you and provide a clear diagnosis. For minor repairs we can handle on the spot (like replacing O-rings or clearing clogs), we will do so with your approval. For larger issues requiring parts or extensive work, we provide a detailed quote and timeline before proceeding. We never perform repairs without your explicit authorization.',
        },
        {
          q: 'Do you offer emergency service?',
          a: 'Yes, we offer emergency service for urgent issues like pump failures, major leaks, or equipment malfunctions that prevent pool operation. Emergency calls are prioritized and typically addressed within 24 hours. There is an additional fee for after-hours emergency calls. For non-urgent issues, we schedule regular service appointments within our normal business hours.',
        },
        {
          q: 'How long should my pool pump run each day?',
          a: 'During swim season, we recommend running your pump 8–12 hours per day, typically during off-peak electricity hours (evening/night) to save on energy costs. The exact duration depends on your pool size, pump horsepower, and bather load. Variable-speed pumps can run longer at lower speeds for better efficiency. We help optimize your pump schedule during maintenance visits.',
        },
      ],
    },
    {
      category: 'Pricing & Scheduling',
      questions: [
        {
          q: 'How much does pool maintenance cost?',
          a: 'Our maintenance plans start at $79 per visit for biweekly service, $109 for weekly service, and $149 for our premium plan that includes opening and closing. Actual pricing depends on your pool size, equipment, and specific needs. We provide a free on-site assessment and detailed quote before you commit to anything.',
        },
        {
          q: 'How do I schedule my seasonal opening or closing?',
          a: 'The best way to schedule is to contact us in early spring (March–April) for openings and early fall (August–September) for closings. This ensures you get your preferred date. You can book by calling (905) 555-0142, filling out our online contact form, or emailing hello@poolclean.ca. We will confirm your date and send reminders as the time approaches.',
        },
        {
          q: 'What forms of payment do you accept?',
          a: 'We accept cash, checks, e-transfers, and all major credit cards. Maintenance plan customers can set up automatic monthly payments for convenience. For seasonal services, payment is due at the time of service unless you have a pre-arranged maintenance plan that includes opening and closing.',
        },
      ],
    },
  ];

  const filteredFaqs = faqs.map(category => ({
    ...category,
    questions: category.questions.filter(
      q => 
        q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.a.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter(category => category.questions.length > 0);

  return (
    <div className="w-full pt-20">
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 bg-[#0B1B2D]">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/images/water_ripples_closeup.jpg"
            alt="FAQ"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-['Montserrat'] mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-gray-300 mb-8">
              Got questions? We've got answers. If you don't find what you're looking for, 
              feel free to reach out.
            </p>
            
            {/* Search */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-white text-[#0B1B2D] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00C3FF]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16 lg:py-20 bg-sky">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-4xl mx-auto">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((category, categoryIndex) => (
                <div key={categoryIndex} className="mb-12">
                  <h2 className="text-xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-6">
                    {category.category}
                  </h2>
                  <Accordion type="single" collapsible className="space-y-4">
                    {category.questions.map((faq, faqIndex) => (
                      <AccordionItem
                        key={faqIndex}
                        value={`${categoryIndex}-${faqIndex}`}
                        className="bg-white rounded-lg shadow-card border-0 overflow-hidden"
                      >
                        <AccordionTrigger className="px-6 py-4 text-left hover:no-underline">
                          <span className="font-medium text-[#0B1B2D] pr-4">{faq.q}</span>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-4">
                          <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <HelpCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-[#0B1B2D] mb-2">No results found</h3>
                <p className="text-gray-600 mb-6">
                  We couldn't find any questions matching your search. Try different keywords or contact us directly.
                </p>
                <Link to="/contact">
                  <Button className="bg-[#00C3FF] hover:bg-[#0088CC] text-white">
                    Contact Us
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-4xl mx-auto">
            <Card className="border-0 shadow-card bg-[#E8F6FC]">
              <CardContent className="p-8 lg:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B2D] font-['Montserrat'] mb-4">
                      Still Have Questions?
                    </h2>
                    <p className="text-gray-600 mb-6">
                      Can't find the answer you're looking for? Our team is happy to help. 
                      Reach out and we'll get back to you as soon as possible.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Link to="/contact">
                        <Button className="bg-[#00C3FF] hover:bg-[#0088CC] text-white font-semibold">
                          Send a Message
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </Link>
                      <a href="tel:9055550142">
                        <Button variant="outline" className="border-[#0B1B2D] text-[#0B1B2D]">
                          <Phone className="w-4 h-4 mr-2" />
                          Call Us
                        </Button>
                      </a>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 bg-white rounded-lg">
                      <div className="w-12 h-12 rounded-full bg-[#00C3FF]/10 flex items-center justify-center">
                        <Phone className="w-6 h-6 text-[#00C3FF]" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Call or Text</p>
                        <p className="font-bold text-[#0B1B2D]">(905) 555-0142</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-white rounded-lg">
                      <div className="w-12 h-12 rounded-full bg-[#00C3FF]/10 flex items-center justify-center">
                        <svg className="w-6 h-6 text-[#00C3FF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Email</p>
                        <p className="font-bold text-[#0B1B2D]">hello@poolclean.ca</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
