import { Link } from 'react-router-dom';
import { Check, Users } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

// Import custom illustrations
import goalNutritionImg from '../../assets/images/illustrations/Goal Focused Nutrition.png';
import macroBalancedImg from '../../assets/images/illustrations/Macro Balanced.png';
import timeSavingImg from '../../assets/images/illustrations/Time Saving.png';
import qualityIngredientsImg from '../../assets/images/illustrations/Quality Ingredients.png';

export function Home() {
  const features = [
    {
      image: goalNutritionImg,
      title: 'Goal-Focused Nutrition',
      description: 'Meals designed specifically for muscle gain, fat loss, or maintenance.',
    },
    {
      image: macroBalancedImg,
      title: 'Macro-Balanced',
      description: 'Precise protein, carbs, and fats calculated for optimal performance.',
    },
    {
      image: timeSavingImg,
      title: 'Time-Saving',
      description: 'No meal prep needed. Fresh meals delivered to your door.',
    },
    {
      image: qualityIngredientsImg,
      title: 'Quality Ingredients',
      description: 'Sourced from trusted suppliers, prepared by nutrition experts.',
    },
  ];

  const plans = [
    {
      name: 'Muscle Gain',
      description: 'High protein, surplus calories',
      calories: '2800-3200',
      protein: '180-220g',
      price: '$89',
    },
    {
      name: 'Fat Loss',
      description: 'Calorie deficit, high protein',
      calories: '1600-2000',
      protein: '140-160g',
      price: '$79',
    },
    {
      name: 'Maintenance',
      description: 'Balanced macros for stability',
      calories: '2200-2600',
      protein: '150-180g',
      price: '$84',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah M.',
      result: 'Lost 15 lbs in 8 weeks',
      quote: 'The convenience and quality is unmatched. My energy is through the roof!',
      image: 'SM',
    },
    {
      name: 'Mike T.',
      result: 'Gained 12 lbs of muscle',
      quote: 'Finally hitting my protein targets without spending hours in the kitchen.',
      image: 'MT',
    },
    {
      name: 'Alex R.',
      result: 'Maintained weight for 6 months',
      quote: 'Perfect for my busy lifestyle. Quality meals, no guesswork.',
      image: 'AR',
    },
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-20 overflow-hidden" role="banner">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            {/* Animated Heading */}
            <h1
              className="mb-6 animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out motion-reduce:animate-none"
            >
              Fuel Your Fitness Goals with Macro-Perfect Meals
            </h1>

            {/* Animated Subtitle */}
            <p
              className="text-xl text-secondary/70 mb-8 animate-in fade-in slide-in-from-bottom-6 duration-700 ease-out motion-reduce:animate-none"
              style={{ animationDelay: '150ms', animationFillMode: 'backwards' }}
            >
              Skip the meal prep. Get restaurant-quality, macro-balanced meals delivered to your door.
              Designed for serious results.
            </p>

            {/* Animated CTA Buttons */}
            <div
              className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out motion-reduce:animate-none"
              style={{ animationDelay: '300ms', animationFillMode: 'backwards' }}
            >
              <Link to="/plans">
                <Button size="large">View Plans</Button>
              </Link>
              <Link to="/menu">
                <Button variant="secondary" size="large">See Menu</Button>
              </Link>
            </div>

            {/* Animated Trust Indicators */}
            <div
              className="flex flex-wrap items-center justify-center gap-8 mt-12 text-sm text-secondary/70 animate-in fade-in duration-700 ease-out motion-reduce:animate-none"
              style={{ animationDelay: '500ms', animationFillMode: 'backwards' }}
            >
              <div className="flex items-center gap-2">
                <Check className="text-primary" size={20} aria-hidden="true" />
                <span>No commitment required</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="text-primary" size={20} aria-hidden="true" />
                <span>Cancel anytime</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="text-primary" size={20} aria-hidden="true" />
                <span>Free delivery</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20" aria-labelledby="features-heading">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          {/* Animated Section Header */}
          <div
            className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out motion-reduce:animate-none"
          >
            <h2 id="features-heading">Why FitMeals?</h2>
            <p className="text-lg text-secondary/70 mt-4">
              Built for athletes, by nutrition experts
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="text-center group cursor-pointer animate-in fade-in slide-in-from-bottom-6 duration-700 ease-out motion-reduce:animate-none hover:shadow-xl hover:-translate-y-2 transition-all"
                style={{ animationDelay: `${150 + index * 100}ms`, animationFillMode: 'backwards' }}
              >
                {/* Illustration Container with Hover Animation */}
                <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110 group-hover:rotate-3">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-12 h-12 object-contain transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                {/* Title with Hover Color Change */}
                <h3 className="mb-3 transition-colors duration-300 group-hover:text-primary">{feature.title}</h3>
                <p className="text-secondary/70">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Plans Preview */}
      <section className="py-20 bg-muted" aria-labelledby="plans-heading">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 id="plans-heading">Choose Your Goal</h2>
            <p className="text-lg text-secondary/70 mt-4">
              Select the plan that matches your fitness objective
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <Card key={index} hover className="flex flex-col">
                <h3 className="mb-2">{plan.name}</h3>
                <p className="text-secondary/70 mb-6">{plan.description}</p>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary/70">Calories/day:</span>
                    <span className="font-medium">{plan.calories}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary/70">Protein/day:</span>
                    <span className="font-medium">{plan.protein}</span>
                  </div>
                </div>

                <div className="mt-auto">
                  <div className="text-3xl font-bold text-primary mb-4">{plan.price}<span className="text-lg text-secondary/70">/week</span></div>
                  <Link to="/plans" className="block">
                    <Button className="w-full">Select Plan</Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/plans">
              <Button variant="secondary" size="large">Compare All Plans</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20" aria-labelledby="testimonials-heading">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 id="testimonials-heading">Real Results from Real People</h2>
            <p className="text-lg text-secondary/70 mt-4">
              Join thousands who've transformed their fitness journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index}>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center font-bold text-primary">
                    {testimonial.image}
                  </div>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-primary">{testimonial.result}</div>
                  </div>
                </div>
                <p className="text-secondary/70 italic">"{testimonial.quote}"</p>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/results">
              <Button variant="secondary" size="large">See More Results</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary text-white" aria-labelledby="cta-heading">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Users className="text-primary" size={32} aria-hidden="true" />
            <span className="text-primary font-semibold">Join 10,000+ Members</span>
          </div>
          <h2 id="cta-heading" className="text-white mb-6">
            Start Your Transformation Today
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Get your first week at a special rate. No contracts, cancel anytime.
          </p>
          <Link to="/checkout">
            <Button size="large" className="bg-primary hover:bg-primary/90">
              Get Started Now
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
