import { HOST_URL } from '@/constants/config';
import { KYC_URL } from '@/constants/url';
import { StatisticsI } from '@/utils/types';
import { useWalletStore } from '@dodoex/wallet-web3';
import { useQuery } from '@tanstack/react-query';
import React from 'react';

let complycube = {};

function startVerification({
  token,
  onComplete,
  onModalClose,
  onError,
}: {
  token: string;
  onComplete: (data: any) => void;
  onModalClose: () => void;
  onError: (error: any) => void;
}) {
  // @ts-ignore
  complycube = ComplyCube.mount({
    token,
    containerId: 'complycube-mount',
    stages: [
      {
        name: 'intro',
        options: {
          heading: 'We need to verify your identity',
          message: [
            'In order to open an account, we need to check a few things.',
            'This will take only a moment',
          ],
          startButtonText: 'Start Verification',
        },
      },
      'userConsentCapture',
      {
        name: 'documentCapture',
        options: {
          crossDeviceOnly: true,
          documentTypes: {
            passport: true,
            driving_license: false,
            national_identity_card: true,
            residence_permit: {
              country: 'GB',
            },
          },
        },
      },
      {
        name: 'faceCapture',
        options: {
          mode: 'video',
        },
      },
      {
        name: 'poaCapture',
        options: {
          documentTypes: {
            bank_statement: true,
            utility_bill: false,
          },
        },
      },
      {
        name: 'completion',
        options: {
          heading: 'Thank you for completing the process',
          message: ['we will get in touch shortly'],
        },
      },
    ],
    onComplete: function (data) {
      // Using the data attributes returned, request your
      // backend server to perform the necessary ComplyCube checks
      console.info('Capture complete');
      onComplete?.(data);
    },
    onModalClose: function () {
      // Handle the modal closure attempt
      //Close the modal
      complycube.updateSettings({ isModalOpen: false });
      onModalClose?.();
    },
    onError: function ({ type, message }) {
      if (type === 'token_expired') {
        // Request a new SDK token
      } else {
        // Handle other errors
        console.error(message);
      }
      onError?.(type, message);
    },
  });
}

const kycApiResponse = {
  code: 0,
  data: {
    client: {
      id: '67cbd6200476440008d87c3a',
      type: 'person',
      email: 'demo@example.com',
      personDetails: {
        firstName: 'demo',
        lastName: 'demo',
      },
      externalId: '0xC6Fc7a280915572c233F281e4Ef872F1c9bF3430',
      updatedAt: '2025-03-08T05:31:12.681Z',
      createdAt: '2025-03-08T05:31:12.681Z',
    },
    token:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJwYXlsb2FkIjoiTlRJM00yUXpZalUxT1RoaFltRTNOVFl3TkRnM056UTFPVGN6WVRjMlpqVmtZekJoT0dFM1pUTTVZemxpTVdVMVpEQmhOelE1TW1NeE5UWmpOV1UyTXpOaFl6ZGtPREU1T1RNd05EVXhaVEJoTm1NeU16SmxabUZrTkdVNFkyVTBaRFZsWVRFd1lqazJaV05rT0dJMFpqVTVPR0U0TlRsa1l6UTJObVl4T0RjME9EYzRZVFF5TWpZeVkySTNOV1l5WXprMlpUaGtaRE5qTVRnMU1XWTFZamxsTkRZd05HUmpZamxqWVdGbE5USmxNamxpTnpSbFpXVXpNRGxtTUdZek0yVXpOalpsTXpNellXWXlOMlprWXpZMU9XWTJaRE0yT0Roa04yWmlaRGxqWldRd05qVmlZelV4WW1FeU5Ea3pOek5rTVRNME56STFORGMyTnpkaVl6VXhNREV6TUdRek9XWmxOVEk1WWpCbU9XTmpOREE1WmpZMk5qTmlaak00IiwidXJscyI6eyJhcGkiOiJodHRwczovL2FwaS5jb21wbHljdWJlLmNvbSIsInN5bmMiOiJ3c3M6Ly94ZHMuY29tcGx5Y3ViZS5jb20iLCJjcm9zc0RldmljZSI6Imh0dHBzOi8veGQuY29tcGx5Y3ViZS5jb20ifSwib3B0aW9ucyI6eyJoaWRlQ29tcGx5Q3ViZUxvZ28iOmZhbHNlLCJlbmFibGVDdXN0b21Mb2dvIjp0cnVlLCJlbmFibGVUZXh0QnJhbmQiOnRydWUsImVuYWJsZUN1c3RvbUNhbGxiYWNrcyI6dHJ1ZSwiZW5hYmxlTmZjIjp0cnVlLCJpZGVudGl0eUNoZWNrTGl2ZW5lc3NBdHRlbXB0cyI6NSwiZG9jdW1lbnRJbmZsaWdodFRlc3RBdHRlbXB0cyI6MiwibmZjUmVhZEF0dGVtcHRzIjo1LCJlbmFibGVBZGRyZXNzQXV0b2NvbXBsZXRlIjp0cnVlLCJlbmFibGVXaGl0ZUxhYmVsaW5nIjpmYWxzZX0sImlhdCI6MTc0MTQxMTg3MywiZXhwIjoxNzQxNDE1NDczfQ.wgBB7e-FkAzwtOrY_VyC73EGJy0X9lfRXIsLX6av2Lg',
    checks: [],
  },
  message: '请求成功',
};

interface KYCContextValue {
  type: 'loading' | 'unverified' | 'pending' | 'verified' | 'failed';
  token: string | null;
}

export const KYCContext = React.createContext<KYCContextValue>({
  type: 'loading',
  token: null,
});

export function KYCProvider({ children }: React.PropsWithChildren) {
  const { account } = useWalletStore();

  const { data } = useQuery<KYCContextValue>({
    queryKey: ['common-kyc', account],
    queryFn: async () => {
      if (!account) {
        return {
          type: 'unverified',
          token: null,
        };
      }
      const response = await fetch(
        `${KYC_URL}?addr=${account}&hostReferrer=${HOST_URL}`,
        {
          method: 'GET',
          redirect: 'follow',
        },
      );
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const result = (await response.json()) as typeof kycApiResponse;
      if (result.code != 200 || !result.data || !result.data.checks) {
        throw new Error(result.message);
      }
      const {
        data: { checks, token },
      } = result;
      if (checks.length !== 0) {
        return {
          type: 'pending',
          token,
        };
      }
      return {
        type: 'verified',
        token,
      };
    },
    initialData: {
      type: 'loading',
      token: null,
    },
  });

  return <KYCContext.Provider value={data}>{children}</KYCContext.Provider>;
}

export function useKYC() {
  return React.useContext(KYCContext);
}
