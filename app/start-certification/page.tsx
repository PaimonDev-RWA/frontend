'use client';

import { startVerification, useKYC } from '@/providers/KYCProvider';
import { useWalletStore } from '@dodoex/wallet-web3';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Page() {
  const { account } = useWalletStore();
  const kyc = useKYC();
  const queryClient = useQueryClient();

  const router = useRouter();

  useEffect(() => {
    if (
      kyc.type === 'verified' ||
      kyc.type === 'pending' ||
      kyc.type === 'loading'
    ) {
      router.push('/');
    }
  }, [kyc.type, router]);

  useEffect(() => {
    if (kyc.type === 'unverified' || kyc.type === 'failed') {
      startVerification({
        accessToken: kyc.token,
        account,
        callback: () => {
          // queryClient.invalidateQueries({
          //   queryKey: ['common-kyc'],
          // });
          // router.push('/');
        },
      });
    }
  }, [account, kyc?.token, kyc?.type]);

  return (
    <div className="bg-[#ffffff]">
      <div className="w-[544px] mx-auto py-[64px] pb-[282px] text-center relative">
        <div className="flex justify-between items-center mb-[48px]">
          <span className="text-[30px] leading-[38px] font-medium">
            Identity Verification
          </span>
          <button
            className="btn text-sm h-10 px-4 rounded-lg bg-paperContrast"
            onClick={() => {
              router.push('/');
              queryClient.invalidateQueries({
                queryKey: ['common-kyc'],
              });
            }}
          >
            Return
          </button>
        </div>

        <div
          id="sumsub-websdk-container"
          className="min-h-600px flex justify-center items-center"
        ></div>
      </div>
    </div>
  );
}
