import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

type GoalTab = 'muscle' | 'loss' | 'maintain';

export function Plans() {
  const [activeGoal, setActiveGoal] = useState<GoalTab>('muscle');

  const plans = {
    muscle: [
      {
        name: 'Muscle Gain Starter',
        bestFor: 'Beginners building muscle',
        calories: '2800 kcal/day',
        protein: '180g',
        meals: '2 meals/day',
        price: 89,
        features: ['High protein meals', 'Calorie surplus', 'Post-workout nutrition', 'Weekly delivery'],
      },
      {
        name: 'Muscle Gain Pro',
        bestFor: 'Serious lifters',
        calories: '3200 kcal/day',
        protein: '220g',
        meals: '3 meals/day',
        price: 129,
        popular: true,
        features: ['Maximum protein', 'Optimized timing', 'Pre & post-workout', 'Daily delivery', 'Priority support'],
      },
    ],
    loss: [
      {
        name: 'Fat Loss Standard',
        bestFor: 'Sustainable weight loss',
        calories: '1800 kcal/day',
        protein: '150g',
        meals: '2 meals/day',
        price: 79,
        features: ['Calorie deficit', 'High satiety', 'Lean proteins', 'Weekly delivery'],
      },
      {
        name: 'Fat Loss Accelerated',
        bestFor: 'Faster results',
        calories: '1600 kcal/day',
        protein: '160g',
        meals: '3 meals/day',
        price: 109,
        popular: true,
        features: ['Deeper deficit', 'Metabolism support', 'Portion controlled', 'Daily delivery', 'Nutrition coaching'],
      },
    ],
    maintain: [
      {
        name: 'Maintenance Standard',
        bestFor: 'Balanced lifestyle',
        calories: '2200 kcal/day',
        protein: '150g',
        meals: '2 meals/day',
        price: 84,
        features: ['Balanced macros', 'Variety of meals', 'Flexible portions', 'Weekly delivery'],
      },
      {
        name: 'Maintenance Premium',
        bestFor: 'Optimal performance',
        calories: '2600 kcal/day',
        protein: '180g',
        meals: '3 meals/day',
        price: 119,
        popular: true,
        features: ['Perfect balance', 'Gourmet options', 'Custom requests', 'Daily delivery', 'Meal variety'],
      },
    ],
  };

  const tabs = [
    { id: 'muscle' as GoalTab, label: 'Muscle Gain', icon: TrendingUp },
    { id: 'loss' as GoalTab, label: 'Fat Loss', icon: TrendingDown },
    { id: 'maintain' as GoalTab, label: 'Maintenance', icon: Minus },
  ];

  const currentPlans = plans[activeGoal];

  return (
    <main className="py-16">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="mb-4">Choose Your Plan</h1>
          <p className="text-xl text-secondary/70 max-w-2xl mx-auto">
            Select your fitness goal and find the perfect meal plan to support your journey
          </p>
        </div>

        {/* Goal Tabs */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16" role="tablist" aria-label="Fitness goals">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              role="tab"
              aria-selected={activeGoal === id}
              aria-controls={`${id}-panel`}
              onClick={() => setActiveGoal(id)}
              className={`flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-medium transition-all ${
                activeGoal === id
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-white text-secondary border border-border hover:border-primary'
              }`}
            >
              <Icon size={20} aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>

        {/* Plans Grid */}
        <div 
          role="tabpanel"
          id={`${activeGoal}-panel`}
          aria-labelledby={`${activeGoal}-tab`}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
        >
          {currentPlans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative flex flex-col ${plan.popular ? 'border-primary border-2' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-white px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h2 className="mb-2">{plan.name}</h2>
                <p className="text-secondary/70">{plan.bestFor}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <div className="text-sm text-secondary/70 mb-1">Calories</div>
                  <div className="font-semibold">{plan.calories}</div>
                </div>
                <div>
                  <div className="text-sm text-secondary/70 mb-1">Protein</div>
                  <div className="font-semibold">{plan.protein}</div>
                </div>
                <div className="col-span-2">
                  <div className="text-sm text-secondary/70 mb-1">Meals Included</div>
                  <div className="font-semibold">{plan.meals}</div>
                </div>
              </div>

              <div className="mb-6">
                <div className="text-sm text-secondary/70 mb-2">What's Included:</div>
                <ul className="space-y-2">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm">
                      <Check className="text-primary flex-shrink-0" size={16} aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto pt-6 border-t border-border">
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-4xl font-bold text-primary">${plan.price}</span>
                  <span className="text-secondary/70">/week</span>
                </div>
                <Link to="/checkout">
                  <Button className="w-full" size="large">
                    {plan.popular ? 'Get Started' : 'Select Plan'}
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>

        {/* Comparison Section */}
        <section className="bg-muted rounded-2xl p-8" aria-labelledby="comparison-heading">
          <h2 id="comparison-heading" className="text-center mb-8">All Plans Include</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Check className="text-primary" size={32} aria-hidden="true" />
              </div>
              <h3 className="mb-2">Flexible Delivery</h3>
              <p className="text-secondary/70 text-sm">Choose weekly or daily delivery to fit your schedule</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Check className="text-primary" size={32} aria-hidden="true" />
              </div>
              <h3 className="mb-2">Cancel Anytime</h3>
              <p className="text-secondary/70 text-sm">No contracts or commitments. Pause or cancel whenever you need</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Check className="text-primary" size={32} aria-hidden="true" />
              </div>
              <h3 className="mb-2">Quality Guarantee</h3>
              <p className="text-secondary/70 text-sm">100% satisfaction or your money back</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
