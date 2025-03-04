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
    chains: {
      chainId: string;
      createdAt: string;
      id: number;
      logo: string;
      name: string;
      shortName: string;
      status: number;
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
     * total locked amount
     */
    lockAmount: string;
    /**
     * 最近赎回期
     */
    redemption: {
      chains: string[];
      contracts: { [key: string]: any };
      createdAt: string;
      endDate: string;
      id: number;
      productId: number;
      productName: string;
      rate: number;
      roundId: number;
      startDate: string;
      updatedAt: string;
    };
    /**
     * 最近申购期
     */
    subscription: {
      chains: string[];
      contracts: { [key: string]: any };
      createdAt: string;
      endDate: string;
      id: number;
      productId: number;
      productName: string;
      rate: number;
      roundId: number;
      startDate: string;
      updatedAt: string;
    };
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
export const Carlyle = 'Carlyle - TAKIX\n';
export const iShares = 'iShares Core U.S. Aggregate Bond ETF';
export const KKR = 'KKR - KCOP';

export const BCRED_id = BCRED.replace(/[.\s]/g, '');
export const Carlyle_id = Carlyle.replace(/[.\s]/g, '');
export const iShares_id = iShares.replace(/[.\s]/g, '');
export const KKR_id = KKR.replace(/[.\s]/g, '');

export const productKeyToName = {
  [BCRED_id]: BCRED,
  [Carlyle_id]: Carlyle,
  [iShares_id]: iShares,
  [KKR_id]: KKR,
};

export interface StatisticsChartI {
  code: number;
  data: {
    /**
     * 产品名称
     */
    [BCRED]: DataItem[];
    [Carlyle]: DataItem[];
    [iShares]: DataItem[];
    [KKR]: DataItem[];
  };
  message: string;
}
