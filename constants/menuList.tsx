import { MenuItem } from '@/components/nav/type';
import { Trans } from '@lingui/macro';

export function getMenuList() {
  return [
    { name: <Trans>Deposit</Trans>, url: '/' },
    { name: <Trans>Holding</Trans>, url: '/holding' },
  ] as Array<MenuItem>;
}
