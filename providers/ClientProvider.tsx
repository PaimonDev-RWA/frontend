'use client';

import { queryClient } from '@/constants/api';
import { palette } from '@/constants/theme';
import { useNProgress } from '@/hooks/useNProgress';
import { useSubmitUserTxTrackingRetry } from '@/submission/submitTx/useSubmitUserTxTrackingRetry';
import { archivoFont } from '@/utils/fonts';
import { createTheme, CssBaseline, ThemeProvider } from '@dodoex/components';
import { QueryClientProvider } from '@tanstack/react-query';
import React from 'react';
import { ContractRequestProvider } from './ContractRequestProvider';
import { KYCProvider } from './KYCProvider';

export default function ClientProvider({ children }: React.PropsWithChildren) {
  useNProgress();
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
          <KYCProvider>{children}</KYCProvider>
        </QueryClientProvider>
      </ContractRequestProvider>
    </ThemeProvider>
  );
}
