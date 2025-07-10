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
          name: 'Paimon SpaceX SPV Token (SPCX)',
          url: '/spcx',
          desc: 'Invest in an SPV with exposure to Space Exploration Technologies Corp (SpaceX)',
        },
        {
          name: 'Paimon xAI SPV Token (XAI)',
          url: '/xai',
          desc: 'Invest in Blackstone Private Credit Fund (BCRED) & Top-Tier High Yield Assets',
        },
        {
          name: 'Paimon Stripe SPV Token (STRP)',
          url: '/strp',
          desc: 'Fractionalized Aviation Investment',
        },
        {
          name: 'Paimon Cursor AI SPV Token(CRSR)',
          url: '/crsr',
          desc: 'Invest in an SPV with exposure to Space Exploration Technologies Corp (SpaceX)',
        },
        {
          name: 'Paimon A320 Leasing Token',
          url: '/aircraft',
          desc: 'Fractionalized Aviation Investment',
        },
      ],
    },
    { name: <Trans>Holding</Trans>, url: '/holding' },
  ] as Array<MenuItem>;
}
