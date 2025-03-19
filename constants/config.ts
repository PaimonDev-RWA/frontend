import { ChainConfigI } from '@/utils/types';
import { ChainId } from '@dodoex/api';
import type { WidgetProps } from '@dodoex/widgets';
import BCRED from '@/assets/BCRED.svg';

export const TITLE = 'Paimon';
export const DESCRIPTION = 'Paimon';

export const MESSAGE_SOURCE = '';
export const ERC20_DOMAIN = '';
export const LOGO_URL = `https://${ERC20_DOMAIN}favicon.svg`;
export const TWITTER_URL = '';
export const COMMUNITY_URL = '';
export const DOCUMENT_URL = '';
export const SAFE_URL = '';
export const SHOW_AIRDROP = false;
export const HOST_URL =
  process.env.NEXT_PUBLIC_HOST_URL ?? 'https://app.paimon.finance/';

export const WIDGET_CURRENT_CONFIG = {
  supportAMMV2: false,
  supportAMMV3: false,
} as Partial<WidgetProps>;

export const RWAToken = {
  decimals: 18,
  logoURI:
    'https://images.dodoex.io/DEBeLu0yv5D4DUPkL-DJyv1b_LA9Vyc4j83nGteTGwE/rs:fit:160:160:0/g:no/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2RvZG8tbWVkaWEtc3RhZ2luZy9kZXYvMTExNTUxMTEvMHhjM2NjOTAzZTllOGQ3ZmFlMTQxOTJmYzQ0NWUxNGQwM2ZkNWZkYzA5.webp',
  name: 'Paimon BCRED',
  address: '0xc3cc903e9E8D7fAe14192fc445E14D03fd5fDC09',
  symbol: 'PAIBX',
  chainId: ChainId.SEPOLIA,
};

const SepoliaChainConfig: ChainConfigI = {
  name: 'Sepolia',
  shortName: 'sepolia',
  chainId: ChainId.SEPOLIA,
  logo: 'https://images.dodoex.io/LFqCKk8miFwhyTUGfvFVQtE-AUW_jiBFf595A95C-JE/rs:fit:160:160:0/g:no/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2RvZG8tbWVkaWEtc3RhZ2luZy91cGxvYWRfaW1nXzQ1NjYwMjBfMjAyMzA4MTUwODEzNDg0NjEud2VicA.webp',
  RWAManagerConfig: {
    '0x51df1eee18cC6280B43C628eF014eAad2f2162c7': {
      USDCMock: {
        decimals: 6,
        logoURI:
          'https://images.dodoex.io/XbtxsPIscM6p5ClHbLO0JumFHA9U23eON8-MDh-Plkg/rs:fit:96:96:0/g:no/aHR0cHM6Ly9pbWFnZS1wcm94eS5kb2RvZXguaW8vaG1nM3hRa1BUTUtkcUNFVnd0LXU4S2lwTW5od1JCdGhLYWxENW9vSWlTZy9hSFIwY0hNNkx5OXpkRzl5WVdkbExtZHZiMmRzWldGd2FYTXVZMjl0TDJSdlpHOHRiV1ZrYVdFdGMzUmhaMmx1Wnk5MWNHeHZZV1JmYVcxblh6UXlNRFEyTkRaZk1qQXlNakEwTWpJd01UQTFNekF4TmpVdWNHNW4ucG5n.webp',
        name: 'USD Coin',
        address: '0xcbF9D06330dAfE263DFFc69f5eb037771195c055',
        symbol: 'USDC',
        chainId: ChainId.SEPOLIA,
      },
      RWAToken,
    },
  },
};

const ETHChainConfig: ChainConfigI = {
  name: 'Ethereum',
  shortName: 'ethereum',
  chainId: ChainId.MAINNET,
  logo: 'https://images.dodoex.io/LFqCKk8miFwhyTUGfvFVQtE-AUW_jiBFf595A95C-JE/rs:fit:160:160:0/g:no/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2RvZG8tbWVkaWEtc3RhZ2luZy91cGxvYWRfaW1nXzQ1NjYwMjBfMjAyMzA4MTUwODEzNDg0NjEud2VicA.webp',
  RWAManagerConfig: {
    '0x51df1eee18cC6280B43C628eF014eAad2f2162c7': {
      USDCMock: {
        decimals: 6,
        logoURI:
          'https://images.dodoex.io/XbtxsPIscM6p5ClHbLO0JumFHA9U23eON8-MDh-Plkg/rs:fit:96:96:0/g:no/aHR0cHM6Ly9pbWFnZS1wcm94eS5kb2RvZXguaW8vaG1nM3hRa1BUTUtkcUNFVnd0LXU4S2lwTW5od1JCdGhLYWxENW9vSWlTZy9hSFIwY0hNNkx5OXpkRzl5WVdkbExtZHZiMmRzWldGd2FYTXVZMjl0TDJSdlpHOHRiV1ZrYVdFdGMzUmhaMmx1Wnk5MWNHeHZZV1JmYVcxblh6UXlNRFEyTkRaZk1qQXlNakEwTWpJd01UQTFNekF4TmpVdWNHNW4ucG5n.webp',
        name: 'USD Coin',
        address: '0xcbF9D06330dAfE263DFFc69f5eb037771195c055',
        symbol: 'USDC',
        chainId: ChainId.MAINNET,
      },
      RWAToken: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/DEBeLu0yv5D4DUPkL-DJyv1b_LA9Vyc4j83nGteTGwE/rs:fit:160:160:0/g:no/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2RvZG8tbWVkaWEtc3RhZ2luZy9kZXYvMTExNTUxMTEvMHhjM2NjOTAzZTllOGQ3ZmFlMTQxOTJmYzQ0NWUxNGQwM2ZkNWZkYzA5.webp',
        name: 'Paimon BCRED',
        address: '0xc3cc903e9E8D7fAe14192fc445E14D03fd5fDC09',
        symbol: 'PAIBX',
        chainId: ChainId.MAINNET,
      },
    },
  },
};

export const SINGLE_CHAIN_ID: ChainId.MAINNET | ChainId.SEPOLIA =
  (process.env.NEXT_PUBLIC_CHAIN_ID as unknown as
    | ChainId.MAINNET
    | ChainId.SEPOLIA) ?? ChainId.SEPOLIA;

export const ChainConfig: ChainConfigI = {
  [ChainId.SEPOLIA]: SepoliaChainConfig,
  [ChainId.MAINNET]: ETHChainConfig,
}[SINGLE_CHAIN_ID];

export const SINGLE_CHAIN_NAME = ChainConfig.name;

export const PRODUCT_LOGO_LIST: Record<
  number,
  { ICON: React.FC<React.ComponentProps<'svg'>> }
> = {
  1: {
    ICON: BCRED,
  },
};
