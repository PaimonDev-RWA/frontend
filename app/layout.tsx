import DiscordLogo from '@/assets/discord.svg';
import LogoAndText from '@/assets/logo/logo-and-text.svg';
import MediumLogo from '@/assets/medium.svg';
import TelegramLogo from '@/assets/telegram.svg';
import XLogo from '@/assets/x.svg';
import TopNav from '@/components/nav/TopNav';
import {
  DESCRIPTION,
  TITLE,
} from '@/constants/config';
import ClientProvider from '@/providers/ClientProvider';
import { LinguiClientProvider } from '@/providers/i18n/LinguiClientProvider';
import { archivoFont } from '@/utils/fonts';
import { setI18n } from '@lingui/react/server';
import clsx from 'clsx';
import type { Metadata, Viewport } from 'next';
import { Suspense } from 'react';
import { getI18nInstance } from '../providers/i18n/appRouterI18n';
import './globals.css';
import MobileNav from '@/components/nav/MobileNav';
import { DisclaimerModal } from '@/components/DisclaimerModal';
import WalletBtnWithNetwork from '@/components/walletConnect/WalletBtnWithNetwork';
import { headers } from 'next/headers';
import RefuseRegionPage from '@/components/RefuseRegionPage';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
};

export const viewport: Viewport = {
  themeColor: '#2059ff',
  width: 'device-width',
  initialScale: 1,
  userScalable: true,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lang = 'en';
  const i18n = await getI18nInstance(lang);
  const headerList = headers();
  const isRefuseRegion = headerList.get('refuse-region') === '1';
  setI18n(i18n);

  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml"></link>
        <link rel="manifest" href="/manifest.json"></link>
      </head>
      <body className={clsx(archivoFont.className, 'bg-main')}>
        <LinguiClientProvider
          initialLocale={lang}
          initialMessages={i18n.messages}
        >
          <Suspense>
            <ClientProvider>
              {isRefuseRegion ? <RefuseRegionPage /> : <>
                <header className="fixed inset-x-0 top-0 z-40 bg-main flex justify-end items-center px-4 md:px-16 md:py-6 text-base h-[60px] md:h-auto">
                  <TopNav />
                  <MobileNav />
                  <DisclaimerModal />
                  <WalletBtnWithNetwork />
                </header>
                <main className="pt-[60px] md:pt-[88px] flex flex-col">
                  {children}
                </main>
                <footer className="grow pt-10 md:pt-20 px-4 md:px-10 pb-20 bg-gradient-to-t from-[#F8FAFE] to-[#F8FAFE] bg-[#F9FAFB]">
                  <div className="flex justify-between items-start flex-col md:flex-row">
                    <div className="m-auto md:m-0">
                      <LogoAndText
                        className="hidden md:block"
                        style={{ width: 156, height: 32 }}
                      />
                      <div className="mt-4 w-auto md:w-[320px] text-sm md:text-base text-secondary">
                        Democratize Wall Street investment opportunities for all
                        investors.
                      </div>
                      <div className="mt-7 flex items-center gap-3 flex-col md:flex-row w-[320px] md:w-auto">
                        <a
                          href="https://discord.com/invite/uFF7VNF3"
                          target="_blank"
                          className="px-4 h-8 flex items-center justify-center gap-2 bg-[#0000000A] rounded-full hover:bg-[#000]/10 text-base font-semibold w-full md:w-auto"
                        >
                          <DiscordLogo />
                          Have questions? Contact us
                        </a>
                        <div className="flex gap-3 w-full justify-between md:w-auto">
                          <a
                            href="https://x.com/Paimon_Finance"
                            target="_blank"
                            className="flex-1 md:w-8 h-8 flex items-center justify-center bg-[#0000000A] rounded-full hover:bg-[#000]/10"
                          >
                            <XLogo />
                          </a>
                          <a
                            href="https://t.me/paimon_rwa"
                            target="_blank"
                            className="flex-1 md:w-8 h-8 flex items-center justify-center bg-[#0000000A] rounded-full hover:bg-[#000]/10"
                          >
                            <TelegramLogo />
                          </a>
                          <a
                            href="https://medium.com/@Paimon.Finance"
                            target="_blank"
                            className="flex-1 md:w-8 h-8 flex items-center justify-center bg-[#0000000A] rounded-full hover:bg-[#000]/10"
                          >
                            <MediumLogo />
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-16 flex-col md:flex-row mt-16 md:mt-0">
                      <div className="flex flex-col items-start gap-7">
                        <div className="text-base font-semibold text-primary">
                          Products
                        </div>
                        <div className="flex flex-col items-start gap-4 min-w-[267px]">
                          <a
                            href="/"
                            className="text-base font-normal text-primary hover:text-secondary"
                          >
                            Paimon High Yield Token (HYD)
                          </a>
                          <a
                            href="/spcx/177"
                            className="text-base font-normal text-primary hover:text-secondary"
                          >
                            Paimon SpaceX SPV Token (SPCX)
                          </a>
                          <a
                            href={`/xai`}
                            className="text-sm md:text-base font-normal text-primary hover:text-secondary"
                          >
                          Paimon xAI SPV Token (XAI)
                          </a>
                          <a
                            href={`/strp`}
                            className="text-sm md:text-base font-normal text-primary hover:text-secondary"
                          >
                            Paimon Stripe SPV Token (STRP)
                          </a>
                          <a
                            href={`/crsr`}
                            className="text-sm md:text-base font-normal text-primary hover:text-secondary"
                          >
                            Paimon Cursor AI SPV Token(CRSR)
                          </a>
                          <a
                            href="/aircraft"
                            className="text-base font-normal text-primary hover:text-secondary"
                          >
                            Paimon A320 Leasing Token
                          </a>
                        </div>
                      </div>
                      {/* <div className="flex flex-col items-start gap-7">
                        <div className="text-base font-semibold text-primary">
                          Partners
                        </div>
                        <div className="flex flex-col items-start gap-4">
                          <a
                            href="https://www.taurus-fin.com/"
                            target="_blank"
                            className="text-base font-normal text-primary hover:text-secondary"
                          >
                            Taurus
                          </a>
                          <a
                            href="https://www.coinbase.com/"
                            target="_blank"
                            className="text-base font-normal text-primary hover:text-secondary"
                          >
                            Coinbase
                          </a>
                          <a
                            href="https://www.bnbchain.org/"
                            target="_blank"
                            className="text-base font-normal text-primary hover:text-secondary"
                          >
                            BNB Chain
                          </a>
                        </div>
                      </div> */}
                      <div className="flex flex-col items-start gap-7">
                        <div className="text-base font-semibold text-primary">
                          Company
                        </div>
                        <div className="flex flex-col items-start gap-4">
                          <a
                            href="https://drive.google.com/file/d/1v_FpFb5gnXTBakMZgE4LR-hAJgmicFRj/view?usp=sharing"
                            className="text-base font-normal text-primary hover:text-secondary"
                            target="_blank"
                          >
                            Security Audit Report
                          </a>
                          <a
                            href="mailto:gliu@paimon.finance"
                            className="text-base font-normal text-primary hover:text-secondary"
                            target="_blank"
                          >
                            Partnership Request
                          </a>
                          <a
                            href="/PAIMON_FINANCE_PRIVACY_POLICY_v260625.pdf"
                            className="text-base font-normal text-primary hover:text-secondary"
                            target="_blank"
                          >
                            Privacy Policy
                          </a>
                          <a
                            // href="/"
                            className="text-base font-normal text-secondary hover:text-secondary cursor-not-allowed"
                          >
                            Contact us
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-12 text-left text-base text-secondary">
                    © 2025 Paimon Finance. All rights reserved.
                  </div>
                </footer>
              </>}
            </ClientProvider>
          </Suspense>
        </LinguiClientProvider>

        {/* https://docs.sumsub.com/docs/get-started-with-web-sdk#generate-sdk-access-token */}
        {/* iframe will be inserted as a child element */}
        {/* <Script
          src="https://static.sumsub.com/idensic/static/sns-websdk-builder.js"
          strategy="lazyOnload"
        /> */}
        {/* <div id="sumsub-websdk-container"></div> */}
        {/* <div id="sumsub-websdk-container"></div> */}
      </body>
    </html>
  );
}
