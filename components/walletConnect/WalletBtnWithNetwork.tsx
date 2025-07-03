'use client'
import ConnectWalletBtn from '@/components/walletConnect/ConnectWalletBtn';
import Image from 'next/image';
import { useWalletStore } from '@dodoex/wallet-web3';
import { useEffect, useMemo } from 'react';
import { ChainConfig, ChainConfigs } from '@/constants/config';

export default function WalletBtnWithNetwork() {
  const currentChainId = useWalletStore((state) => state.chainId);
  const chainConfig = useMemo(() => {
    return ChainConfigs[currentChainId] ?? ChainConfig;
  }, [currentChainId])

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