import { HOST_URL } from '@/constants/config';
import { KYC_URL } from '@/constants/url';
import { useWalletStore } from '@dodoex/wallet-web3';
import { useQuery } from '@tanstack/react-query';
import React from 'react';

let complycube = {};

export function startVerification({
  token,
  onComplete,
  onModalClose,
  onError,
  callback,
}: {
  token: string;
  onComplete?: (data: any) => void;
  onModalClose?: () => void;
  onError?: (error: any) => void;
  callback: () => void;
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
      callback();
    },
    onModalClose: function () {
      // Handle the modal closure attempt
      //Close the modal
      complycube.updateSettings({ isModalOpen: false });
      onModalClose?.();
      callback();
    },
    onError: function ({ type, message }) {
      if (type === 'token_expired') {
        // Request a new SDK token
      } else {
        // Handle other errors
        console.error(message);
      }
      onError?.(type, message);
      callback();
    },
  });
}

const kycApiResponse = {
  code: 0,
  data: {
    token:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJwYXlsb2FkIjoiWlRnd1lXVmlZamMzT0RCak9EUm1aalJtT0dKaVltTTRPR05sTlRReE9HVXdOR0UwTnpVeU1tTXpNakpqTldZd1pUVTFZakE1WldNek56UTRZemswTVROa1pUYzNaRGMzWW1VME5UZ3pORE5sWkdKbFptUmtOelF3WkdReU1UY3hOamhqWXpRd01qRTBNMk5oTTJaaVltSXpNV0ppTlRSaE0yWm1ZV1F5TVRVNVlqQmlNMkl3TW1aaFlqYzBOekV6T0RRME1XSmlPVGxoWWpGbU5tUTBOMlV4TTJFNE9HRmxZalEwTURWaVptWTVaakkzWkRWa04yUTNNemxpTW1KbU1UYzROV014WTJNd01qUXpPRFJrWmpsaVpEQmhNV1k0TXpnMk0yTTBOMkZrWkRreE5HTTFZVEppWTJFMU1HSTJZVE5pTUdSak9EUTBPRE0yWkdOalpHVm1NMlJpTUdaaVlUQTJPVGt3TVRZeE9EWmtNVEU0TXpKa1pqQTVaREF5IiwidXJscyI6eyJhcGkiOiJodHRwczovL2FwaS5jb21wbHljdWJlLmNvbSIsInN5bmMiOiJ3c3M6Ly94ZHMuY29tcGx5Y3ViZS5jb20iLCJjcm9zc0RldmljZSI6Imh0dHBzOi8veGQuY29tcGx5Y3ViZS5jb20ifSwib3B0aW9ucyI6eyJoaWRlQ29tcGx5Q3ViZUxvZ28iOmZhbHNlLCJlbmFibGVDdXN0b21Mb2dvIjp0cnVlLCJlbmFibGVUZXh0QnJhbmQiOnRydWUsImVuYWJsZUN1c3RvbUNhbGxiYWNrcyI6dHJ1ZSwiZW5hYmxlTmZjIjpmYWxzZSwiaWRlbnRpdHlDaGVja0xpdmVuZXNzQXR0ZW1wdHMiOjUsImRvY3VtZW50SW5mbGlnaHRUZXN0QXR0ZW1wdHMiOjIsIm5mY1JlYWRBdHRlbXB0cyI6NSwiZW5hYmxlQWRkcmVzc0F1dG9jb21wbGV0ZSI6dHJ1ZSwiZW5hYmxlV2hpdGVMYWJlbGluZyI6ZmFsc2V9LCJpYXQiOjE3NDI0NDcxNjAsImV4cCI6MTc0MjQ1MDc2MH0.DA3yUDhksqY0tbzpzj09GSmUoXw4UmYZ42xiO-iE2lI',
    checks: [],
    proofs: [],
  },
  message: '请求成功',
};

interface KYCContextValue {
  kyc:
    | {
        type: 'loading';
      }
    | {
        type: 'unverified';
        token: string;
      }
    | {
        type: 'pending';
      }
    | {
        type: 'verified';
        proofs: string;
      }
    | {
        type: 'failed';
        token: string;
      };
}

export const KYCContext = React.createContext<KYCContextValue>({
  kyc: {
    type: 'loading',
  },
});

export function KYCProvider({ children }: React.PropsWithChildren) {
  const { account } = useWalletStore();

  const { data } = useQuery<KYCContextValue['kyc']>({
    queryKey: ['common-kyc', account],
    queryFn: async () => {
      if (!account) {
        return {
          type: 'loading',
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
      if (result.code != 0 || !result.data) {
        throw new Error(result.message);
      }
      const {
        data: { checks, token },
      } = result;

      if (!checks || checks.length === 0) {
        return {
          type: 'unverified',
          token,
        };
      }

      if (checks.length !== 0) {
        return {
          type: 'pending',
          token,
        };
      }

      return {
        type: 'failed',
        token,
      };
    },
    refetchInterval: 1000 * 60 * 5,
    initialData: {
      type: 'loading',
    },
  });

  return (
    <KYCContext.Provider value={{ kyc: data }}>{children}</KYCContext.Provider>
  );
}

export function useKYC() {
  return React.useContext(KYCContext);
}
