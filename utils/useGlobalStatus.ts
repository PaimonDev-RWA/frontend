"use client"

import { ChainConfig, ChainConfigs, SINGLE_CHAIN_ID } from '@/constants/config';
import { ChainId } from '@dodoex/api';
import { useMemo } from 'react';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface GlobalStatusState {
  openConnectWallet: boolean;
  chainId: ChainId;
  announcementReadTime: {
    [lastPublishTime: string]: string;
  };

  addAnnouncementReadTime: (params: {
    lastPublishTime: string;
    lang: string;
  }) => void;
}

export const useGlobalStatus = create<GlobalStatusState>()(
  persist(
    (set) => ({
      openConnectWallet: false,
      chainId: SINGLE_CHAIN_ID,
      announcementReadTime: {},

      addAnnouncementReadTime: ({ lang, lastPublishTime }) => {
        set((state) => {
          return {
            announcementReadTime: {
              ...state.addAnnouncementReadTime,
              [lang]: lastPublishTime,
            },
          };
        });
      },
    }),
    {
      name: 'global-status-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        announcementReadTime: state.announcementReadTime,
      }),
    },
  ),
);

export const useChainConfig = () => {
  const chainId = useGlobalStatus((state) => state.chainId);
  const config = useMemo(() => {
    return ChainConfigs[chainId]
  }, [chainId])

  return config ?? ChainConfig
}
