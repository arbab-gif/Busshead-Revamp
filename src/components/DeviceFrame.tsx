import { ReactNode } from 'react';

export default function DeviceFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-canvas p-0 sm:p-8">
      <div
        className="relative w-full sm:w-[390px] h-[100dvh] sm:h-[844px] sm:rounded-[44px] overflow-hidden bg-surface sm:shadow-lg sm:border sm:border-default flex flex-col"
      >
        {children}
      </div>
    </div>
  );
}
