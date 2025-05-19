import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

const depositMenuList = [
  {
    label: 'Paimon High Yield Token (HYD)',
    href: '/',
  },
  {
    label: 'Paimon A320 Leasing Token',
    href: '/aircraft',
  },
];
export interface DepositNavProps {
  color: string;
}

export const DepositNav = ({ color }: DepositNavProps) => {
  const pathname = usePathname();

  return (
    <div className="w-full justify-self-start bg-transparent flex-row items-center gap-7 hidden md:flex">
      {depositMenuList.map((menu) => {
        const isActive = pathname === menu.href;
        return (
          <Link
            key={menu.href}
            href={menu.href}
            className={clsx(
              'flex flex-col gap-2 text-xl hover:opacity-100',
              isActive ? 'opacity-100 font-bold' : 'opacity-50 font-normal',
            )}
            style={{
              color,
            }}
          >
            <div>{menu.label}</div>
            <div
              className={clsx(
                'w-full h-[2px] opacity-0',
                isActive && 'opacity-100',
              )}
              style={{
                backgroundColor: color,
              }}
            />
          </Link>
        );
      })}
    </div>
  );
};
