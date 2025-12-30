import { useState } from 'react';
import { Card } from '../components/Card';

type FilterType = 'all' | 'high-protein' | 'low-carb' | 'vegetarian';

export function Menu() {
  const [filter, setFilter] = useState<FilterType>('all');

  const meals = [
    {
      name: 'Grilled Chicken & Sweet Potato',
      category: 'high-protein',
      calories: 520,
      protein: 45,
      carbs: 48,
      fats: 12,
      description: 'Herb-marinated chicken breast with roasted sweet potato and green beans',
    },
    {
      name: 'Salmon Power Bowl',
      category: 'high-protein',
      calories: 580,
      protein: 42,
      carbs: 52,
      fats: 18,
      description: 'Wild-caught salmon with quinoa, avocado, and mixed vegetables',
    },
    {
      name: 'Lean Beef & Broccoli',
      category: 'low-carb',
      calories: 450,
      protein: 48,
      carbs: 24,
      fats: 18,
      description: 'Grass-fed beef strips with steamed broccoli and cauliflower rice',
    },
    {
      name: 'Turkey Meatballs & Zoodles',
      category: 'low-carb',
      calories: 380,
      protein: 38,
      carbs: 22,
      fats: 16,
      description: 'Lean turkey meatballs over zucchini noodles with marinara',
    },
    {
      name: 'Tofu Teriyaki Bowl',
      category: 'vegetarian',
      calories: 440,
      protein: 28,
      carbs: 58,
      fats: 12,
      description: 'Marinated tofu with brown rice, edamame, and Asian vegetables',
    },
    {
      name: 'Chickpea Power Salad',
      category: 'vegetarian',
      calories: 420,
      protein: 24,
      carbs: 52,
      fats: 14,
      description: 'Roasted chickpeas with quinoa, mixed greens, and tahini dressing',
    },
  ];

  const filteredMeals = filter === 'all' ? meals : meals.filter(meal => meal.category === filter);

  const filters = [
    { id: 'all' as FilterType, label: 'All Meals' },
    { id: 'high-protein' as FilterType, label: 'High Protein' },
    { id: 'low-carb' as FilterType, label: 'Low Carb' },
    { id: 'vegetarian' as FilterType, label: 'Vegetarian' },
  ];

  return (
    <main className="py-16">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="mb-4">Our Menu</h1>
          <p className="text-xl text-secondary/70 max-w-2xl mx-auto">
            Fresh, chef-prepared meals with complete nutritional transparency
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12" role="group" aria-label="Meal filters">
          {filters.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setFilter(id)}
              className={`px-6 py-3 rounded-xl font-medium transition-all ${
                filter === id
                  ? 'bg-primary text-white'
                  : 'bg-white text-secondary border border-border hover:border-primary'
              }`}
              aria-pressed={filter === id}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Meals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMeals.map((meal, index) => (
            <Card key={index} hover>
              <div className="aspect-video bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl mb-4 flex items-center justify-center">
                <span className="text-4xl" aria-hidden="true">🍽️</span>
              </div>
              
              <h3 className="mb-2">{meal.name}</h3>
              <p className="text-sm text-secondary/70 mb-4">{meal.description}</p>

              <div className="grid grid-cols-4 gap-2 pt-4 border-t border-border">
                <div className="text-center">
                  <div className="text-xs text-secondary/70 mb-1">Calories</div>
                  <div className="font-semibold text-sm">{meal.calories}</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-secondary/70 mb-1">Protein</div>
                  <div className="font-semibold text-sm text-primary">{meal.protein}g</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-secondary/70 mb-1">Carbs</div>
                  <div className="font-semibold text-sm">{meal.carbs}g</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-secondary/70 mb-1">Fats</div>
                  <div className="font-semibold text-sm">{meal.fats}g</div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Note */}
        <div className="mt-16 bg-muted rounded-2xl p-8 text-center">
          <h3 className="mb-4">Menu Rotates Weekly</h3>
          <p className="text-secondary/70 max-w-2xl mx-auto">
            We rotate our menu seasonally to provide variety and use the freshest ingredients. 
            All meals are prepared fresh and never frozen.
          </p>
        </div>
      </div>
    </main>
  );
}
