interface SkeletonProps {
  className?: string;
  variant?: 'circular' | 'rectangular';
  width?: string | number;
  height?: string | number;
}

export function Skeleton({
  className = '',
  variant = 'rectangular',
  width,
  height,
}: SkeletonProps) {
  const baseStyles = 'animate-pulse bg-gray-200';
  const variantStyles = {
    circular: 'rounded-full',
    rectangular: 'rounded-none',
  };

  const styles = [baseStyles, variantStyles[variant], className].join(' ');

  return (
    <div
      className={styles}
      style={{
        width: width,
        height: height,
      }}
    />
  );
}
