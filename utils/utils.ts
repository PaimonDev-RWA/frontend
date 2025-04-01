import { formatReadableNumber, formatShortNumber } from '@dodoex/widgets';
import BigNumber from 'bignumber.js';

export const increaseArray = (len: number) => {
  return Object.keys(new Array(len + 1).join(','));
};

const billion = 1000000000;
const trillion = 1000000000000;

function getNegative(num: number) {
  return new BigNumber(num).negated();
}

/**
 * 格式化大数字
 */
export function formatBigNumber(
  input?: BigNumber | number | string | null,
): string {
  if (input === null || input === undefined) {
    return '-';
  }

  const source = new BigNumber(input);
  if (source.isNaN()) {
    return '-';
  }

  if (source.lte(billion) && source.gt(getNegative(billion))) {
    return formatShortNumber(source, 2);
  }

  if (source.lte(trillion) && source.gt(getNegative(trillion))) {
    return `${formatReadableNumber({
      input: source.div(billion),
      showDecimals: 2,
    })}bn`;
  }

  return `${formatReadableNumber({
    input: source.div(trillion),
    showDecimals: 0,
  })}trn`;
}

export function convertUSDCToRWA(
  usdcAmount: BigNumber,
  rate: BigNumber,
  USDC_DECIMALS: number,
): BigNumber {
  // Scale USDC amount to 18 decimals to match RWA's decimal precision
  const scaledUSDCAmount = usdcAmount.multipliedBy(
    new BigNumber(10).pow(18 - USDC_DECIMALS),
  );

  // Apply the exchange rate (rate is in 18 decimals, where 1e18 = 100%)
  return scaledUSDCAmount
    .multipliedBy(new BigNumber(10).pow(18))
    .dividedBy(rate);
}

/**
 * Converts RWA amount to USDC amount using the provided rate
 * @param rwaAmount - Amount of RWA tokens (18 decimals)
 * @param rate - Conversion rate (18 decimals)
 * @returns USDC amount (6 decimals)
 */
export function convertRWAToUSDC(
  rwaAmount: BigNumber,
  rate: BigNumber,
  USDC_DECIMALS: number,
): BigNumber {
  // Convert RWA (18 decimals) to USDC (scaled to 18 decimals) using the rate (18 decimals)
  // Formula: (rwaAmount * rate) / 10^18
  const usdcAmountScaled = rwaAmount
    .multipliedBy(rate)
    .dividedBy(new BigNumber(10).pow(18));

  // Convert the result to USDC's native decimals (6)
  return usdcAmountScaled.dividedBy(new BigNumber(10).pow(18 - USDC_DECIMALS));
}
