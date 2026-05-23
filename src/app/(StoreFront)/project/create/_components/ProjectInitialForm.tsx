"use client";
import React, { useState } from "react";
import { Upload, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

// Step 1: Initial Project Form
export const ProjectInitialForm: React.FC<{ onNext: (data: any) => void }> = ({ onNext }) => {
  const [projectTitle, setProjectTitle] = useState("");
  const [objectType, setObjectType] = useState("Moving object");
  const [productDescription, setProductDescription] = useState("");
  const [bomStructure, setBomStructure] = useState("");
  const [technicalSpecs, setTechnicalSpecs] = useState("");
  const [productImage, setProductImage] = useState<File | null>(null);
  const [explodedImage, setExplodedImage] = useState<File | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!projectTitle || !productDescription) {
      toast.error("Please fill in required fields");
      return;
    }

    onNext({
      projectTitle,
      objectType,
      productDescription,
      bomStructure,
      technicalSpecs,
      productImage,
      explodedImage
    });
  };

  const handleFileUpload = (type: 'product' | 'exploded', e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (type === 'product') {
        setProductImage(file);
      } else {
        setExplodedImage(file);
      }
      toast.success("Image uploaded successfully");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Project Title */}
          <div className="space-y-2">
            <Label className="text-base font-medium">Project title:</Label>
            <Input
              value={projectTitle}
              onChange={(e) => setProjectTitle(e.target.value)}
              placeholder="Coffee Cup"
              className="h-12 border-orange-300 focus:border-orange-500"
              required
            />
          </div>

          {/* Object Type */}
          <div className="space-y-2">
            <Label className="text-base font-medium">Select the object type</Label>
            <div className="relative">
              <select
                value={objectType}
                onChange={(e) => setObjectType(e.target.value)}
                className="w-full h-12 px-4 border border-orange-300 rounded-md focus:border-orange-500 focus:outline-none appearance-none bg-white"
              >
                <option>Moving object</option>
                <option>Static object</option>
                <option>Process</option>
                <option>System</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            </div>
          </div>

          {/* Product Description */}
          <div className="space-y-2">
            <Label className="text-base font-medium">Describe your product in Details (AS/IS):</Label>
            <Textarea
              value={productDescription}
              onChange={(e) => setProductDescription(e.target.value)}
              placeholder="Coffee Cup"
              className="min-h-[120px] border-orange-300 focus:border-orange-500"
              required
            />
          </div>

          {/* BOM Structure */}
          <div className="space-y-2">
            <Label className="text-base font-medium">BOM for your product/ Product Structure:</Label>
            <Textarea
              value={bomStructure}
              onChange={(e) => setBomStructure(e.target.value)}
              placeholder="Coffee Cup"
              className="min-h-[120px] border-orange-300 focus:border-orange-500"
            />
          </div>

          {/* Technical Specifications */}
          <div className="space-y-2">
            <Label className="text-base font-medium">List all technical secifications of your product:</Label>
            <Textarea
              value={technicalSpecs}
              onChange={(e) => setTechnicalSpecs(e.target.value)}
              placeholder="Coffee Cup"
              className="min-h-[120px] border-orange-300 focus:border-orange-500"
            />
          </div>

          {/* Image Upload Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Product Image */}
            <div className="space-y-2">
              <Label className="text-base font-medium">Upload Photos of Your Product</Label>
              <div className="border-2 border-dashed border-orange-300 rounded-lg p-12 text-center">
                <p className="text-gray-600 mb-4">Upload a photo of your Product</p>
                <label className="cursor-pointer">
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/jpg"
                    onChange={(e) => handleFileUpload('product', e)}
                    className="hidden"
                  />
                  <div className="inline-flex items-center gap-2 px-6 py-2 border-2 border-orange-500 text-orange-500 rounded-lg hover:bg-orange-50 transition">
                    <Upload size={18} />
                    <span className="font-medium">Upload Image</span>
                  </div>
                </label>
                <p className="text-xs text-gray-500 mt-2">PNG, JPG up to 10MB</p>
                {productImage && (
                  <p className="text-sm text-green-600 mt-2">✓ {productImage.name}</p>
                )}
              </div>
            </div>

            {/* Exploded Image */}
            <div className="space-y-2">
              <Label className="text-base font-medium">Upload the exploded image of Your Product</Label>
              <div className="border-2 border-dashed border-orange-300 rounded-lg p-12 text-center">
                <p className="text-gray-600 mb-4">Upload a photo of your Product</p>
                <label className="cursor-pointer">
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/jpg"
                    onChange={(e) => handleFileUpload('exploded', e)}
                    className="hidden"
                  />
                  <div className="inline-flex items-center gap-2 px-6 py-2 border-2 border-orange-500 text-orange-500 rounded-lg hover:bg-orange-50 transition">
                    <Upload size={18} />
                    <span className="font-medium">Upload Image</span>
                  </div>
                </label>
                <p className="text-xs text-gray-500 mt-2">PNG, JPG up to 10MB</p>
                {explodedImage && (
                  <p className="text-sm text-green-600 mt-2">✓ {explodedImage.name}</p>
                )}
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full max-w-md mx-auto block h-12 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg"
          >
            Find TRIZ Principals
          </Button>
        </form>
      </div>
    </div>
  );
};