"use client";

import { useState } from "react";
import { Plus, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import { Switch } from "@/components/ui/switch";

export default function YearlySubscription() {
  
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    facilities: ["", "", ""],
    highlight: false,
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFacilityChange = (index: number, value: string) => {
    const newFacilities = [...formData.facilities];
    newFacilities[index] = value;
    setFormData((prev) => ({ ...prev, facilities: newFacilities }));
  };

  const handleAddFeature = () => {
    setFormData((prev) => ({
      ...prev,
      facilities: [...prev.facilities, ""],
    }));
  };

  const handleCancel = () => {
    setFormData({
      title: "",
      price: "",
      facilities: ["", "", ""],
      highlight: false,
    });

    // back to previous page
    router.back();
  };

  const handleSave = () => {
    console.log("Saving plan:", formData);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm p-8">
        <h1 className="text-2xl font-semibold mb-8">Subscription plan</h1>

        {/* Section Title */}
        <div className="mb-8">
          <h2 className="text-xl font-medium text-orange-500 text-center pb-3 border-b-2 border-orange-500">
            Yearly Subscription
          </h2>
        </div>

        {/* Form */}
        <div className="space-y-6">
          {/* Plan Title */}
          <div>
            <Label
              htmlFor="planTitle"
              className="text-sm font-medium text-gray-700 mb-2 block"
            >
              Plan Title
            </Label>
            <Input
              id="planTitle"
              value={formData.title}
              onChange={(e) => handleInputChange("title", e.target.value)}
              placeholder="Enter title...."
              className="w-full h-12"
            />
          </div>

          {/* Plan Price */}
          <div>
            <Label
              htmlFor="planPrice"
              className="text-sm font-medium text-gray-700 mb-2 block"
            >
              Plan Price
            </Label>
            <div className="flex">
              <div className="flex items-center justify-center bg-orange-500 text-white px-4 rounded-l-md">
                <DollarSign className="w-5 h-5" />
              </div>
              <Input
                id="planPrice"
                value={formData.price}
                onChange={(e) => handleInputChange("price", e.target.value)}
                placeholder="Enter...."
                className="rounded-l-none flex-1 h-12"
              />
            </div>
          </div>

          {/* Plan Facilities */}
          <div className="grid grid-cols-2 gap-6">
            {formData.facilities.map((facility, index) => (
              <div key={index} className={index >= 2 ? "col-span-2 w-1/2" : ""}>
                <Label
                  htmlFor={`facility${index}`}
                  className="text-sm font-medium text-gray-700 mb-2 block"
                >
                  Plan Facilities {String(index + 1).padStart(2, "0")}
                </Label>
                <Input
                  id={`facility${index}`}
                  value={facility}
                  onChange={(e) => handleFacilityChange(index, e.target.value)}
                  placeholder="Enter....."
                  className="h-12"
                />
              </div>
            ))}
          </div>

          {/* Add More Features Button */}
          <button
            onClick={handleAddFeature}
            className="flex items-center gap-2 text-orange-500 hover:text-orange-600 transition-colors"
          >
            <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center">
              <Plus className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-medium">Add More features</span>
          </button>

          {/* Highlight Toggle and Action Buttons */}
          <div className="flex items-center justify-between pt-4">
            <div className="flex items-center gap-3">
              <Label
                htmlFor="highlight"
                className="text-sm font-medium text-gray-700"
              >
                Highlight this plan
              </Label>
              <Switch
                id="highlight"
                checked={formData.highlight}
                onCheckedChange={(checked) =>
                  handleInputChange("highlight", checked)
                }
              />
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={handleCancel}
                className="px-8 h-11"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSave}
                className="px-8 h-11 bg-orange-500 hover:bg-orange-600 text-white"
              >
                Save This New Plan
              </Button>
            </div>
          </div>
        </div>

        {/* Current Plans Section */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex items-start gap-6">
            <div className="bg-orange-50 p-4 rounded-lg">
              <div className="w-10 h-10 text-orange-500">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="3" width="7" height="7" />
                  <rect x="14" y="3" width="7" height="7" />
                  <rect x="14" y="14" width="7" height="7" />
                  <rect x="3" y="14" width="7" height="7" />
                </svg>
              </div>
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-600 mb-1">
                Current Plans
              </div>
              <div className="text-4xl font-bold text-gray-900">3</div>
            </div>
            <div className="space-y-1.5">
              <div className="text-sm text-gray-600">
                Free Plan — $00.00 (Monthly)
              </div>
              <div className="text-sm text-gray-600">
                Standard Plan — $12.00 (Monthly)
              </div>
              <div className="text-sm text-gray-600">
                Pro Plan — $12.00 (Monthly)
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
