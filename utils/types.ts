import { ChainId } from '@dodoex/api';
import BigNumber from 'bignumber.js';

export interface StatisticsI {
  /**
   * 0 success
   */
  code: number;
  data: {
    /**
     * estimate apy
     */
    apy: string;
    /**
     * total assets
     */
    assetAmount: string;
    /**
     * total locked amount
     */
    lockAmount: string;
    chains: {
      chainId: string;
      createdAt: string;
      id: number;
      logo: string;
      name: string;
      shortName: string;
      status: number;
      managerAddress: string;
      updatedAt: string;
    }[];
    intro: {
      assetAllocation: {
        'Equity/Structured Finance Investments': number;
        'Senior Secured Debt': number;
      };
      assetValue: string;
      corporateIssuers: string;
      investmentProfessionalsGlobal: string;
      /**
       * AUM
       */
      name: string;
      partners: {
        content: string;
        logo: string;
      }[];
      topFiveIndustries: {
        'Commercial Services & Suppliers': number;
        'Health Care Providers & Services': number;
        Insurance: number;
        'Professional Services': number;
        Software: number;
      };
      /**
       * AUM for bcred
       */
      totalValue: string;
    };
    /**
     * 最近赎回期
     */
    redemption: {
      id: number;
      productId: number;
      productName: string;
      rwaManagerId: number;
      chainId: number;
      address: string;
      manager: string;
      period: number;
      startTime: number;
      endTime: number;
      totalCap: string;
      userCap: string;
      totalBalance: string;
      rate: string;
      claimRatio: number;
      claimable: boolean;
      userRWABalance: string | null;
      createBlock: string;
      claimableTime: number;
      display: boolean;
      createdAt: string;
      updatedAt: string;
    }[];
    /**
     * 最近申购期
     */
    subscription: {
      id: number;
      productId: number;
      productName: string;
      rwaManagerId: number;
      chainId: number;
      address: string;
      manager: string;
      period: number;
      startTime: number;
      endTime: number;
      totalCap: string;
      userCap: string;
      totalBalance: string;
      rate: string;
      reserveClaimTime: number;
      claimable: boolean;
      userUSDCBalance: string | null;
      createBlock: string;
      claimableTime: number;
      display: boolean;
      createdAt: string;
      updatedAt: string;
    }[];
  };
  message: string;
}

export interface StatisticsTotalPortfolioI {
  code: number;
  data: {
    totalValue: string;
    chart: {
      /**
       * 产品名称
       */
      BCRED: Record<
        string,
        {
          rwaBalance: number | string;
          usdcBalance?: string;
          date: string;
          rate: number;
          value: string;
          type: number;
        }
      >;
    };
    productFinnalValue: {
      BCRED: string;
    };
  };
  message: string;
}

export interface StatisticsUserTotalPortfolioI {
  code: number;
  data: {
    userTotalValue: string;
    chart: {
      /**
       * 产品名称
       */
      BCRED: Record<
        string,
        {
          rwaBalance: number | string;
          usdcBalance?: number | string;
          date: string;
          rate: number;
          value: string;
          type: number;
        }
      >;
      SpaceX: Record<
        string,
        {
          rwaBalance: number | string;
          usdcBalance?: number | string;
          date: string;
          rate: number;
          value: string;
          type: number;
        }
      >;
      XAI: Record<
        string,
        {
          rwaBalance: number | string;
          usdcBalance?: number | string;
          date: string;
          rate: number;
          value: string;
          type: number;
        }
      >;
      STRP: Record<
        string,
        {
          rwaBalance: number | string;
          usdcBalance?: number | string;
          date: string;
          rate: number;
          value: string;
          type: number;
        }
      >;
      CRSR: Record<
        string,
        {
          rwaBalance: number | string;
          usdcBalance?: number | string;
          date: string;
          rate: number;
          value: string;
          type: number;
        }
      >;
    };
    productFinnalValue: {
      BCRED: string;
      SpaceX: string;
    };
  };
  message: string;
}

export interface ProductListI {
  code: number;
  data: {
    id: number;
    name: string;
    fullName: string;
    logo: string | null;
    lockAmount: string;
    assetAmount: string;
    apy: number;
    status: number;
    createdAt: string;
    updatedAt: string;
  }[];
  message: string;
}

export interface UserRequestDataI {
  code: number;
  data: {
    productId: number;
    productName: string;
    productLogo: string;
    chainId: number;
    chainName: string;
    chainLogo: string;
    /**
     * sub/redem
     */
    type: string;
    subId: number;
    period: number;
    /**
     * 申购/赎回合约地址
     */
    address: string;
    /**
     * rwa合约地址
     */
    rwaManager: string | null;
    startTime: number;
    endTime: number;
    blance: string;
    rate: string;
    claimRatio: string;
    penaltyRatio: string;
    claimableTime: number;
  }[];
  message: string;
}

export type UserRequestI = UserRequestDataI['data'][number];

type DataItem = {
  createdAt: string;
  /**
   * 日期
   */
  date: string;
  id: number;
  productId: number;
  productName: string;
  /**
   * 产品净值
   */
  rate: number | number;
  updatedAt: string;
  /**
   * 显示金额
   */
  value: string;
};

export const BCRED = 'BCRED';
export const SpaceX = 'SpaceX';
export const XAI = 'XAI';
export const STRP = 'STRP';
export const CRSR = 'CRSR';
export const Investment = 'Investment Grade Bonds';
export const US = 'US High Yield';
export const SP = 'S&P500';
export const Leveraged = 'Leveraged Loans';

export const BCRED_id = BCRED.replace(/[.\s]/g, '');
export const SpaceX_id = SpaceX.replace(/[.\s]/g, '');
export const XAI_id = XAI.replace(/[.\s]/g, '');
export const STRP_id = STRP.replace(/[.\s]/g, '');
export const CRSR_id = CRSR.replace(/[.\s]/g, '');
export const Investment_id = Investment.replace(/[.\s]/g, '');
export const US_id = US.replace(/[.\s]/g, '');
export const SP_id = SP.replace(/[.\s]/g, '');
export const Leveraged_id = Leveraged.replace(/[.\s]/g, '');

export const productKeyToName = {
  [BCRED_id]: BCRED,
  [Investment_id]: Investment,
  [US_id]: US,
  [SP_id]: SP,
  [Leveraged_id]: Leveraged,
};

export const pieChartColors: any = {
  [BCRED]: '#2059FF',
  [SpaceX]: '#E99D65',
  [XAI]: '#6862CC',
  [STRP]: '#64D5D1',
  [CRSR]: '#2059FF'
};

export interface StatisticsChartI {
  code: number;
  data: {
    /**
     * 产品名称
     */
    [BCRED]: DataItem[];
    [Investment]: DataItem[];
    [US]: DataItem[];
    [SP]: DataItem[];
    [Leveraged]: DataItem[];
  };
  message: string;
}

export interface RWATokenI {
  chainId: number;
  address: string;
  name: string;
  decimals: number;
  symbol: string;
  logoURI: string;
}

type RWAManager = StatisticsI['data']['subscription'][number]['manager'];
export interface ChainConfigI {
  name: string;
  shortName: string;
  chainId: ChainId;
  logo: string;
  minDepositAmount: BigNumber;
  RWAManagerConfig: Record<
    RWAManager,
    {
      USDCMock: RWATokenI;
      RWAToken: RWATokenI;
    }
  >;
}
