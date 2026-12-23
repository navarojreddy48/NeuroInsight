import {createPortal} from 'react-dom';
import {X, ZoomIn, Download} from 'lucide-react';

interface ImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  imageUrl?: string;
}

export default function ImageModal({
  isOpen,
  onClose,
  title,
  subtitle,
  imageUrl,
}: ImageModalProps) {
  if (!isOpen) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="glass glass-solid max-w-4xl w-full p-6 relative flex flex-col space-y-4 max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-line">
          <div>
            <h3 className="text-lg font-semibold">{title}</h3>
            {subtitle && <p className="text-[0.8125rem] text-ink-3">{subtitle}</p>}
          </div>

          <div className="flex items-center gap-2">
            {imageUrl && (
              <a
                href={imageUrl}
                download
                className="p-2 text-ink-3 hover:text-ink rounded-full hover:bg-ink/8 transition-colors"
                title="Download full resolution artifact"
              >
                <Download size={18} />
              </a>
            )}
            <button
              onClick={onClose}
              className="p-2 text-ink-3 hover:text-ink rounded-full hover:bg-ink/8 transition-colors"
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
            <div className="text-center text-slate-300 text-[0.8125rem] py-12">
              Imaging artifact preview unavailable
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="flex items-center justify-between text-[0.8125rem] text-ink-3 pt-2 border-t border-line">
          <span className="flex items-center gap-1.5">
            <ZoomIn size={14} /> High-Fidelity Medical Voxel Reconstruction
          </span>
          <button
            onClick={onClose}
            className="btn btn-primary"
          >
            Close View
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
