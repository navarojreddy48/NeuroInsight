import {ChevronRight} from 'lucide-react';

interface WorkflowStepperProps {
  currentStep: number; // 1: Upload Images, 2: Enter Clinical Data, 3: Run Prediction, 4: View Results
  hasImages?: boolean;
  hasClinical?: boolean;
}

export default function WorkflowStepper({currentStep}: WorkflowStepperProps) {
  const steps = [
    {number: 1, label: 'Upload Images'},
    {number: 2, label: 'Enter Clinical Data'},
    {number: 3, label: 'Run Prediction'},
    {number: 4, label: 'View Results'},
  ];

  return (
    <div className="bg-white rounded-2xl border border-[#DFE9F5] px-6 py-4 shadow-xs">
      <div className="flex items-center justify-between max-w-4xl mx-auto overflow-x-auto gap-4">
        {steps.map((step, index) => {
          const isActive = currentStep === step.number;
          const isDone = currentStep > step.number;

          return (
            <div key={step.number} className="flex items-center gap-4 shrink-0">
              {/* Step Pill */}
              <div className="flex items-center gap-3 relative pb-1">
                {/* Step Circle */}
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs shrink-0 transition-all ${
                    isActive || isDone
                      ? 'bg-[#078BFF] text-white shadow-sm'
                      : 'bg-slate-100 text-slate-500 border border-slate-200'
                  }`}
                >
                  {step.number}
                </div>

                {/* Step Text */}
                <span
                  className={`text-xs sm:text-sm font-bold whitespace-nowrap ${
                    isActive ? 'text-[#06152F]' : isDone ? 'text-slate-700' : 'text-slate-500'
                  }`}
                >
                  {step.label}
                </span>

                {/* Active Underline Bar */}
                {isActive && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#078BFF] rounded-full" />
                )}
              </div>

              {/* Chevron separator if not last */}
              {index < steps.length - 1 && (
                <ChevronRight size={16} className="text-slate-300 shrink-0 ml-2" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
