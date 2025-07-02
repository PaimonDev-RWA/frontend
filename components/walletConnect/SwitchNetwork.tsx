'use client'

import { ChainConfigs } from "@/constants/config"
import { ChainId } from "@dodoex/api"

const ChainList = [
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

export default function SwitchNetwork() {
  return <div>
      
  </div>
}