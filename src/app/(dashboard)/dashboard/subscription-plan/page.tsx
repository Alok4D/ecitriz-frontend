"use client";

import React, { useState } from "react";
import { Plus, DollarSign } from "lucide-react";
import { useRouter } from "next/navigation";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
export default function SubscriptionPlanDashboard() {

  const router = useRouter();
  const [activeTab, setActiveTab] = useState('monthly');
  const [showNewPlanForm, setShowNewPlanForm] = useState(false);
  const [newPlanFacilities, setNewPlanFacilities] = useState(['', '', '']);
  
  const [monthlyPlans, setMonthlyPlans] = useState([
    {
      title: 'Basic',
      price: '0',
      facilities: ['Access to AI-powered contradiction', 'Explore basic TRIZ principles', 'Create Unlimited contradiction'],
      highlight: false
    },
    {
      title: 'Standard Plan',
      price: '12',
      facilities: ['All Basic Features', 'Create new project', 'Create Unlimited contradiction', 'Save project for further research', 'Can edit project anytime you want', 'Training & consultation', 'Advanced analytics & reporting'],
      mostPopular: true
    }
  ]);
  
  const [yearlyPlans, setYearlyPlans] = useState([
    {
      title: 'Pro',
      price: '399',
      facilities: ['All Standard features', 'Buy once for a year', 'Get special discount on yearly plan'],
      highlight: false
    },
    {
      title: 'Premium',
      price: '599',
      facilities: ['All Pro features', 'Priority support', 'Advanced analytics', 'Custom integrations'],
      mostPopular: true
    }
  ]);

  const handleFacilityChange = (planIndex: number, facilityIndex: number, value: string) => {
    const newPlans = [...monthlyPlans];
    newPlans[planIndex].facilities[facilityIndex] = value;
    setMonthlyPlans(newPlans);
  };

  const handleAddFeature = (planIndex: number) => {
    const newPlans = [...monthlyPlans];
    newPlans[planIndex].facilities.push('');
    setMonthlyPlans(newPlans);
  };

  const handleYearlyFacilityChange = (planIndex: number, facilityIndex: number, value: string) => {
    const newPlans = [...yearlyPlans];
    newPlans[planIndex].facilities[facilityIndex] = value;
    setYearlyPlans(newPlans);
  };

  const handleAddYearlyFeature = (planIndex: number) => {
    const newPlans = [...yearlyPlans];
    newPlans[planIndex].facilities.push('');
    setYearlyPlans(newPlans);
  };

  const handleAddNewPlan = () => {
    setShowNewPlanForm(true);

    // navigate to new plan page
      if (activeTab === 'monthly') {
    router.push('/dashboard/subscription-plan/monthly-subscription');
  } else {
    router.push('/dashboard/subscription-plan/yearly-subscription');
  }
  };

  const handleAddNewPlanFeature = () => {
    setNewPlanFacilities(prev => [...prev, '']);
  };

  const handleNewPlanFacilityChange = (index: number, value: string) => {
    const newFacilities = [...newPlanFacilities];
    newFacilities[index] = value;
    setNewPlanFacilities(newFacilities);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm p-8">
        <h1 className="text-2xl font-semibold mb-8">Subscription plan</h1>

        {/* Custom Tabs */}
        <div className="flex border-b border-gray-200 mb-8">
          <button
            onClick={() => setActiveTab('monthly')}
            className={`px-6 py-3 text-base font-medium transition-colors relative ${
              activeTab === 'monthly'
                ? 'text-orange-500'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Monthly Subscription
            {activeTab === 'monthly' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('yearly')}
            className={`px-6 py-3 text-base font-medium transition-colors relative ${
              activeTab === 'yearly'
                ? 'text-orange-500'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Yearly Subscription
            {activeTab === 'yearly' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500" />
            )}
          </button>
        </div>

        {/* Monthly Subscription Forms */}
        {activeTab === 'monthly' && (
          <React.Fragment>
            {monthlyPlans.map((plan, planIndex) => (
              <div key={planIndex} className={planIndex > 0 ? 'mt-8 pt-8 border-t border-gray-200' : ''}>
                <div className="space-y-6">
                  {/* Plan Title */}
                  <div>
                    <Label className="text-sm font-medium text-gray-700 mb-2 block">
                      Plan Title
                    </Label>
                    <Input
                      value={plan.title}
                      onChange={(e) => {
                        const newPlans = [...monthlyPlans];
                        newPlans[planIndex].title = e.target.value;
                        setMonthlyPlans(newPlans);
                      }}
                      placeholder="Enter title...."
                      className="w-full"
                    />
                  </div>

                  {/* Plan Price */}
                  <div>
                    <Label className="text-sm font-medium text-gray-700 mb-2 block">
                      Plan Price
                    </Label>
                    <div className="flex">
                      <div className="flex items-center justify-center bg-orange-500 text-white px-4 rounded-l-md">
                        <DollarSign className="w-5 h-5" />
                      </div>
                      <Input
                        value={plan.price}
                        onChange={(e) => {
                          const newPlans = [...monthlyPlans];
                          newPlans[planIndex].price = e.target.value;
                          setMonthlyPlans(newPlans);
                        }}
                        placeholder="Enter...."
                        className="rounded-l-none flex-1"
                      />
                    </div>
                  </div>

                  {/* Plan Facilities */}
                  <div className="grid grid-cols-2 gap-6">
                    {plan.facilities.map((facility, facilityIndex) => (
                      <div key={facilityIndex} className={facilityIndex >= 2 ? 'col-span-2 w-1/2' : ''}>
                        <Label className="text-sm font-medium text-gray-700 mb-2 block">
                          Plan Facilities {String(facilityIndex + 1).padStart(2, '0')}
                        </Label>
                        <Input
                          value={facility}
                          onChange={(e) => handleFacilityChange(planIndex, facilityIndex, e.target.value)}
                          placeholder="Enter....."
                        />
                      </div>
                    ))}
                  </div>

                  {/* Add More Features Button */}
                  <button 
                    onClick={() => handleAddFeature(planIndex)}
                    className="flex items-center gap-2 text-orange-500 hover:text-orange-600 transition-colors"
                  >
                    <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center">
                      <Plus className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm font-medium">Add More features</span>
                  </button>

                  {/* Toggle and Action Buttons */}
                  <div className="flex items-center justify-between pt-4">
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-3">
                        <Label className="text-sm font-medium text-gray-700">
                          {planIndex === 0 ? 'Highlight this plan' : 'Most Popular'}
                        </Label>
                        <Switch
                          checked={planIndex === 0 ? plan.highlight : plan.mostPopular}
                          onCheckedChange={(checked) => {
                            const newPlans = [...monthlyPlans];
                            if (planIndex === 0) {
                              newPlans[planIndex].highlight = checked;
                            } else {
                              newPlans[planIndex].mostPopular = checked;
                            }
                            setMonthlyPlans(newPlans);
                          }}
                        />
                      </div>
                      
                      {planIndex === 0 && (
                      <button 
  onClick={handleAddNewPlan}
  className="flex items-center gap-2 text-orange-500 hover:text-orange-600 transition-colors"
>
  <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center">
    <Plus className="w-4 h-4 text-white" />
  </div>
  <span className="text-sm font-medium">Add new plan</span>
</button>

                      )}
                    </div>

                    <div className="flex gap-3">
                      <Button variant="outline" className="px-6">
                        Cancel
                      </Button>
                      <Button className="px-6 bg-orange-500 hover:bg-orange-600 text-white">
                        Save Changes
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </React.Fragment>
        )}

        {/* Yearly Subscription Forms */}
        {activeTab === 'yearly' && (
          <React.Fragment>
            {yearlyPlans.map((plan, planIndex) => (
              <div key={planIndex} className={planIndex > 0 ? 'mt-8 pt-8 border-t border-gray-200' : ''}>
                <div className="space-y-6">
                  {/* Plan Title */}
                  <div>
                    <Label className="text-sm font-medium text-gray-700 mb-2 block">
                      Plan Title
                    </Label>
                    <Input
                      value={plan.title}
                      onChange={(e) => {
                        const newPlans = [...yearlyPlans];
                        newPlans[planIndex].title = e.target.value;
                        setYearlyPlans(newPlans);
                      }}
                      placeholder="Enter title...."
                      className="w-full"
                    />
                  </div>

                  {/* Plan Price */}
                  <div>
                    <Label className="text-sm font-medium text-gray-700 mb-2 block">
                      Plan Price
                    </Label>
                    <div className="flex">
                      <div className="flex items-center justify-center bg-orange-500 text-white px-4 rounded-l-md">
                        <DollarSign className="w-5 h-5" />
                      </div>
                      <Input
                        value={plan.price}
                        onChange={(e) => {
                          const newPlans = [...yearlyPlans];
                          newPlans[planIndex].price = e.target.value;
                          setYearlyPlans(newPlans);
                        }}
                        placeholder="Enter...."
                        className="rounded-l-none flex-1"
                      />
                    </div>
                  </div>

                  {/* Plan Facilities */}
                  <div className="grid grid-cols-2 gap-6">
                    {plan.facilities.map((facility, facilityIndex) => (
                      <div key={facilityIndex} className={facilityIndex >= 2 ? 'col-span-2 w-1/2' : ''}>
                        <Label className="text-sm font-medium text-gray-700 mb-2 block">
                          Plan Facilities {String(facilityIndex + 1).padStart(2, '0')}
                        </Label>
                        <Input
                          value={facility}
                          onChange={(e) => handleYearlyFacilityChange(planIndex, facilityIndex, e.target.value)}
                          placeholder="Enter....."
                        />
                      </div>
                    ))}
                  </div>

                  {/* Add More Features Button */}
                  <button 
                    onClick={() => handleAddYearlyFeature(planIndex)}
                    className="flex items-center gap-2 text-orange-500 hover:text-orange-600 transition-colors"
                  >
                    <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center">
                      <Plus className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm font-medium">Add More features</span>
                  </button>

                  {/* Toggle and Action Buttons */}
                  <div className="flex items-center justify-between pt-4">
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-3">
                        <Label className="text-sm font-medium text-gray-700">
                          {planIndex === 0 ? 'Highlight this plan' : 'Most Popular'}
                        </Label>
                        <Switch
                          checked={planIndex === 0 ? plan.highlight : plan.mostPopular}
                          onCheckedChange={(checked) => {
                            const newPlans = [...yearlyPlans];
                            if (planIndex === 0) {
                              newPlans[planIndex].highlight = checked;
                            } else {
                              newPlans[planIndex].mostPopular = checked;
                            }
                            setYearlyPlans(newPlans);
                          }}
                        />
                      </div>
                      
                      {planIndex === 0 && (
                        <button 
                          onClick={handleAddNewPlan}
                          className="flex items-center gap-2 text-orange-500 hover:text-orange-600 transition-colors"
                        >
                          <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center">
                            <Plus className="w-4 h-4 text-white" />
                          </div>
                          <span className="text-sm font-medium">Add new plan</span>
                        </button>
                      )}
                    </div>

                    <div className="flex gap-3">
                      <Button variant="outline" className="px-6">
                        Cancel
                      </Button>
                      <Button className="px-6 bg-orange-500 hover:bg-orange-600 text-white">
                        Save Changes
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </React.Fragment>
        )}

        {/* New Plan Form - Shows when Add new plan is clicked */}
        {showNewPlanForm && (
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h2 className="text-xl font-semibold mb-6">New Plan</h2>
            <div className="space-y-6">
              {/* Plan Title */}
              <div>
                <Label className="text-sm font-medium text-gray-700 mb-2 block">
                  Plan Title
                </Label>
                <Input placeholder="Enter title...." className="w-full" />
              </div>

              {/* Plan Price */}
              <div>
                <Label className="text-sm font-medium text-gray-700 mb-2 block">
                  Plan Price
                </Label>
                <div className="flex">
                  <div className="flex items-center justify-center bg-orange-500 text-white px-4 rounded-l-md">
                    <DollarSign className="w-5 h-5" />
                  </div>
                  <Input placeholder="Enter...." className="rounded-l-none flex-1" />
                </div>
              </div>

              {/* Plan Facilities */}
              <div className="grid grid-cols-2 gap-6">
                {newPlanFacilities.map((facility, index) => (
                  <div key={index} className={index >= 2 ? 'col-span-2 w-1/2' : ''}>
                    <Label className="text-sm font-medium text-gray-700 mb-2 block">
                      Plan Facilities {String(index + 1).padStart(2, '0')}
                    </Label>
                    <Input 
                      placeholder="Enter....."
                      value={facility}
                      onChange={(e) => handleNewPlanFacilityChange(index, e.target.value)}
                    />
                  </div>
                ))}
              </div>

              {/* Add More Features Button */}
              <button 
                onClick={handleAddNewPlanFeature}
                className="flex items-center gap-2 text-orange-500 hover:text-orange-600 transition-colors"
              >
                <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center">
                  <Plus className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm font-medium">Add More features</span>
              </button>

              {/* Most Popular Toggle and Action Buttons */}
              <div className="flex items-center justify-between pt-4">
                <div className="flex items-center gap-3">
                  <Label className="text-sm font-medium text-gray-700">
                    Most Popular
                  </Label>
                  <Switch />
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setShowNewPlanForm(false);
                      setNewPlanFacilities(['', '', '']);
                    }}
                    className="px-6"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={() => {
                      console.log('Saving new plan');
                      setShowNewPlanForm(false);
                      setNewPlanFacilities(['', '', '']);
                    }}
                    className="px-6 bg-orange-500 hover:bg-orange-600 text-white"
                  >
                    Save Changes
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Current Plans Section */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <div className="flex items-start gap-4">
            <div className="bg-orange-50 p-3 rounded-lg">
              <div className="w-8 h-8 text-orange-500">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="7" height="7" />
                  <rect x="14" y="3" width="7" height="7" />
                  <rect x="14" y="14" width="7" height="7" />
                  <rect x="3" y="14" width="7" height="7" />
                </svg>
              </div>
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-700 mb-1">Current Plans</div>
              <div className="text-3xl font-bold text-gray-900">3</div>
            </div>
            <div className="space-y-1">
              <div className="text-sm text-gray-600">Free Plan — $00.00 (Monthly)</div>
              <div className="text-sm text-gray-600">Standard Plan — $12.00 (Monthly)</div>
              <div className="text-sm text-gray-600">Pro Plan — $12.00 (Monthly)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
