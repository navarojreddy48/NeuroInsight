export default function ClassificationSection() {
  const classes = [
    {
      code: 'CN',
      title: 'Cognitively Normal',
      desc: 'Represents the cognitively normal classification.',
      details: 'Preserved cortical volume, absence of pathological atrophy, and non-elevated amyloid retention.',
      badge: 'Normal Baseline',
      colorTheme: 'blue',
      borderColor: 'border-[#078BFF]/30 hover:border-[#078BFF]',
      badgeColor: 'bg-blue-50 text-[#078BFF] border-blue-200',
      tagColor: 'text-[#078BFF]',
      // Visual: Blue brain illustration SVG
      brainVisual: (
        <svg viewBox="0 0 120 100" className="w-24 h-20 mx-auto" fill="none">
          <path
            d="M60 15 C40 15 25 28 22 48 C20 62 28 75 42 82 C48 85 54 88 60 88 C66 88 72 85 78 82 C92 75 100 62 98 48 C95 28 80 15 60 15 Z"
            fill="#E2EEFE"
            stroke="#078BFF"
            strokeWidth="2"
          />
          <path d="M60 18 Q58 50 60 84" stroke="#078BFF" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M38 42 C45 38 52 45 60 40 C68 45 75 38 82 42" stroke="#078BFF" strokeWidth="1.5" />
          <path d="M35 60 C44 58 52 65 60 62 C68 65 76 58 85 60" stroke="#078BFF" strokeWidth="1.5" />
          <circle cx="60" cy="25" r="3" fill="#078BFF" />
          <circle cx="45" cy="48" r="2.5" fill="#078BFF" />
          <circle cx="75" cy="48" r="2.5" fill="#078BFF" />
          <circle cx="60" cy="72" r="3" fill="#078BFF" />
        </svg>
      ),
    },
    {
      code: 'MCI',
      title: 'Mild Cognitive Impairment',
      desc: 'Represents the mild cognitive impairment classification.',
      details: 'Early measurable objective decline, subtle medial temporal changes, and variable amyloid binding.',
      badge: 'Early Prodromal',
      colorTheme: 'cyan',
      borderColor: 'border-[#08D9F2]/40 hover:border-[#08D9F2]',
      badgeColor: 'bg-cyan-50 text-[#08D9F2] border-cyan-200',
      tagColor: 'text-[#08D9F2]',
      // Visual: Cyan and purple brain illustration SVG
      brainVisual: (
        <svg viewBox="0 0 120 100" className="w-24 h-20 mx-auto" fill="none">
          <defs>
            <linearGradient id="cyanPurpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#08D9F2" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <path
            d="M60 15 C40 15 25 28 22 48 C20 62 28 75 42 82 C48 85 54 88 60 88 C66 88 72 85 78 82 C92 75 100 62 98 48 C95 28 80 15 60 15 Z"
            fill="#F3E8FF"
            stroke="url(#cyanPurpleGrad)"
            strokeWidth="2.2"
          />
          <path d="M60 18 Q58 50 60 84" stroke="#8B5CF6" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M38 42 C45 38 52 45 60 40 C68 45 75 38 82 42" stroke="#08D9F2" strokeWidth="1.8" />
          <path d="M35 60 C44 58 52 65 60 62 C68 65 76 58 85 60" stroke="#8B5CF6" strokeWidth="1.8" />
          <circle cx="60" cy="25" r="3.5" fill="#08D9F2" />
          <circle cx="45" cy="48" r="3" fill="#8B5CF6" />
          <circle cx="75" cy="48" r="3" fill="#08D9F2" />
          <circle cx="60" cy="72" r="3.5" fill="#8B5CF6" />
        </svg>
      ),
    },
    {
      code: 'AD',
      title: "Alzheimer's Disease",
      desc: "Represents the Alzheimer's disease classification.",
      details: 'Marked progressive cortical atrophy, hippocampal shrinkage, and elevated tracer accumulation.',
      badge: 'Pathological Stage',
      colorTheme: 'purple',
      borderColor: 'border-[#8B5CF6]/40 hover:border-[#8B5CF6]',
      badgeColor: 'bg-purple-50 text-[#8B5CF6] border-purple-200',
      tagColor: 'text-[#8B5CF6]',
      // Visual: Purple brain illustration SVG
      brainVisual: (
        <svg viewBox="0 0 120 100" className="w-24 h-20 mx-auto" fill="none">
          <path
            d="M60 15 C40 15 25 28 22 48 C20 62 28 75 42 82 C48 85 54 88 60 88 C66 88 72 85 78 82 C92 75 100 62 98 48 C95 28 80 15 60 15 Z"
            fill="#FAF5FF"
            stroke="#8B5CF6"
            strokeWidth="2.2"
          />
          <path d="M60 18 Q58 50 60 84" stroke="#8B5CF6" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M38 42 C45 38 52 45 60 40 C68 45 75 38 82 42" stroke="#8B5CF6" strokeWidth="2" />
          <path d="M35 60 C44 58 52 65 60 62 C68 65 76 58 85 60" stroke="#8B5CF6" strokeWidth="2" />
          <circle cx="60" cy="25" r="3.5" fill="#8B5CF6" />
          <circle cx="45" cy="48" r="3.5" fill="#8B5CF6" />
          <circle cx="75" cy="48" r="3.5" fill="#8B5CF6" />
          <circle cx="60" cy="72" r="4" fill="#8B5CF6" />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-[#F3F8FF] py-24 sm:py-32 px-6 lg:px-12 text-[#10264A] border-t border-[#CBDDF5]">
      <div className="max-w-[1400px] mx-auto space-y-16">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-[#078BFF]" />
            <span>Target Diagnostic Spectrum</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-[#0B2B55] tracking-tight">
            Three Classes. One Intelligent Platform.
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] font-normal leading-relaxed">
            The multimodal models are trained and validated across a balanced 300-subject cohort spanning three primary stages of the cognitive health continuum.
          </p>
        </div>

        {/* 3 Visually Consistent Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {classes.map((cls) => (
            <div
              key={cls.code}
              className={`bg-white rounded-3xl p-8 border ${cls.borderColor} shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group`}
            >
              <div>
                {/* Visual Brain Illustration */}
                <div className="py-4 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  {cls.brainVisual}
                </div>

                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-3xl font-extrabold text-[#0B2B55]">
                    {cls.code}
                  </span>
                  <span className={`text-[11px] font-bold px-3 py-1 rounded-full border ${cls.badgeColor}`}>
                    {cls.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#0B2B55] mb-2">
                  {cls.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#10264A] font-medium leading-relaxed mb-3">
                  {cls.desc}
                </p>

                <p className="text-xs text-[#64748B] leading-relaxed">
                  {cls.details}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
                <span className="text-slate-500">Research Class Target</span>
                <span className={cls.tagColor}>100 Subject Cohort</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

