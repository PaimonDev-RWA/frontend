'use client';

import { getMenuList } from '@/constants/menuList';
import clsx from 'clsx';
import ProgressLink from '../ProgressLink';
import { Fragment, useCallback, useState } from 'react';
import Image from 'next/image';
import ConnectWalletBtn from '../walletConnect/ConnectWalletBtn';
import { useKYC } from '@/providers/KYCProvider';
import { usePathname, useRouter } from 'next/navigation';
import { Loading } from '@dodoex/icons';
import { MenuItem } from './type';
import { useChainConfig } from '@/utils/useGlobalStatus';

export default function MobileNav() {
  const menuList = getMenuList();
  const [isActive, setIsActive] = useState(false);
  const onClickMenu = useCallback(() => setIsActive(!isActive), [isActive]);
  const chainConfig = useChainConfig()
  const kyc = useKYC();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <header
      className="fixed top-0 right-0 left-0 flex justify-between items-center p-4 md:hidden"
      style={{ backgroundColor: isActive ? 'white' : 'rgba(240, 240, 240, 1)' }}
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M2.75682 8.40926C2.75682 10.9025 2.77382 13.3958 2.74445 15.8889C2.73672 16.5322 2.93924 16.7461 3.58236 16.7367C5.74361 16.704 7.90485 16.7071 10.0661 16.7367C10.6659 16.7446 10.8777 16.5572 10.87 15.9374C10.8406 13.7033 10.8854 11.4692 10.8452 9.23669C10.8313 8.47326 11.0355 8.17195 11.8377 8.18756C14.1011 8.23284 16.3659 8.22035 18.6291 8.19537C19.2861 8.18756 19.5567 8.4155 19.5505 9.09306C19.5305 11.4302 19.5305 13.7689 19.5536 16.1059C19.5598 16.8008 19.2537 16.9959 18.6137 16.9897C16.4014 16.9662 14.1876 17.0053 11.9769 16.9678C11.2859 16.9568 11.0972 17.1988 11.1081 17.8702C11.1436 20.0247 11.1436 22.1822 11.1081 24.3366C11.0972 24.9955 11.323 25.1797 11.9521 25.1719C14.2681 25.1422 16.5839 25.1765 18.8982 25.1407C19.2352 25.1359 19.6495 24.9612 19.8891 24.7223C22.3487 22.2837 24.7883 19.8232 27.203 17.3408C27.4565 17.0801 27.6499 16.6368 27.6544 16.2746C27.6946 13.8344 27.6977 11.3912 27.6544 8.95099C27.6483 8.56382 27.4457 8.09077 27.1752 7.81443C24.7805 5.34774 22.358 2.90758 19.9154 0.487712C19.6572 0.231674 19.2151 0.0349619 18.8564 0.0334009C13.7625 0.00373849 8.66855 0.0224741 3.57462 -0.00094388C2.92532 -0.00406601 2.73517 0.216062 2.74136 0.849911C2.76764 3.36969 2.75218 5.88791 2.75218 8.4077H2.75527L2.75682 8.40926Z"
          fill="#2059FF"
        />
        <path
          d="M0 19.7545L7.13061e-07 27.9914C0.811628 27.9914 1.57378 27.9914 2.33749 27.9914C4.00866 27.9914 5.68139 27.9711 7.35257 28.0008C7.89983 28.0101 8.13946 27.8791 8.13173 27.2748C8.10544 25.0157 8.12091 22.7567 8.12245 20.4976C8.12245 20.1136 8.11627 19.7529 7.58446 19.7529C5.07074 19.7561 2.55546 19.7545 0.00154596 19.7545H0Z"
          fill="#19E2FE"
        />
      </svg>
      <div className="flex flex-1 justify-end">
        <div className="flex items-center gap-2">
          <button
            className="btn gap-2 bg-paperDarkContrast text-sm h-10"
            disabled
          >
            <Image
              src={chainConfig.logo}
              alt={chainConfig.name}
              width={26}
              height={26}
            />
          </button>
          <ConnectWalletBtn />
        </div>
        <div
          className="bg-white w-[40px] h-[40px] flex items-center justify-center ml-2"
          onClick={onClickMenu}
        >
          {isActive ? (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M18.3642 16.9497L16.95 18.364L12.0002 13.4142L7.05048 18.364L5.63627 16.9497L10.586 12L5.63627 7.05025L7.05048 5.63604L12.0002 10.5858L16.95 5.63604L18.3642 7.05025L13.4144 12L18.3642 16.9497Z"
                fill="black"
              />
            </svg>
          ) : (
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 20V18H11V20H5ZM5 15V13H17V15H5ZM5 10V8H23V10H5Z"
                fill="black"
              />
            </svg>
          )}
        </div>
      </div>
      <div className="absolute left-0 top-[100%] right-0 w-full">
        {(kyc.type === 'unverified' || kyc.type === 'failed') && (
          <button
            className="btn gap-1 bg-[#F990151A] px-2 py-3 w-full flex justify-between"
            disabled={!kyc.token}
            onClick={() => {
              router.push('/start-certification');
              // startVerification({
              //   token: kyc.token,
              //   account,
              //   callback: () => {
              //     queryClient.invalidateQueries({
              //       queryKey: ['common-kyc'],
              //     });
              //   },
              // });
            }}
          >
            <div className="flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
              >
                <path
                  d="M0.75 15.75L9 1.5L17.25 15.75H0.75ZM3.3375 14.25H14.6625L9 4.5L3.3375 14.25ZM9 13.5C9.2125 13.5 9.39062 13.4281 9.53438 13.2844C9.67813 13.1406 9.75 12.9625 9.75 12.75C9.75 12.5375 9.67813 12.3594 9.53438 12.2156C9.39062 12.0719 9.2125 12 9 12C8.7875 12 8.60938 12.0719 8.46563 12.2156C8.32188 12.3594 8.25 12.5375 8.25 12.75C8.25 12.9625 8.32188 13.1406 8.46563 13.2844C8.60938 13.4281 8.7875 13.5 9 13.5ZM8.25 11.25H9.75V7.5H8.25V11.25Z"
                  fill="#F99015"
                />
              </svg>
              <div className="text-xs text-[#F99015] ml-1">
                Please verify KYC first
              </div>
            </div>
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
              >
                <path
                  d="M9.45024 9L6.00024 5.55L7.05024 4.5L11.5502 9L7.05024 13.5L6.00024 12.45L9.45024 9Z"
                  fill="#F99015"
                />
              </svg>
            </div>
          </button>
        )}
        {kyc.type === 'pending' && (
          <button
            className="btn gap-1 bg-[#0000000F] px-2 py-3 flex justify-start"
            disabled
          >
            <Loading className="w-5 text-[#00000080] animate-spin" />
            <div className="text-xs text-[#00000080]">Verifying KYC…</div>
          </button>
        )}
      </div>
      <div
        className="z-50 fixed top-[60px] flex-col left-0 pb-10 bg-[#F8FAFE] text-black w-full"
        style={{ display: isActive ? 'flex' : 'none' }}
      >
        <div className="z-40 fixed top-[316px] w-full h-full bg-[#00000099]"></div>
        <nav className="pt-6 mx-4">
          <ul className="flex flex-col gap-4">
            {menuList.map((menu) => {
              const key = menu.url;

              if (menu.isOuterLink) {
                return (
                  <li className="relative" key={key}>
                    <a
                      href={menu.url}
                      rel="noopener noreferrer"
                      target="_blank"
                      className="relative z-[1] flex items-center justify-between text-base font-medium"
                      onClick={onClickMenu}
                    >
                      <div className="flex items-center gap-2">
                        {menu.icon}
                        {menu.name}
                      </div>
                    </a>
                  </li>
                );
              }

              if (menu.url) {
                return (
                  <Fragment key={key}>
                    <li className="relative flex">
                      <ProgressLink
                        href={menu.url}
                        className={clsx(
                          'relative z-[1] flex items-center text-base font-medium justify-between flex-1',
                          (pathname === '/aircraft' && menu.url === '/') ||
                            pathname === menu.url
                            ? 'text-active'
                            : '',
                        )}
                        onClick={onClickMenu}
                      >
                        <div className="text-xl md:text-base">{menu.name}</div>
                        <div
                          className={clsx(
                            menu.url === '/' ? 'rotate-[-90deg]' : '',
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
                              fill="rgba(0, 0, 0, 0.5)"
                            />
                          </svg>
                        </div>
                      </ProgressLink>
                    </li>
                    <NavMenuItems
                      onClickMenu={onClickMenu}
                      menus={menu.menus}
                    />
                  </Fragment>
                );
              }
              return null;
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}

function NavMenuItems({
  onClickMenu,
  menus,
}: {
  onClickMenu: () => void;
  menus?: MenuItem[];
}) {
  const pathname = usePathname();
  if (!menus) {
    return null;
  }
  return (
    <div className="flex flex-col gap-4">
      {menus.map((menu) => {
        return (
          <ProgressLink
            key={menu.url}
            href={menu.url ?? ''}
            className={clsx(
              'relative z-[1] flex items-center text-base font-medium justify-between flex-1 pl-3',
              menu.url === '#' ? 'text-secondary' : '',
              pathname === menu.url ? 'text-active' : '',
            )}
            onClick={onClickMenu}
          >
            <div>{menu.name}</div>
          </ProgressLink>
        );
      })}
    </div>
  );
}
