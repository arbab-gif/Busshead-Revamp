import { ReactNode } from 'react';
import StatusBar from './StatusBar';
import TopNav from './TopNav';

interface ScreenShellProps {
  children: ReactNode;
  footer?: ReactNode;
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  step?: ReactNode;
}

export default function ScreenShell({ children, footer, title, showBack, onBack, step }: ScreenShellProps) {
  return (
    <div className="flex flex-col h-full bg-surface">
      <StatusBar />
      {showBack && <TopNav title={title} onBack={onBack} />}
      <div className="flex-1 overflow-y-auto no-scrollbar px-6 pt-2 pb-6">
        {!showBack && step && <div className="mb-4 mt-2">{step}</div>}
        {children}
      </div>
      {footer && <div className="px-6 pb-8 pt-3 shrink-0 space-y-3">{footer}</div>}
    </div>
  );
}
