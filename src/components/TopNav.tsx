import { useNavigate } from 'react-router-dom';

export default function TopNav({ title, onBack }: { title?: string; onBack?: () => void }) {
  const navigate = useNavigate();
  return (
    <div className="relative h-14 flex items-center px-2 shrink-0">
      <button
        type="button"
        onClick={onBack ?? (() => navigate(-1))}
        aria-label="Back"
        className="h-9 w-9 rounded-full flex items-center justify-center text-content hover:bg-subtle transition-colors active:scale-90"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      {title && (
        <span className="absolute left-1/2 -translate-x-1/2 text-[15px] font-semibold text-content">{title}</span>
      )}
    </div>
  );
}
