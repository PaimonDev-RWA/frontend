'use client'
import ConnectWalletBtn from '@/components/walletConnect/ConnectWalletBtn';
import Image from 'next/image';
import { useChainConfig, useGlobalStatus } from '@/utils/useGlobalStatus';
import { useWalletStore } from '@dodoex/wallet-web3';
import { useEffect } from 'react';

export default function WalletBtnWithNetwork() {
  const chainConfig = useChainConfig()
  const currentChainId = useWalletStore((state) => state.chainId);
  console.log('dev gonghe', currentChainId)
  useEffect(() => {
    useGlobalStatus.setState({ chainId: currentChainId })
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