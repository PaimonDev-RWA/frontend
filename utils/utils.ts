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
