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
      [property: string]: any;
    }[];
    intro: {
      assetAllocation: {
        'Equity/Structured Finance Investments': number;
        'Senior Secured Debt': number;
        [property: string]: any;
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
        [property: string]: any;
      }[];
      topFiveIndustries: {
        'Commercial Services & Suppliers': number;
        'Health Care Providers & Services': number;
        Insurance: number;
        'Professional Services': number;
        Software: number;
        [property: string]: any;
      };
      /**
       * AUM for bcred
       */
      totalValue: string;
      [property: string]: any;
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
      [property: string]: any;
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
      [property: string]: any;
    };
    [property: string]: any;
  };
  message: string;
  [property: string]: any;
}

export interface StatisticsChartI {
  code: number;
  data: {
    /**
     * 产品名称
     */
    BCRED: {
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
      [property: string]: any;
    }[];
    [property: string]: any;
  };
  message: string;
  [property: string]: any;
}
