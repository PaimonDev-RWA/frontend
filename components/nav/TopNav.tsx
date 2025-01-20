'use client';

import LogoAndText from '@/assets/logo/logo-and-text.svg';
import { getMenuList } from '@/constants/menuList';
import clsx from 'clsx';
import { usePathname } from 'next/navigation';
import ProgressLink from '../ProgressLink';

export default function TopNav({ onClose }: { onClose?: () => void }) {
  const menuList = getMenuList();
  const pathname = usePathname();

  return (
    <div className="grow flex flex-row items-center gap-5">
      <LogoAndText />
      <div className="w-px h-5 bg-[#000]" />
      <nav>
        <ul className="flex flex-row gap-6">
          {menuList.map((menu) => {
            const key = menu.url;

            if (menu.isOuterLink) {
              return (
                <li
                  className="relative p-3 [&:hover_.hover-bg]:inline-block"
                  key={key}
                >
                  {!!menu.hoverBgImage && (
                    <div className="hover-bg absolute inset-3 hidden">
                      {menu.hoverBgImage}
                    </div>
                  )}
                  <a
                    href={menu.url}
                    rel="noopener noreferrer"
                    target="_blank"
                    className={clsx(
                      'relative z-[1] flex items-center justify-between p-2 font-semibold rounded-lg text-secondary [&:hover_.outer-icon]:visible',
                      menu.hoverBgImage
                        ? 'hover:text-contrastText'
                        : 'hover:bg-hover hover:text-primary',
                    )}
                    onClick={() => onClose?.()}
                  >
                    <div className="flex items-center gap-2">
                      {menu.icon}
                      {menu.name}
                    </div>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 18 18"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="outer-icon invisible"
                    >
                      <path
                        d="M4.22703 12.7122L10.6811 6.25812L4.75206 6.25812L4.75736 4.75729H13.2426V13.2426H11.7471L11.7418 7.31878L5.28769 13.7729L4.22703 12.7122Z"
                        fill="currentColor"
                      />
                    </svg>
                  </a>
                </li>
              );
            }
            if (menu.url) {
              const active =
                pathname === menu.url ||
                (pathname === '/' && menu.url === '/swap') ||
                pathname?.startsWith(menu.url);
              return (
                <li
                  className="relative [&:hover_.hover-bg]:inline-block"
                  key={key}
                >
                  {!!menu.hoverBgImage && (
                    <div className="hover-bg absolute inset-3 hidden">
                      {menu.hoverBgImage}
                    </div>
                  )}
                  <ProgressLink
                    href={menu.url}
                    className={clsx(
                      'relative z-[1] flex items-center gap-2 px-2 py-1 font-semibold rounded-lg text-lg',
                      active ? 'text-primary' : 'text-secondary',
                      { '[&_.active-color]:text-active': active },
                      menu.hoverBgImage
                        ? 'hover:text-contrastText'
                        : 'hover:bg-hover hover:text-primary',
                    )}
                    onClick={() => onClose?.()}
                  >
                    {menu.name}
                  </ProgressLink>
                </li>
              );
            }
            return null;
          })}
        </ul>
      </nav>
    </div>
  );
}
