/* eslint-disable @typescript-eslint/no-explicit-any */
import { POST_TX_ACTIVITY_URL } from '@/constants/url';
import { useWalletStore } from '@dodoex/wallet-web3';
import { useSubmitTxStore } from './state';
import { SubmitTxTracking } from './types';

export async function submitUserTxTracking(
  options: Omit<SubmitTxTracking, 'failedTime'>,
  {
    isNotInsert,
  }: {
    isNotInsert?: boolean;
  } = {},
) {
  if (!options) {
    throw new Error('submitUserTxTracking options is not valid.');
  }
  if (typeof options.hash !== 'string') {
    const api = `messageClient.submitUserTxTracking error(tx)`;
    console.error('api:', api, 'params:', options);
    return undefined;
  }
  if (!isNotInsert) {
    useSubmitTxStore.getState().addSubmitTx(options);
  }
  return new Promise((resolve) => {
    const newOptions = { ...options };
    const isSafe = useWalletStore.getState().connected?.isSafe;
    if (isSafe && options.extra?.transactionReceipt) {
      newOptions.extra.transactionHash =
        options.extra.transactionReceipt.transactionHash;
    }

    const myHeaders = new Headers();
    myHeaders.append('Content-Type', 'application/json');

    fetch(POST_TX_ACTIVITY_URL, {
      method: 'POST',
      headers: myHeaders,
      body: JSON.stringify({
        chainId: options.chainId,
        txType: options.txType,
        user: options.from,
        hash: options.hash,
        extras: JSON.stringify(options.extras),
      }),
    })
      .then((response) => response.json())
      .then((result) => {
        if (result.code === 0) {
          useSubmitTxStore.getState().deleteSubmitTx(newOptions);
          resolve(true);
        } else {
          console.error(
            'submitUserTxTracking error:',
            'params:',
            newOptions,
            'error:',
            result,
          );
          resolve(false);
        }
      })
      .catch((error) => {
        useSubmitTxStore.getState().addSubmitTxFailed(newOptions);
        console.error('submitUserTxTracking error:', error);
        resolve(false);
      });
  });
}
