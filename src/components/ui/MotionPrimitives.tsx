import React, { useRef, useState, useEffect } from 'react';
import { motion, useSpring } from 'motion/react';
import { clampMagneticOffset, type JobStageLabel } from '../../lib/corvaneRules';

export const CORVANE_SPRING = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 30,
};

export const CORVANE_FADE = {
  duration: 0.2,
  ease: [0.22, 1, 0.36, 1] as const,
};

function useCanHoverFine(): boolean {
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setCanHover(hoverQuery.matches && !motionQuery.matches);
    update();
    hoverQuery.addEventListener?.('change', update);
    motionQuery.addEventListener?.('change', update);
    return () => {
      hoverQuery.removeEventListener?.('change', update);
      motionQuery.removeEventListener?.('change', update);
    };
  }, []);

  return canHover;
}

interface MagneticButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'md' | 'lg';
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  onClick?: (event: any) => void;
  title?: string;
  id?: string;
  'aria-label'?: string;
}

/**
 * Primary call-to-action button where only the inner label shifts up to 6px
 * toward a nearby pointer while the clickable area stays fixed.
 * Automatically disabled on touch devices and when reduced motion is preferred.
 */
export function MagneticButton({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled,
  type = 'button',
  ...rest
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const canHover = useCanHoverFine();
  const x = useSpring(0, { stiffness: 260, damping: 30 });
  const y = useSpring(0, { stiffness: 260, damping: 30 });

  useEffect(() => {
    if (!canHover || disabled) {
      x.set(0);
      y.set(0);
      return;
    }

    const handleMove = (e: PointerEvent) => {
      const btn = buttonRef.current;
      if (!btn || e.pointerType !== 'mouse') return;
      const rect = btn.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const radius = Math.max(rect.width, rect.height) * 0.75 + 24;
      const offset = clampMagneticOffset(e.clientX, e.clientY, centerX, centerY, 6, radius);
      x.set(offset.x);
      y.set(offset.y);
    };

    const handleLeave = () => {
      x.set(0);
      y.set(0);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
    };
  }, [canHover, disabled, x, y]);

  const variantClasses =
    variant === 'primary'
      ? 'bg-[#1F4BD8] text-white hover:bg-[#1A3FB8] active:bg-[#15339A]'
      : variant === 'secondary'
      ? 'bg-white text-[#17181B] border border-[#E3E4E7] hover:bg-[#F5F5F4]'
      : 'bg-transparent text-[#17181B] hover:bg-[#F5F5F4]';

  const sizeClasses =
    size === 'lg'
      ? 'min-h-[48px] px-7 py-3 text-[16px] font-medium'
      : 'min-h-[44px] px-5 py-2.5 text-[15px] font-medium';

  return (
    <motion.button
      ref={buttonRef}
      type={type}
      disabled={disabled}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      transition={CORVANE_SPRING}
      className={`inline-flex items-center justify-center rounded-full whitespace-nowrap shrink-0 cursor-pointer select-none transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses} ${sizeClasses} ${className}`}
      {...(rest as any)}
    >
      <motion.span style={{ x, y }} className="inline-flex items-center gap-2 pointer-events-none">
        {children}
      </motion.span>
    </motion.button>
  );
}

interface ActionButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'text' | 'danger';
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  onClick?: (event: any) => void;
  title?: string;
  id?: string;
  'aria-label'?: string;
}

export function ActionButton({
  children,
  variant = 'secondary',
  className = '',
  disabled,
  type = 'button',
  ...rest
}: ActionButtonProps) {
  const variantClasses =
    variant === 'primary'
      ? 'bg-[#1F4BD8] text-white hover:bg-[#1A3FB8] active:bg-[#15339A] px-5'
      : variant === 'danger'
      ? 'bg-white text-[#B42318] border border-[#E3E4E7] hover:bg-[#F5F5F4] px-4'
      : variant === 'text'
      ? 'bg-transparent text-[#1F4BD8] hover:text-[#1A3FB8] px-2 underline-offset-4 hover:underline'
      : 'bg-white text-[#17181B] border border-[#E3E4E7] hover:bg-[#F5F5F4] px-4';

  return (
    <motion.button
      type={type}
      disabled={disabled}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      transition={CORVANE_SPRING}
      className={`inline-flex items-center justify-center min-h-[44px] py-2 rounded-full text-[15px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses} ${className}`}
      {...(rest as any)}
    >
      {children}
    </motion.button>
  );
}

export function RevealSection({
  children,
  className = '',
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={CORVANE_SPRING}
      className={className}
    >
      {children}
    </motion.section>
  );
}

export function StageLabel({ stage }: { stage: JobStageLabel }) {
  const colorClass =
    stage === 'Paid'
      ? 'text-[#1F4BD8] font-medium'
      : stage === 'Sent' || stage === 'Drafted'
      ? 'text-[#17181B] font-medium'
      : 'text-[#5C5F66] font-normal';

  return <span className={`text-[15px] whitespace-nowrap ${colorClass}`}>{stage}</span>;
}

export function ErrorNotice({
  message,
  onRetry,
  onDismiss,
}: {
  message: string;
  onRetry?: () => void;
  onDismiss?: () => void;
}) {
  return (
    <div
      role="alert"
      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-[14px] border border-[#B42318]/25 bg-white px-4 py-3 text-[15px] text-[#B42318]"
    >
      <span>{message}</span>
      <div className="flex items-center gap-2 shrink-0">
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="min-h-[40px] px-4 rounded-full border border-[#B42318]/30 text-[#B42318] font-medium hover:bg-[#F5F5F4] transition-colors cursor-pointer whitespace-nowrap"
          >
            Retry
          </button>
        )}
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            className="min-h-[40px] px-3 rounded-full text-[#5C5F66] hover:text-[#17181B] transition-colors cursor-pointer whitespace-nowrap"
          >
            Dismiss
          </button>
        )}
      </div>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
}) {
  return (
    <div className="rounded-[20px] border border-[#E3E4E7] bg-[#F5F5F4] px-6 py-14 text-center">
      <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#17181B]">{title}</h2>
      <p className="mt-2 max-w-[46ch] mx-auto text-[16px] text-[#5C5F66]">{description}</p>
      <div className="mt-6">
        <ActionButton variant="primary" onClick={onAction}>
          {actionLabel}
        </ActionButton>
      </div>
    </div>
  );
}
