import { ChainId } from '@dodoex/api';
import { SINGLE_CHAIN_ID } from './config';

export const API_DOMAIN = process.env.NEXT_PUBLIC_API_DOMAIN ?? 'dodoex.io';
export const GRAPHQL_URL = `https://api.${API_DOMAIN}/frontend-graphql`;

const isDev = SINGLE_CHAIN_ID === ChainId.SEPOLIA;
const API_URL = `https://${isDev ? 'api-dev' : 'api'}.paimon-service.xyz/api/v1`;

export const STATISTICS_URL = `${API_URL}/statistics`;
export const STATISTICS_CHART_URL = `${API_URL}/statistics/chart`;
export const STATISTICS_TOTAL_PORTFOLIO_URL = `${API_URL}/statistics/total-portfolio`;
export const STATISTICS_USER_TOTAL_PORTFOLIO_URL = `${API_URL}/user/portfolio`;
export const PRODUCT_LIST_URL = `${API_URL}/common/products`;
export const USER_REQUEST_URL = `${API_URL}/user/request`;
export const KYC_URL = `${API_URL}/common/kyc/sumsub`;
export const TX_ACTIVITY_URL = `${API_URL}/common/tx/activity`;
export const POST_TX_ACTIVITY_URL = `${API_URL}/common/tx/activity`;

export const RPC_PROXY_URL = `https://${isDev ? 'rpc-dev' : 'rpc'}.paimon-service.xyz`;
