import {Layers, Scan, Cpu, Boxes} from 'lucide-react';

export default function StatisticsSection() {
  const stats = [
    {
      value: '3',
      label: 'Integrated Modalities',
      sublabel: 'T1 MRI · AV45 PET · Clinical',
      icon: Layers,
    },
    {
      value: '128³',
      label: 'Isotropic Voxel Grid',
      sublabel: '2.0mm Resampled Space',
      icon: Scan,
    },
    {
      value: '14.8M',
      label: 'Model Parameters',
      sublabel: 'Audited Frozen Checkpoint',
      icon: Cpu,
    },
    {
      value: '3',
      label: 'Prediction Classes',
      sublabel: 'CN  |  MCI  |  AD',
      icon: Boxes,
    },
  ];

  return (
    <section className="relative z-30 px-6 lg:px-12 -mt-12 sm:-mt-16">
      <div className="max-w-[1400px] mx-auto">
        <div className="bg-[#F3F8FF] rounded-2xl sm:rounded-3xl border border-[#CBDDF5] shadow-2xl shadow-[#06152F]/25 p-8 lg:p-10 text-[#10264A]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x divide-[#CBDDF5]">
            
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className={`flex items-center gap-5 ${
                    idx === 0 ? 'lg:pr-8' : idx === 3 ? 'lg:pl-8' : 'lg:px-8'
                  }`}
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#E2EEFE] border border-[#BFD9FC] flex items-center justify-center text-[#078BFF] shrink-0 shadow-sm">
                    <Icon size={26} strokeWidth={1.8} />
                  </div>
                  <div>
                    <div className="text-3xl lg:text-4xl font-extrabold text-[#0B2B55] tracking-tight font-mono">
                      {stat.value}
                    </div>
                    <div className="text-xs font-bold text-[#078BFF] uppercase tracking-wider mt-0.5">
                      {stat.label}
                    </div>
                    <div className="text-xs text-[#64748B] font-medium mt-0.5">
                      {stat.sublabel}
                    </div>
                  </div>
                </div>
              );
            })}

          </div>
        </div>
      </div>
    </section>
  );
}

