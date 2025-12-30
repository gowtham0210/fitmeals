import { useState } from 'react';
import { Check, CreditCard, MapPin, Calendar, Shield } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

export function Checkout() {
  const [selectedPlan, setSelectedPlan] = useState('muscle-pro');
  const [deliveryFrequency, setDeliveryFrequency] = useState<'weekly' | 'daily'>('weekly');

  const plans = [
    { id: 'muscle-starter', name: 'Muscle Gain Starter', price: 89 },
    { id: 'muscle-pro', name: 'Muscle Gain Pro', price: 129 },
    { id: 'loss-standard', name: 'Fat Loss Standard', price: 79 },
    { id: 'loss-accelerated', name: 'Fat Loss Accelerated', price: 109 },
    { id: 'maintain-standard', name: 'Maintenance Standard', price: 84 },
    { id: 'maintain-premium', name: 'Maintenance Premium', price: 119 },
  ];

  const currentPlan = plans.find(p => p.id === selectedPlan);
  const subtotal = currentPlan?.price || 0;
  const deliveryFee = 0; // Free delivery
  const total = subtotal + deliveryFee;

  return (
    <main className="py-16 bg-muted min-h-screen">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="mb-4">Complete Your Order</h1>
          <p className="text-lg text-secondary/70">
            You're one step away from transforming your nutrition
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Plan Selection */}
            <Card>
              <h2 className="mb-4">Select Your Plan</h2>
              
              <div className="space-y-3">
                {plans.map((plan) => (
                  <label
                    key={plan.id}
                    className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-colors ${
                      selectedPlan === plan.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="plan"
                        value={plan.id}
                        checked={selectedPlan === plan.id}
                        onChange={(e) => setSelectedPlan(e.target.value)}
                        className="w-5 h-5 text-primary"
                        aria-label={plan.name}
                      />
                      <span className="font-medium">{plan.name}</span>
                    </div>
                    <span className="font-bold text-primary">${plan.price}/week</span>
                  </label>
                ))}
              </div>
            </Card>

            {/* Delivery Frequency */}
            <Card>
              <h2 className="mb-4">Delivery Frequency</h2>
              
              <div className="grid grid-cols-2 gap-4">
                <label
                  className={`flex flex-col p-4 rounded-xl border-2 cursor-pointer transition-colors ${
                    deliveryFrequency === 'weekly'
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <input
                    type="radio"
                    name="frequency"
                    value="weekly"
                    checked={deliveryFrequency === 'weekly'}
                    onChange={() => setDeliveryFrequency('weekly')}
                    className="sr-only"
                    aria-label="Weekly delivery"
                  />
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="text-primary" size={20} aria-hidden="true" />
                    <span className="font-medium">Weekly</span>
                  </div>
                  <span className="text-sm text-secondary/70">Delivered every Sunday</span>
                </label>

                <label
                  className={`flex flex-col p-4 rounded-xl border-2 cursor-pointer transition-colors ${
                    deliveryFrequency === 'daily'
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <input
                    type="radio"
                    name="frequency"
                    value="daily"
                    checked={deliveryFrequency === 'daily'}
                    onChange={() => setDeliveryFrequency('daily')}
                    className="sr-only"
                    aria-label="Daily delivery"
                  />
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="text-primary" size={20} aria-hidden="true" />
                    <span className="font-medium">Daily</span>
                  </div>
                  <span className="text-sm text-secondary/70">Fresh each morning</span>
                </label>
              </div>
            </Card>

            {/* Delivery Address */}
            <Card>
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="text-primary" size={24} aria-hidden="true" />
                <h2>Delivery Address</h2>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="address" className="block text-sm font-medium mb-2">
                    Street Address
                  </label>
                  <input
                    type="text"
                    id="address"
                    className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                    placeholder="123 Main Street"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="city" className="block text-sm font-medium mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      id="city"
                      className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                      placeholder="Los Angeles"
                    />
                  </div>
                  <div>
                    <label htmlFor="zip" className="block text-sm font-medium mb-2">
                      ZIP Code
                    </label>
                    <input
                      type="text"
                      id="zip"
                      className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                      placeholder="90001"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>
            </Card>

            {/* Payment */}
            <Card>
              <div className="flex items-center gap-2 mb-4">
                <CreditCard className="text-primary" size={24} aria-hidden="true" />
                <h2>Payment Information</h2>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label htmlFor="cardNumber" className="block text-sm font-medium mb-2">
                    Card Number
                  </label>
                  <input
                    type="text"
                    id="cardNumber"
                    className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                    placeholder="1234 5678 9012 3456"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="expiry" className="block text-sm font-medium mb-2">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      id="expiry"
                      className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                      placeholder="MM/YY"
                    />
                  </div>
                  <div>
                    <label htmlFor="cvv" className="block text-sm font-medium mb-2">
                      CVV
                    </label>
                    <input
                      type="text"
                      id="cvv"
                      className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                      placeholder="123"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 text-sm text-secondary/70">
                <Shield className="text-primary" size={16} aria-hidden="true" />
                <span>Your payment information is encrypted and secure</span>
              </div>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <h2 className="mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6 pb-6 border-b border-border">
                <div className="flex justify-between">
                  <span className="text-secondary/70">Plan</span>
                  <span className="font-medium">{currentPlan?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary/70">Delivery</span>
                  <span className="font-medium capitalize">{deliveryFrequency}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary/70">Subtotal</span>
                  <span className="font-medium">${subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary/70">Delivery Fee</span>
                  <span className="font-medium text-primary">FREE</span>
                </div>
              </div>

              <div className="flex justify-between items-baseline mb-6">
                <span className="text-lg font-medium">Total</span>
                <div className="text-right">
                  <div className="text-3xl font-bold text-primary">${total}</div>
                  <div className="text-sm text-secondary/70">/week</div>
                </div>
              </div>

              <Button className="w-full mb-4" size="large">
                Complete Order
              </Button>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-secondary/70">
                  <Check className="text-primary flex-shrink-0" size={16} aria-hidden="true" />
                  <span>No commitment required</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-secondary/70">
                  <Check className="text-primary flex-shrink-0" size={16} aria-hidden="true" />
                  <span>Cancel or pause anytime</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-secondary/70">
                  <Check className="text-primary flex-shrink-0" size={16} aria-hidden="true" />
                  <span>100% satisfaction guarantee</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}
