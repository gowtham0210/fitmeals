import { Link } from 'react-router-dom';
import { Target, TrendingUp, Clock, Activity } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

export function Nutrition() {
  const macros = [
    {
      icon: Target,
      name: 'Protein',
      role: 'Muscle Building & Recovery',
      description: 'Essential amino acids for muscle protein synthesis. Our meals provide 0.8-1.2g per lb of body weight.',
      benefits: ['Muscle growth', 'Recovery', 'Satiety', 'Metabolic health'],
    },
    {
      icon: TrendingUp,
      name: 'Carbohydrates',
      role: 'Energy & Performance',
      description: 'Primary fuel source for workouts. We use complex carbs for sustained energy and optimal glycogen storage.',
      benefits: ['Workout energy', 'Glycogen replenishment', 'Brain function', 'Performance'],
    },
    {
      icon: Activity,
      name: 'Fats',
      role: 'Hormones & Health',
      description: 'Essential for hormone production and vitamin absorption. We include healthy fats from quality sources.',
      benefits: ['Hormone production', 'Nutrient absorption', 'Inflammation control', 'Satiety'],
    },
  ];

  const timing = [
    {
      time: 'Pre-Workout',
      goal: 'Fuel Performance',
      recommendation: 'Complex carbs + moderate protein 2-3 hours before training',
      example: 'Grilled chicken with sweet potato',
    },
    {
      time: 'Post-Workout',
      goal: 'Maximize Recovery',
      recommendation: 'Fast-digesting protein + carbs within 2 hours post-training',
      example: 'Salmon with quinoa and vegetables',
    },
    {
      time: 'General Meals',
      goal: 'Sustained Nutrition',
      recommendation: 'Balanced macros throughout the day for stability',
      example: 'Lean beef with brown rice and greens',
    },
  ];

  return (
    <main className="py-16">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="mb-4">Nutrition Science for Results</h1>
          <p className="text-xl text-secondary/70 max-w-3xl mx-auto">
            Understanding how nutrition fuels your fitness goals. Every macro matters.
          </p>
        </div>

        {/* Macronutrients */}
        <section className="mb-20" aria-labelledby="macros-heading">
          <h2 id="macros-heading" className="text-center mb-12">The Three Macronutrients</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {macros.map((macro, index) => {
              const Icon = macro.icon;
              return (
                <Card key={index}>
                  <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="text-primary" size={32} aria-hidden="true" />
                  </div>
                  <h3 className="mb-2">{macro.name}</h3>
                  <div className="text-sm text-accent font-medium mb-3">{macro.role}</div>
                  <p className="text-secondary/70 text-sm mb-4">{macro.description}</p>
                  
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Key Benefits:</div>
                    <ul className="text-sm text-secondary/70 space-y-1">
                      {macro.benefits.map((benefit, idx) => (
                        <li key={idx}>• {benefit}</li>
                      ))}
                    </ul>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Meal Timing */}
        <section className="mb-20 bg-muted rounded-2xl p-8" aria-labelledby="timing-heading">
          <h2 id="timing-heading" className="text-center mb-12">Meal Timing for Performance</h2>
          
          <div className="space-y-6">
            {timing.map((meal, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Clock className="text-primary flex-shrink-0" size={20} aria-hidden="true" />
                    <h3>{meal.time}</h3>
                  </div>
                  <div className="text-sm text-accent font-medium mb-2">{meal.goal}</div>
                  <p className="text-sm text-secondary/70">{meal.recommendation}</p>
                </div>
                <div className="md:w-64 bg-primary/5 rounded-lg p-4">
                  <div className="text-xs text-secondary/70 mb-1">Example:</div>
                  <div className="text-sm font-medium">{meal.example}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Calorie Calculations */}
        <section className="mb-20" aria-labelledby="calories-heading">
          <h2 id="calories-heading" className="text-center mb-8">How We Calculate Your Needs</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">1️⃣</div>
              <h3 className="mb-3">Base Metabolic Rate</h3>
              <p className="text-sm text-secondary/70">
                Calculate your BMR based on age, weight, height, and gender
              </p>
            </Card>
            
            <Card className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">2️⃣</div>
              <h3 className="mb-3">Activity Multiplier</h3>
              <p className="text-sm text-secondary/70">
                Factor in your training frequency and intensity level
              </p>
            </Card>
            
            <Card className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">3️⃣</div>
              <h3 className="mb-3">Goal Adjustment</h3>
              <p className="text-sm text-secondary/70">
                Add surplus for muscle gain or deficit for fat loss
              </p>
            </Card>
          </div>
        </section>

        {/* CTA */}
        <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-12 text-center">
          <h2 className="mb-4">Ready to Fuel Your Goals?</h2>
          <p className="text-lg text-secondary/70 mb-8 max-w-2xl mx-auto">
            Let us handle the nutrition science. You focus on the training.
          </p>
          <Link to="/plans">
            <Button size="large">View Our Plans</Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
