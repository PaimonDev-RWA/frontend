import type { WidgetProps } from '@dodoex/widgets';

export const TITLE = 'Paimon';
export const DESCRIPTION = 'Paimon';

export const ChainConfig = {
  name: 'Sepolia',
  shortName: 'sepolia',
  chainId: 11155111,
  logo: 'https://images.dodoex.io/LFqCKk8miFwhyTUGfvFVQtE-AUW_jiBFf595A95C-JE/rs:fit:160:160:0/g:no/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2RvZG8tbWVkaWEtc3RhZ2luZy91cGxvYWRfaW1nXzQ1NjYwMjBfMjAyMzA4MTUwODEzNDg0NjEud2VicA.webp',
};

export const SINGLE_CHAIN_ID = ChainConfig.chainId;
export const SINGLE_CHAIN_NAME = ChainConfig.name;
export const MESSAGE_SOURCE = '';
export const ERC20_DOMAIN = '';
export const LOGO_URL = `https://${ERC20_DOMAIN}favicon.svg`;
export const TWITTER_URL = '';
export const COMMUNITY_URL = '';
export const DOCUMENT_URL = '';
export const SAFE_URL = '';
export const SHOW_AIRDROP = false;

export const WIDGET_CURRENT_CONFIG = {
  supportAMMV2: false,
  supportAMMV3: false,
} as Partial<WidgetProps>;
