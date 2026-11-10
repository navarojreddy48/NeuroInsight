import {X, ZoomIn, Download} from 'lucide-react';

interface ImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  imageUrl?: string;
  svgContent?: React.ReactNode;
}

export default function ImageModal({
  isOpen,
  onClose,
  title,
  subtitle,
  imageUrl,
  svgContent,
}: ImageModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#06152F]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-[#071A36] border border-[#0B2B55] rounded-3xl max-w-4xl w-full p-6 text-white shadow-2xl relative flex flex-col space-y-4 max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#0B2B55]">
          <div>
            <h3 className="text-lg font-extrabold text-white">{title}</h3>
            {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
          </div>

          <div className="flex items-center gap-2">
            {imageUrl && (
              <a
                href={imageUrl}
                download
                className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-[#0B2B55] transition-colors"
                title="Download full resolution artifact"
              >
                <Download size={18} />
              </a>
            )}
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-[#0B2B55] transition-colors"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Image Display Area */}
        <div className="flex-1 min-h-[350px] max-h-[65vh] bg-black rounded-2xl border border-slate-800 flex items-center justify-center overflow-auto p-4 relative group">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={title}
              className="max-h-full max-w-full object-contain rounded-lg"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center max-w-md">
              {svgContent}
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-[#0B2B55]">
          <span className="flex items-center gap-1.5">
            <ZoomIn size={14} className="text-[#08D9F2]" /> High-Fidelity Medical Voxel Reconstruction
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-[#0B2B55] hover:bg-[#078BFF] text-white text-xs font-bold transition-colors"
          >
            Close View
          </button>
        </div>
      </div>
    </div>
  );
}

