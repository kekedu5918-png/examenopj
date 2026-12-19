import { cn } from '@/utils/cn';

export function SexyBoarder({
  children,
  className,
  offset = 10,
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { offset?: number }) {
  return (
    <div className={cn(`relative flex overflow-hidden rounded-md p-[2px]`, className)}>
      <div className='relative z-10 w-full'>{children}</div>
      <div
        style={{
          bottom: `-${offset}px`,
          left: `-${offset}px`,
          right: `-${offset}px`,
          top: `-${offset}px`,
        }}
        className='absolute m-auto aspect-square rounded-full bg-ij-accent'
      />
    </div>
  );
}
