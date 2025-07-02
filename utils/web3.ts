import { TITLE } from '@/constants/config';
import WalletWeb3, { WalletType } from '@dodoex/wallet-web3';
import { rpcServerMap } from '@dodoex/widgets';
import { ChainId } from '@dodoex/api';
export let walletWeb3: WalletWeb3 | undefined;

if (typeof window !== 'undefined') {
  walletWeb3 = new WalletWeb3({
    providerConfig: {
      chainId: ChainId.HASHKEY,
      appName: TITLE,
      appLogoUrl: '',
      rpc: {
        [ChainId.BSC]: rpcServerMap[ChainId.BSC]?.[0],
        [ChainId.SEPOLIA]: rpcServerMap[ChainId.SEPOLIA]?.[0],
        [ChainId.HASHKEY]: 'https://mainnet.hsk.xyz',
      },
    },
    walletListConfig: {
      includes: [
        WalletType.BinanceChain,
        WalletType.injected,
        WalletType.OKX,
        WalletType.Gnosis,
        WalletType.WalletConnect,
      ],
      eip6963IgnoreIncludes: true,
      showAllInjected: true,
      showNotSupport: true,
    },
  });
  walletWeb3.autoConnect();
}