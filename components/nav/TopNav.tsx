'use client';

import LogoAndText from '@/assets/logo/logo-and-text.svg';
import { getMenuList } from '@/constants/menuList';
import clsx from 'clsx';
import { usePathname } from 'next/navigation';
import ProgressLink from '../ProgressLink';
import { useCallback, useState } from 'react';
import { MenuItem } from './type';

export default function TopNav({ onClose }: { onClose?: () => void }) {
  const menuList = getMenuList();
  const pathname = usePathname();
  const [isActive, setIsActive] = useState(false);
  const onClickMenu = useCallback(() => setIsActive(!isActive), [isActive]);

  return (
    <div className="grow flex-row items-center gap-5 hidden md:flex">
      <LogoAndText />
      <div className="w-px h-5 bg-[#000]" />
      <nav className="z-20">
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
                ((pathname === '/aircraft' || pathname.includes('/spcx') || pathname.includes('/xai') || pathname.includes('/strp') || pathname.includes('/crsr')) && menu.url === '/');

              const MenuElement = menu.isFolder ? 'div' : ProgressLink;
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
                  <MenuElement
                    href={menu.isFolder ? '' : menu.url}
                    className={clsx(
                      'relative z-[1] flex items-center gap-2 px-2 py-1 font-semibold rounded-lg text-lg cursor-pointer',
                      active ? 'text-primary' : 'text-secondary',
                      { '[&_.active-color]:text-active': active },
                      menu.hoverBgImage
                        ? 'hover:text-contrastText'
                        : 'hover:bg-hover hover:text-primary',
                    )}
                    onMouseEnter={menu.isFolder ? onClickMenu : undefined}
                  >
                    {menu.name}
                    {menu.isFolder && (
                      <div
                        className={clsx(
                          isActive ? 'rotate-[-90deg]' : 'rotate-[90deg]',
                        )}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 18 18"
                          fill="none"
                        >
                          <path
                            d="M9.45024 9L6.00024 5.55L7.05024 4.5L11.5502 9L7.05024 13.5L6.00024 12.45L9.45024 9Z"
                            fill="#000"
                          />
                        </svg>
                      </div>
                    )}
                  </MenuElement>

                  <NavMenuItems
                    onClickMenu={onClickMenu}
                    menus={menu.menus}
                    isActive={isActive}
                  />
                </li>
              );
            }
            return null;
          })}
        </ul>
      </nav>
      {isActive ? (
        <div
          className="z-10 fixed left-0 right-0 top-20 bottom-0 h-full w-full"
          onMouseEnter={onClickMenu}
        ></div>
      ) : undefined}
    </div>
  );
}

function NavMenuItems({
  onClickMenu,
  menus,
  isActive,
}: {
  onClickMenu: () => void;
  menus?: MenuItem[];
  isActive: boolean;
}) {
  const pathname = usePathname();

  if (!menus || !isActive) {
    return null;
  }

  return (
    <div
      className="absolute flex flex-wrap gap-3 bg-white w-[772px] p-5 top-12 rounded-lg"
      style={{ boxShadow: ' 0px 4px 8px 0px rgba(0, 0, 0, 0.1)' }}
    >
      {menus.map((menu) => {
        return (
          <ProgressLink
            key={menu.url}
            href={menu.url ?? ''}
            className={clsx(
              'relative z-[1] flex flex-col text-base w-[360px] rounded h-[75px] px-5 py-3 hover:bg-[#0000000A]',
              menu.url === '#' ? 'text-secondary' : '',
              pathname === menu.url ? 'text-active' : '',
            )}
            onClick={onClickMenu}
          >
            <div className="text-base font-bold">{menu.name}</div>
            <div
              className={clsx(
                'text-xs',
                pathname === menu.url ? 'text-active' : 'text-secondary',
              )}
            >
              {menu.desc}
            </div>
          </ProgressLink>
        );
      })}
    </div>
  );
}
