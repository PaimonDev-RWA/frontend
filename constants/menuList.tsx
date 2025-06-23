import { MenuItem } from '@/components/nav/type';
import { Trans } from '@lingui/macro';

export function getMenuList() {
  return [
    {
      name: <Trans>Deposit</Trans>,
      url: '/',
      isFolder: true,
      menus: [
        {
          name: 'Paimon High Yield Token (HYD)',
          url: '/',
          desc: 'Invest in Blackstone Private Credit Fund (BCRED) & Top-Tier High Yield Assets',
        },
        {
          name: 'Paimon A320 Leasing Token',
          url: '/aircraft',
          desc: 'Fractionalized Aviation Investment',
        },
        {
          name: 'Paimon SpaceX SPV Token (SPCX)',
          url: '/spcx',
          desc: 'Invest in an SPV with exposure to Space Exploration Technologies Corp (SpaceX)',
        },
      ],
    },
    { name: <Trans>Holding</Trans>, url: '/holding' },
  ] as Array<MenuItem>;
}
