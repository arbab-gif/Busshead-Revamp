export default function StepDots({ total, current }: { total: number; current: number }) {
  return (
    <div className="flex items-center justify-center gap-1.5">
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={`h-1.5 rounded-full transition-all duration-300 ${
            i === current ? 'w-5 bg-gold' : 'w-1.5 bg-subtle-active'
          }`}
        />
      ))}
    </div>
  );
}
