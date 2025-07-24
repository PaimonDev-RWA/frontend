'use client'
import ConnectWalletBtn from '@/components/walletConnect/ConnectWalletBtn';
import Image from 'next/image';
import { useMemo } from 'react';
import { ChainConfig, ChainConfigs } from '@/constants/config';
import { usePathname } from 'next/navigation';

export default function WalletBtnWithNetwork() {
  const pathname = usePathname();
  const chainConfig = useMemo(() => {
    const routes = pathname.split('/');
    return ChainConfigs[Number(routes[routes.length - 1])] ?? ChainConfig
  }, [pathname])

  return <div className="md:flex items-center gap-2 hidden">
    <button
      className="btn gap-2 bg-paperDarkContrast text-sm h-10 pr-4 relative"
      disabled
    >
      <Image
        src={chainConfig.logo}
        alt={chainConfig.name}
        width={26}
        height={26}
      />  
      <div className="inline-block">{chainConfig.name}</div>
    </button>
    <ConnectWalletBtn />
  </div>
}