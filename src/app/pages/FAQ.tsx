import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Mail } from 'lucide-react';
import { Button } from '../components/Button';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      category: 'Getting Started',
      questions: [
        {
          q: 'How does the subscription work?',
          a: 'Choose your plan, select delivery frequency (weekly or daily), and we\'ll deliver fresh meals to your door. No contracts or commitments - pause or cancel anytime.',
        },
        {
          q: 'Can I customize my meals?',
          a: 'Yes! You can specify dietary restrictions and preferences. Premium plans offer more customization options including meal swaps and special requests.',
        },
        {
          q: 'What if I don\'t like a meal?',
          a: 'We have a 100% satisfaction guarantee. Contact us within 24 hours and we\'ll replace it or credit your account. No questions asked.',
        },
      ],
    },
    {
      category: 'Delivery & Storage',
      questions: [
        {
          q: 'How is food delivered?',
          a: 'Meals arrive in insulated packaging with ice packs to maintain freshness. We deliver between 6 AM - 8 PM and send tracking notifications.',
        },
        {
          q: 'How long do meals stay fresh?',
          a: 'Refrigerated meals stay fresh for 5-7 days. We recommend consuming within this window for best quality and taste.',
        },
        {
          q: 'Can I freeze the meals?',
          a: 'While our meals are fresh (never frozen), you can freeze them if needed. They\'ll stay good for up to 3 months when properly stored.',
        },
      ],
    },
    {
      category: 'Nutrition & Quality',
      questions: [
        {
          q: 'Where do you source ingredients?',
          a: 'We partner with trusted suppliers who provide fresh, quality ingredients. Our proteins are hormone-free and we prioritize organic produce when possible.',
        },
        {
          q: 'Are the nutrition facts accurate?',
          a: 'Yes! Each meal is weighed and calculated by certified nutritionists. We provide complete macro breakdowns for every meal.',
        },
        {
          q: 'Do you accommodate dietary restrictions?',
          a: 'Absolutely. We offer options for gluten-free, dairy-free, vegetarian, and vegan diets. Specify your needs during signup.',
        },
      ],
    },
    {
      category: 'Billing & Cancellation',
      questions: [
        {
          q: 'When will I be charged?',
          a: 'Weekly plans are charged every Sunday night. Daily plans are charged on the same day each week. You\'ll always receive a notification before billing.',
        },
        {
          q: 'Can I skip a week?',
          a: 'Yes! You can skip deliveries anytime through your account dashboard. Just give us 48 hours notice before your next delivery.',
        },
        {
          q: 'How do I cancel?',
          a: 'No contracts! Cancel anytime from your account settings. Changes take effect after your current delivery cycle completes.',
        },
      ],
    },
  ];

  return (
    <main className="py-16">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-secondary/70 max-w-2xl mx-auto">
            Everything you need to know about FitMeals. Can't find your answer? Contact us!
          </p>
        </div>

        {/* FAQ Sections */}
        <div className="max-w-3xl mx-auto mb-16">
          {faqs.map((section, sectionIdx) => (
            <div key={sectionIdx} className="mb-8">
              <h2 className="mb-6 text-2xl">{section.category}</h2>
              
              <div className="space-y-4">
                {section.questions.map((faq, qIdx) => {
                  const globalIdx = sectionIdx * 100 + qIdx;
                  const isOpen = openIndex === globalIdx;
                  
                  return (
                    <div
                      key={qIdx}
                      className="bg-white rounded-xl border border-border overflow-hidden"
                    >
                      <button
                        onClick={() => setOpenIndex(isOpen ? null : globalIdx)}
                        className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-muted/50 transition-colors"
                        aria-expanded={isOpen}
                      >
                        <span className="font-medium pr-4">{faq.q}</span>
                        <ChevronDown
                          className={`text-primary flex-shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          size={20}
                          aria-hidden="true"
                        />
                      </button>
                      
                      {isOpen && (
                        <div className="px-6 pb-5">
                          <p className="text-secondary/70">{faq.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-12 text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Mail className="text-primary" size={32} aria-hidden="true" />
          </div>
          <h2 className="mb-4">Still have questions?</h2>
          <p className="text-lg text-secondary/70 mb-8 max-w-2xl mx-auto">
            Our support team is here to help. Reach out and we'll get back to you within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:support@fitmeals.com">
              <Button size="large">Email Support</Button>
            </a>
            <Link to="/plans">
              <Button variant="secondary" size="large">View Plans</Button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
