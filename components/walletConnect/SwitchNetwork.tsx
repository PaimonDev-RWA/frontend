'use client'

import { ChainConfigs } from "@/constants/config"
import { useGlobalStatus } from "@/utils/useGlobalStatus";
import { ChainId } from "@dodoex/api"
import Image from 'next/image';
import { useCallback } from "react";

export const ChainList = [
  {
    chainId: ChainId.BSC,
    name: ChainConfigs[ChainId.BSC].name,
    logo: ChainConfigs[ChainId.BSC].logo
  },
  {
    chainId: ChainId.HASHKEY,
    name: ChainConfigs[ChainId.HASHKEY].name,
    logo: ChainConfigs[ChainId.HASHKEY].logo
  }
]

export default function SwitchNetwork({ onSwitchCallback }: { onSwitchCallback:() => void }) {
  const onSwitchNetwork = useCallback((chainId: ChainId) => {
    useGlobalStatus.setState({ chainId });
    onSwitchCallback()
  }, [])
  return <div className="z-10 bg-white rounded absolute top-[calc(100%+4px)] right-0 w-[200px] p-3" style={{ boxShadow: '0px 2px 12px 0px #0000001F'}}>
    {ChainList.map(chain => {
      return <div className="flex items-center p-2 hover:bg-[#0000000A] cursor-pointer" key={chain.chainId} onClick={() => onSwitchNetwork(chain.chainId)}>
        <Image
          src={chain.logo}
          alt={chain.name}
          width={24}
          height={24}
        />
        <div className="text-base font-semibold leading-[17px] ml-2">
          {chain.name}
        </div>
      </div>
    })}
  </div>
}