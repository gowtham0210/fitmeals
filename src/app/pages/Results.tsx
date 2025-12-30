import { useState } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, TrendingDown, Minus, Star } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

type GoalFilter = 'all' | 'muscle' | 'loss' | 'maintain';

export function Results() {
  const [filter, setFilter] = useState<GoalFilter>('all');

  const testimonials = [
    {
      name: 'Sarah Martinez',
      goal: 'loss',
      duration: '12 weeks',
      result: 'Lost 22 lbs, gained confidence',
      stats: { weight: '-22 lbs', bodyFat: '-8%', muscle: '+2 lbs' },
      quote: 'I never thought meal prep could be this easy. The convenience factor alone is worth it, but the results speak for themselves. Down 22 pounds and feeling stronger than ever!',
      initials: 'SM',
      rating: 5,
    },
    {
      name: 'Mike Thompson',
      goal: 'muscle',
      duration: '16 weeks',
      result: 'Gained 18 lbs of lean muscle',
      stats: { weight: '+18 lbs', bodyFat: '-2%', muscle: '+20 lbs' },
      quote: 'Finally broke through my plateau. The high-protein meals made hitting my macros effortless. Best investment in my fitness journey.',
      initials: 'MT',
      rating: 5,
    },
    {
      name: 'Alex Rivera',
      goal: 'maintain',
      duration: '24 weeks',
      result: 'Maintained weight, improved energy',
      stats: { weight: '+0 lbs', bodyFat: '-3%', muscle: '+4 lbs' },
      quote: 'Perfect for my busy lifestyle. I stay consistent with my nutrition without the stress of meal planning. Energy levels are through the roof.',
      initials: 'AR',
      rating: 5,
    },
    {
      name: 'Jessica Chen',
      goal: 'loss',
      duration: '8 weeks',
      result: 'Lost 15 lbs, PR\'d all lifts',
      stats: { weight: '-15 lbs', bodyFat: '-6%', muscle: '+1 lb' },
      quote: 'The quality of food is restaurant-level, but optimized for my goals. Lost weight while actually getting stronger. Game changer.',
      initials: 'JC',
      rating: 5,
    },
    {
      name: 'David Park',
      goal: 'muscle',
      duration: '20 weeks',
      result: 'Gained 25 lbs, doubled strength',
      stats: { weight: '+25 lbs', bodyFat: '-1%', muscle: '+26 lbs' },
      quote: 'As a hardgainer, eating enough was always my biggest challenge. FitMeals solved that. The muscle gain plan is perfectly calibrated.',
      initials: 'DP',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      goal: 'maintain',
      duration: '32 weeks',
      result: 'Consistent performance for 8 months',
      stats: { weight: '+1 lb', bodyFat: '-2%', muscle: '+3 lbs' },
      quote: 'Sustainability is key for me. FitMeals makes it easy to stay on track long-term without feeling restricted. Love the variety.',
      initials: 'ER',
      rating: 5,
    },
  ];

  const filters = [
    { id: 'all' as GoalFilter, label: 'All Results', icon: null },
    { id: 'muscle' as GoalFilter, label: 'Muscle Gain', icon: TrendingUp },
    { id: 'loss' as GoalFilter, label: 'Fat Loss', icon: TrendingDown },
    { id: 'maintain' as GoalFilter, label: 'Maintenance', icon: Minus },
  ];

  const filteredTestimonials = filter === 'all' 
    ? testimonials 
    : testimonials.filter(t => t.goal === filter);

  return (
    <main className="py-16">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="mb-4">Real People, Real Results</h1>
          <p className="text-xl text-secondary/70 max-w-2xl mx-auto">
            Join thousands who've transformed their bodies and lives with FitMeals
          </p>
        </div>

        {/* Stats Banner */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl p-6 text-center">
            <div className="text-4xl font-bold text-primary mb-2">10,000+</div>
            <div className="text-sm text-secondary/70">Active Members</div>
          </div>
          <div className="bg-gradient-to-br from-accent/10 to-accent/5 rounded-xl p-6 text-center">
            <div className="text-4xl font-bold text-accent mb-2">2M+</div>
            <div className="text-sm text-secondary/70">Meals Delivered</div>
          </div>
          <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl p-6 text-center">
            <div className="text-4xl font-bold text-primary mb-2">4.9/5</div>
            <div className="text-sm text-secondary/70">Average Rating</div>
          </div>
          <div className="bg-gradient-to-br from-accent/10 to-accent/5 rounded-xl p-6 text-center">
            <div className="text-4xl font-bold text-accent mb-2">95%</div>
            <div className="text-sm text-secondary/70">Satisfaction Rate</div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12" role="group" aria-label="Result filters">
          {filters.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setFilter(id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                filter === id
                  ? 'bg-primary text-white'
                  : 'bg-white text-secondary border border-border hover:border-primary'
              }`}
              aria-pressed={filter === id}
            >
              {Icon && <Icon size={18} aria-hidden="true" />}
              {label}
            </button>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredTestimonials.map((testimonial, index) => (
            <Card key={index} className="flex flex-col">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center font-bold text-primary text-xl">
                  {testimonial.initials}
                </div>
                <div className="flex-1">
                  <div className="font-semibold mb-1">{testimonial.name}</div>
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="text-accent fill-accent" size={14} aria-hidden="true" />
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-primary/5 rounded-lg p-4 mb-4">
                <div className="text-sm font-medium text-primary mb-2">{testimonial.result}</div>
                <div className="text-xs text-secondary/70">{testimonial.duration}</div>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="text-center">
                  <div className="text-xs text-secondary/70 mb-1">Weight</div>
                  <div className="font-semibold text-sm">{testimonial.stats.weight}</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-secondary/70 mb-1">Body Fat</div>
                  <div className="font-semibold text-sm">{testimonial.stats.bodyFat}</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-secondary/70 mb-1">Muscle</div>
                  <div className="font-semibold text-sm text-primary">{testimonial.stats.muscle}</div>
                </div>
              </div>

              <p className="text-sm text-secondary/70 italic mt-auto">
                "{testimonial.quote}"
              </p>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-12 text-center">
          <h2 className="mb-4">Start Your Transformation</h2>
          <p className="text-lg text-secondary/70 mb-8 max-w-2xl mx-auto">
            Join our community and achieve the results you've been working towards
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/plans">
              <Button size="large">View Plans</Button>
            </Link>
            <Link to="/checkout">
              <Button variant="secondary" size="large">Get Started Now</Button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
