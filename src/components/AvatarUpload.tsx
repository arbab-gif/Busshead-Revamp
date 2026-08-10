import { useRef, useState } from 'react';

export default function AvatarUpload({ onChange }: { onChange?: (file: File | null) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handlePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    onChange?.(file);
    if (file) setPreview(URL.createObjectURL(file));
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="h-28 w-28 rounded-full bg-gold-soft border border-dashed border-brand flex items-center justify-center overflow-hidden transition-transform active:scale-95"
      >
        {preview ? (
          <img src={preview} alt="Avatar preview" className="h-full w-full object-cover" />
        ) : (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="text-brand-fg">
            <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        )}
      </button>
      <input ref={inputRef} type="file" accept="image/*" onChange={handlePick} className="hidden" />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="h-8 px-4 rounded-full border border-default text-[13px] font-medium text-content-secondary hover:bg-subtle transition-colors"
      >
        {preview ? 'Change' : 'Upload'}
      </button>
    </div>
  );
}
