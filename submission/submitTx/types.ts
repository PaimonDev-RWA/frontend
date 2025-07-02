export interface SubmitTxTracking {
  key?: string;
  hash: string;
  chainId: number;
  from: string;
  to?: string;
  nonce?: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  extra?: any;
  failedTime: number;

  /**
   * 额外信息 其他交易 {period, amount} Approval {token, name, symbol, amount}
   */
  extras?: Record<string, unknown>;
  /**
   * 'RWATokenClaimed'-claim rwaToken, 'RedemptionRequested' - 申请赎回, 'RedeemCanceled'-取消赎回, 'USDCClaimed' - claim usdc, 'Approval' - approval token, 'RequestSubscribeCancel' - 取消申购, 'RequestSubscribe'-申请申购
   */
  txType?: string;
}
