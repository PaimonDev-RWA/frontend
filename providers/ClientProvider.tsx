'use client';

import { queryClient } from '@/constants/api';
import { palette } from '@/constants/theme';
import { useInitMessageClient } from '@/hooks/messageClient/useInitMessageClient';
import { useSubscribeGraphql } from '@/hooks/messageClient/useSubscribeGraphql';
import { useNProgress } from '@/hooks/useNProgress';
import { useSubmitUserTxTrackingRetry } from '@/submission/submitTx/useSubmitUserTxTrackingRetry';
import { archivoFont } from '@/utils/fonts';
import { createTheme, CssBaseline, ThemeProvider } from '@dodoex/components';
import { QueryClientProvider } from '@tanstack/react-query';
import React from 'react';
import { ContractRequestProvider } from './ContractRequestProvider';
import { KYCProvider } from './KYCProvider';

function QueryClientAfterProvider({ children }: React.PropsWithChildren) {
  useSubscribeGraphql();

  return children;
}

export default function ClientProvider({ children }: React.PropsWithChildren) {
  useNProgress();
  useInitMessageClient();
  useSubmitUserTxTrackingRetry();

  const theme = createTheme({
    mode: 'light',
    lang: 'en',
    theme: {
      palette,
      typography: {
        fontFamily: archivoFont.style.fontFamily,
      },
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ContractRequestProvider>
        <QueryClientProvider client={queryClient}>
          <QueryClientAfterProvider>
            <KYCProvider>{children}</KYCProvider>
          </QueryClientAfterProvider>
        </QueryClientProvider>
      </ContractRequestProvider>
    </ThemeProvider>
  );
}
