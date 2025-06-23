import Dialog from '@/components/Dialog';
import { ProductTermsOfUseUrl } from '@/constants/config';
import { KYC_URL } from '@/constants/url';
import { useProductNameByPathname } from '@/hooks/useProductNameByPathname';
import { useWalletStore } from '@dodoex/wallet-web3';
import snsWebSdk from '@sumsub/websdk';
import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';

/**
 * {
  "code": 0,
  "data": {
    "userId": "0xF859Fb7F8811a5016e9A5380b497957343f40476",
    "token": "_act-jwt-eyJhbGciOiJub25lIn0.eyJqdGkiOiJfYWN0LTgxNzUzZDZhLWM1MzgtNDY3ZS05NGNjLTE4YTg3NmZjOGU3MS12MiIsInVybCI6Imh0dHBzOi8vYXBpLnN1bXN1Yi5jb20ifQ.-v2",
    "proofs": [],
    "status": 0
  },
  "message": "请求成功"
}
  @see https://apifox.com/apidoc/shared/dc21f85c-434a-4811-9694-2bb46f7bf9b7/292898273e0
 */
type kycApiResponseType = {
  code: number;
  data: {
    userId: string;
    token: string;
    proofs: string[];
    status: number;
  };
  message: string;
};

/**
 * @param accessToken - access token that you generated on the backend
 * @param customI18nMessages - customized locale messages for current session (not required)
 *
 * @see https://docs.sumsub.com/docs/get-started-with-web-sdk#generate-sdk-access-token
 */
export function startVerification({
  accessToken,
  account,
  callback,
}: {
  accessToken: string;
  account: string | undefined;
  callback: () => void;
}) {
  const snsWebSdkInstance = snsWebSdk
    .init(
      accessToken,
      // token update callback, must return Promise
      // Access token expired
      // get a new one and pass it to the callback to re-initiate the WebSDK
      async () => {
        if (!account) {
          throw new Error('Account is required');
        }
        const response = await fetch(`${KYC_URL}?addr=${account}`, {
          method: 'GET',
          redirect: 'follow',
        });
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const result = (await response.json()) as kycApiResponseType;
        if (result.code != 0 || !result.data) {
          throw new Error(result.message);
        }
        const {
          data: { token },
        } = result;
        return token;
      },
    )
    .withConf({
      lang: 'en', //language of WebSDK texts and comments (ISO 639-1 format)
      // theme: 'dark' | 'light',
      theme: 'light',
    })
    .withOptions({
      addViewportTag: false,
      adaptIframeHeight: true,
      enableScrollIntoView: false,
    })
    // see below what kind of messages WebSDK generates
    .on('idCheck.onStepCompleted', (payload) => {
      console.log('onStepCompleted', payload);
    })
    .on('idCheck.onError', (error) => {
      console.log('onError', error);
    })
    .build();

  // you are ready to go:
  // just launch the WebSDK by providing the container element for it
  snsWebSdkInstance.launch('#sumsub-websdk-container');
}

type KYCContextValue =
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
      proofs: string[];
    }
  | {
      type: 'failed';
      token: string;
    };

export const KYCContext = React.createContext<KYCContextValue>({
  type: 'loading',
});

export function KYCProvider({ children }: React.PropsWithChildren) {
  const { account } = useWalletStore();
  const router = useRouter();

  const productName = useProductNameByPathname();

  const [failedDialogOpen, setFailedDialogOpen] = useState(false);

  const { data, refetch } = useQuery<KYCContextValue>({
    queryKey: ['common-kyc', account],
    queryFn: async () => {
      if (!account) {
        return {
          type: 'loading',
        };
      }
      const response = await fetch(`${KYC_URL}?addr=${account}`, {
        method: 'GET',
        redirect: 'follow',
      });
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const result = (await response.json()) as kycApiResponseType;
      if (result.code != 0 || !result.data) {
        throw new Error(result.message);
      }
      const {
        data: { token, proofs, status },
      } = result;

      if (status === 0) {
        return {
          type: 'unverified',
          token,
        };
      }

      if (status === 1) {
        return {
          type: 'pending',
        };
      }

      if (status === 3) {
        return {
          type: 'failed',
          token,
        };
      }

      return {
        type: 'verified',
        proofs,
      };
    },
    refetchInterval: 1000 * 60 * 30,
    refetchOnWindowFocus: false,
    initialData: {
      type: 'loading',
    },
  });

  useEffect(() => {
    if (data.type === 'failed') {
      setFailedDialogOpen(true);
    }
  }, [data.type]);

  return (
    <KYCContext.Provider value={data}>
      {children}

      {data.type === 'failed' && (
        <Dialog
          open={failedDialogOpen}
          onClose={() => setFailedDialogOpen(false)}
          bodyClassName="w-[420px]"
        >
          <div className="flex justify-between items-center bg-main">
            <div className="ml-5 text-xl font-medium">KYC verify failed</div>
            <button
              className="btn bg-[#2059FF] h-12 w-12"
              onClick={() => setFailedDialogOpen(false)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="26"
                height="26"
                viewBox="0 0 26 26"
                fill="none"
              >
                <path
                  d="M20.7011 7.27243L14.9735 13L20.7011 18.7276L18.7919 20.6368L13.0643 14.9092L7.33677 20.6368L5.42758 18.7276L11.1551 13L5.42758 7.27243L7.33677 5.36325L13.0643 11.0908L18.7919 5.36325L20.7011 7.27243Z"
                  fill="white"
                />
              </svg>
            </button>
          </div>
          <div className="bg-[#D9D9D9] h-px w-full" />
          <div className="flex flex-col gap-10 pt-4 px-5 pb-5">
            <div className="text-base text-[#00000080] font-medium">
              The information you submitted does not meet the requirements.
              <br />
              <br />
              <a
                className="underline text-[#2059FF]"
                href={ProductTermsOfUseUrl[productName]}
                target="_blank"
              >
                Please refer to the rules{'>'}
              </a>
            </div>
            <button
              className="basis-full btn flex-row items-center justify-center primary h-[52px] text-lg font-medium leading-[52px]"
              disabled={!data.token}
              onClick={() => {
                setFailedDialogOpen(false);
                router.push('/start-certification');
                // startVerification({
                //   token: data.token,
                //   account,
                //   callback: () => {
                //     refetch();
                //   },
                // });
              }}
            >
              Verify KYC again
            </button>
          </div>
        </Dialog>
      )}
    </KYCContext.Provider>
  );
}

export function useKYC() {
  return React.useContext(KYCContext);
}
