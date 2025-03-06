export const API_DOMAIN = process.env.NEXT_PUBLIC_API_DOMAIN ?? 'dodoex.io';
export const GRAPHQL_URL = `https://api.${API_DOMAIN}/frontend-graphql`;
export const STATISTICS_URL = `https://paimon-server.${API_DOMAIN}/api/v1/statistics`;
export const STATISTICS_CHART_URL = `https://paimon-server.${API_DOMAIN}/api/v1/statistics/chart`;
export const STATISTICS_TOTAL_PORTFOLIO_URL = `https://paimon-server.${API_DOMAIN}/api/v1/statistics/total-portfolio`;
export const STATISTICS_USER_TOTAL_PORTFOLIO_URL = `https://paimon-server.${API_DOMAIN}/api/v1/user/portfolio`;
export const PRODUCT_LIST_URL = `https://paimon-server.${API_DOMAIN}/api/v1/common/products`;
export const USER_REQUEST_URL = `https://paimon-server.${API_DOMAIN}/api/v1/user/request`;
