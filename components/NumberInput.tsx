import { Box, BoxProps, ButtonBase, Input, useTheme } from '@dodoex/components';
import { Error } from '@dodoex/icons';
import BigNumber from 'bignumber.js';
import { ForwardedRef, forwardRef, useMemo } from 'react';

const isZero = (obj: string | number | BigNumber): boolean => {
  return new BigNumber(obj).isZero();
};

function toFixed(num: BigNumber | number): string {
  if (typeof num === 'number') return toFixed(new BigNumber(num));

  if (num.isNaN()) return 'NaN';
  if (num.isNegative()) return `-${toFixed(num.negated())}`;
  if (num.isZero()) return '0';

  let int = num.integerValue(BigNumber.ROUND_FLOOR);
  let dec = num.minus(int);

  // Int part
  let str = '';
  while (!int.isZero()) {
    const last = int.modulo(10).toString();
    str = last.toString() + str;
    int = int.idiv(10);
  }

  if (str === '') str = '0';

  // decimal part
  if (dec.isZero()) return str;
  str += '.';

  let cnt = 0;
  // Meow: magic number 100 here for avoiding infinite loop
  // On certain BigNumber impls which uses non 10-based repr, 10-based decimal string may not terminate finitely
  // Hence we are dropping everything > 100 digits after the decimal point, regardless of rounding mode (effectively rounding to -Infinity)
  while (!dec.isZero() && cnt < 100) {
    const expanded = dec.times(10);
    const intval = expanded.integerValue(BigNumber.ROUND_FLOOR);
    str += intval.toString();
    dec = expanded.minus(intval);
    cnt += 1;
  }

  return str;
}

export const fixedString = (
  raw: string | number | BigNumber,
  showDecimals?: number,
): string => {
  if (typeof raw === 'string' && !raw.match(/[-+]?\d+(.+d+)?/)) return raw;
  // console.log('Fixing', raw);
  const bn = new BigNumber(raw);
  if (showDecimals) {
    let result = bn.toFixed(showDecimals, BigNumber.ROUND_DOWN);
    if (isZero(result)) {
      result = toFixed(bn.precision(showDecimals, BigNumber.ROUND_DOWN));
    }
    return result;
  }
  return toFixed(bn);
};

export const fixedInputStringToFormattedNumber = (
  inputValue: string,
  inputTokenShowDecimals: number,
): string | null => {
  let inputString = inputValue;
  const regexFixedStrings = inputString.match('[0-9。.]+');
  if (regexFixedStrings && regexFixedStrings.length > 0) {
    // eslint-disable-next-line prefer-destructuring
    inputString = regexFixedStrings[0];
  } else {
    inputString = '';
  }

  inputString = inputString.replace('。', '.');
  let decimalsCount = 0;
  if (inputString) {
    const inputSplits = inputString.split('.');
    const fixedInputSplits =
      inputSplits[0].length === 0 ? ['0'] : [inputSplits[0]];
    if (inputSplits.length > 1) {
      fixedInputSplits[1] = inputSplits.slice(1, inputSplits.length).join('');
    } else if (
      fixedInputSplits[0].length > 1 &&
      fixedInputSplits[0][0] === '0'
    ) {
      fixedInputSplits[0] = fixedInputSplits[0].slice(
        1,
        fixedInputSplits[0].length,
      );
    }
    if (fixedInputSplits.length > 1) {
      decimalsCount = fixedInputSplits[1].length;
    }
    inputString = fixedInputSplits.join('.');
  }

  if (inputTokenShowDecimals >= 0 && decimalsCount > inputTokenShowDecimals) {
    return fixedString(inputString, inputTokenShowDecimals);
  }
  return inputString;
};

export const NumberInput = forwardRef(function NumberInput(
  {
    readOnly,
    sx,
    value,
    decimals,
    onChange,
    suffix,
    suffixGap = 0,
    withClear,
    onFocus,
    placeholder,
    readonlyShowSuffix,
    typography,
  }: {
    readOnly?: boolean;
    sx?: BoxProps['sx'];
    value?: string;
    decimals?: number;
    onFocus?: () => void;
    onChange?: (v: string) => void;
    suffix?: React.ReactNode | string;
    suffixGap?: number;
    withClear?: boolean;
    placeholder?: string;
    readonlyShowSuffix?: boolean;
    typography?: string;
  },
  ref: ForwardedRef<HTMLInputElement>,
) {
  const theme = useTheme();

  const endAdornment = useMemo(() => {
    if (suffix) {
      return suffix;
    }

    if (withClear && value && onChange) {
      return (
        <Box
          component={ButtonBase}
          sx={{
            ml: 5,
            width: 18,
            height: 18,
            borderRadius: '50%',
            backgroundColor: 'border.main',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexShrink: 0,
            color: 'text.secondary',
            '&:focus-visible': {
              border: 'solid 1px',
              borderColor: 'text.primary',
            },
          }}
          onClick={() => {
            onChange && onChange('');
          }}
        >
          <Box
            component={Error}
            sx={{
              width: 12,
            }}
          />
        </Box>
      );
    }
  }, [onChange, suffix, theme.palette.text.primary, value, withClear]);

  return (
    <Input
      fullWidth
      value={value}
      readOnly={readOnly}
      placeholder={placeholder || '0.00'}
      onFocus={onFocus}
      onChange={(evt: any) => {
        const inputVal = evt.target.value;
        const input =
          inputVal.length === 0
            ? ''
            : fixedInputStringToFormattedNumber(inputVal, decimals as number);
        onChange && onChange(input as string);
      }}
      suffix={(!readOnly || readonlyShowSuffix) && endAdornment}
      suffixGap={suffixGap}
      ref={ref}
      sx={{
        border: 'none',
        '& input': {
          fontSize: 24,
          typography,
          border: 'none',
          outline: 'none',
          padding: 0,
          color: 'text.primary',
          '&::placeholder': {
            fontSize: 24,
            typography,
            color: 'text.disabled',
          },
        },
        ...sx,
      }}
    />
  );
});
