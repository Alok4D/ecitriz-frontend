import { Button } from "@/components/ui/button";
import TechIllustration from "./TechIllustration";
import { useRef, useState } from "react";

// Step 6: Trainer Code Entry
export const TrainerCode: React.FC<{ onSubmit: (code: string) => void; onSkip: () => void }> = ({ onSubmit, onSkip }) => {
  const [code, setCode] = useState<string[]>(["", "", "", "", "", ""]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = () => {
    const codeValue = code.join("");
    if (codeValue.length === 6) {
      onSubmit(codeValue);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl flex bg-white rounded-2xl shadow-2xl overflow-hidden">
        <TechIllustration />
        
        <div className="w-full lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
          <h1 className="text-4xl font-bold text-center text-orange-500 mb-4">
            Train Smarter, Not Harder
          </h1>

          <p className="text-center text-gray-600 mb-8 max-w-md mx-auto">
            Our TRIZ training programs equip you with tools to analyze, innovate, and optimize solutions in any industry. Become a systematic thinker and problem solver.
          </p>

          <div className="mb-6">
            <h2 className="text-center text-lg font-semibold text-gray-800 mb-6">
              Enter the code provided by your trainer
            </h2>

            <div className="flex justify-center gap-3 mb-6">
              {code.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => { inputRefs.current[index] = el; }}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="w-14 h-16 text-center text-2xl font-semibold border-2 border-orange-300 rounded-lg focus:border-orange-500 focus:outline-none"
                />
              ))}
            </div>
          </div>

          <div className="flex gap-4">
            <Button
              onClick={onSkip}
              className="flex-1 h-12 bg-white border-2 border-orange-500 text-orange-500 hover:bg-orange-50 font-semibold rounded-xl"
            >
              Skip
            </Button>
            <Button
              onClick={handleSubmit}
              className="flex-1 h-12 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl"
            >
              Submit
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
