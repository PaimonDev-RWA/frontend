import type { WidgetProps } from '@dodoex/widgets';

export const TITLE = 'Paimon';
export const DESCRIPTION = 'Paimon';

export const SINGLE_CHAIN_ID = 56;
export const SINGLE_CHAIN_NAME = 'BNBChain';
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
