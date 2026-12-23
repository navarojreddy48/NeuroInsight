interface PredictionHeaderProps {
  engineReady?: boolean;
  engineChecking?: boolean;
}

export default function PredictionHeader({}: PredictionHeaderProps) {
  return (
    <div className="px-1 pt-4 pb-3 space-y-3">
      <h1 className="display text-4xl sm:text-5xl">Brain Analysis &amp; Prediction</h1>
      <p className="text-ink-2 max-w-2xl leading-relaxed">Add an MRI, an amyloid PET and the clinical scores. The result shows the closest group and what moved it.</p>
    </div>
  );
}
