import SingleChainLogo from '@/assets/logo/single-chain.svg';
import TopNav from '@/components/nav/TopNav';
import ConnectWalletBtn from '@/components/walletConnect/ConnectWalletBtn';
import { DESCRIPTION, SINGLE_CHAIN_NAME, TITLE } from '@/constants/config';
import ClientProvider from '@/providers/ClientProvider';
import { LinguiClientProvider } from '@/providers/i18n/LinguiClientProvider';
import { manropeFont } from '@/utils/fonts';
import { setI18n } from '@lingui/react/server';
import clsx from 'clsx';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { getI18nInstance } from '../providers/i18n/appRouterI18n';
import './globals.css';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lang = 'en';
  const i18n = await getI18nInstance(lang);
  setI18n(i18n);

  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml"></link>
        <link rel="manifest" href="/manifest.json"></link>
      </head>
      <body className={clsx(manropeFont.className, 'bg-main')}>
        <LinguiClientProvider
          initialLocale={lang}
          initialMessages={i18n.messages}
        >
          <Suspense>
            <ClientProvider>
              <div className="flex h-screen overflow-hidden">
                <div className="flex-1 flex flex-col overflow-hidden">
                  <div className="flex flex-col">
                    <header className="flex justify-end items-center px-16 py-6 text-base">
                      <TopNav />

                      <div className="flex items-center gap-2">
                        <button
                          className="btn gap-2 bg-paperDarkContrast text-sm h-10 pr-4"
                          disabled
                        >
                          <SingleChainLogo />
                          <div className="inline-block">
                            {SINGLE_CHAIN_NAME}
                          </div>
                        </button>
                        <ConnectWalletBtn />
                      </div>
                    </header>
                  </div>
                  <main className="flex-1 flex flex-col overflow-y-auto">
                    {children}
                  </main>
                </div>
              </div>
            </ClientProvider>
          </Suspense>
        </LinguiClientProvider>
      </body>
    </html>
  );
}
