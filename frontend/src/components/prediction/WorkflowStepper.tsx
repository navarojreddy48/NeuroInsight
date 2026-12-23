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
    <div className="glass px-6 py-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 max-w-4xl mx-auto xl:flex xl:items-center xl:justify-between xl:gap-4">
        {steps.map((step, index) => {
          const isActive = currentStep === step.number;
          const isDone = currentStep > step.number;

          return (
            <div key={step.number} className="flex items-center gap-4 shrink-0">
              {/* Step Pill */}
              <div className="flex items-center gap-3 relative pb-1">
                {/* Step Circle */}
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center font-semibold text-[0.8125rem] shrink-0 transition-all ${
                    isActive || isDone
                      ? 'bg-accent text-white'
                      : 'bg-ink/6 text-ink-3 border border-line'
                  }`}
                >
                  {step.number}
                </div>

                {/* Step Text */}
                <span
                  className={`text-[0.8125rem] sm:text-sm font-semibold whitespace-nowrap ${
                    isActive ? 'text-ink' : isDone ? 'text-ink-2' : 'text-ink-3'
                  }`}
                >
                  {step.label}
                </span>

                {/* Active Underline Bar */}
                {isActive && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent rounded-full" />
                )}
              </div>

              {/* Chevron separator if not last */}
              {index < steps.length - 1 && (
                <ChevronRight size={16} className="hidden xl:block text-slate-300 shrink-0 ml-2" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
