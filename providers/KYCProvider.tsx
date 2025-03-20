import Dialog from '@/components/Dialog';
import { HOST_URL } from '@/constants/config';
import { KYC_URL } from '@/constants/url';
import { useWalletStore } from '@dodoex/wallet-web3';
import { useQuery } from '@tanstack/react-query';
import React, { useEffect, useState } from 'react';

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
    client: {
      id: '67dba7d465cb860008e92984',
      entityName: 'demo demo',
      type: 'person',
      email: 'demo@example.com',
      personDetails: {
        firstName: 'demo',
        lastName: 'demo',
      },
      externalId: '0xF859Fb7F8811a5016e9A5380b497957343f40476',
      updatedAt: '2025-03-20T05:29:56.419Z',
      createdAt: '2025-03-20T05:29:56.419Z',
    },
    token:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJwYXlsb2FkIjoiWlRnd1lXVmlZamMzT0RCak9EUm1aalJtT0dKaVltTTRPR05sTlRReE9HVXdOR0UwTnpVeU1tTXpNakpqTldZd1pUVTFZakE1WldNek56UTRZemswTVRNMVlUWTJaRGxtT0Rsak16azBOMkk1T1RSbVlUVTJOVFExWldZM00yVmtaak0yT0RkbE1tUXlaakkyTVRCa1lUaGlZek15TldVMk5tVTRORFl6WW1JNFpUVTBOR1ZpTkdFek9HUmtaRGhsWkRaaE1XWXlaRFkzTjJJd09EQmlZV0poWldKa1ltWXhOalV6TWpaa09EYzVZalZqWlRjNVl6WmhPVEZrWVRZMk9UbGhOR0kzTWpWaE5UaGxOakl6TURjNE5UbG1aVFJoWlRFeU56TTJaR1l5TnpaaFlqY3hZVEl5TWprME1qazNNelkyWWpZMU5UUmpNbVZsWldJMU9HSmpZVEE0TVdVeU9XUTNNMkV6TVdReU5EZGpaRFV5TW1FMU5EVXhPRGRsWkdZek5qSXlOVGszTmpVM05UQXdZMlppTURVMlpUa3hZMkZoTWpNM05qUT0iLCJ1cmxzIjp7ImFwaSI6Imh0dHBzOi8vYXBpLmNvbXBseWN1YmUuY29tIiwic3luYyI6IndzczovL3hkcy5jb21wbHljdWJlLmNvbSIsImNyb3NzRGV2aWNlIjoiaHR0cHM6Ly94ZC5jb21wbHljdWJlLmNvbSJ9LCJvcHRpb25zIjp7ImhpZGVDb21wbHlDdWJlTG9nbyI6ZmFsc2UsImVuYWJsZUN1c3RvbUxvZ28iOnRydWUsImVuYWJsZVRleHRCcmFuZCI6dHJ1ZSwiZW5hYmxlQ3VzdG9tQ2FsbGJhY2tzIjp0cnVlLCJlbmFibGVOZmMiOmZhbHNlLCJpZGVudGl0eUNoZWNrTGl2ZW5lc3NBdHRlbXB0cyI6NSwiZG9jdW1lbnRJbmZsaWdodFRlc3RBdHRlbXB0cyI6MiwibmZjUmVhZEF0dGVtcHRzIjo1LCJlbmFibGVBZGRyZXNzQXV0b2NvbXBsZXRlIjp0cnVlLCJlbmFibGVXaGl0ZUxhYmVsaW5nIjpmYWxzZX0sImlhdCI6MTc0MjQ1Nzg5OCwiZXhwIjoxNzQyNDYxNDk4fQ.y2ymv9h51a85l_ARAmaz-NwaATXYSBlVWO4xBfk7-1g',
    checks: [
      {
        id: '67dbc0c1b9cbac0008274a04',
        entityName: 'demo demo',
        type: 'standard_screening_check',
        clientId: '67dba7d465cb860008e92984',
        status: 'complete',
        result: {
          outcome: 'clear',
        },
        updatedAt: '2025-03-20T07:16:19.108Z',
        createdAt: '2025-03-20T07:16:17.010Z',
      },
      {
        id: '67dbc021de67d000082411b5',
        entityName: 'demo demo',
        type: 'document_check',
        clientId: '67dba7d465cb860008e92984',
        documentId: '67dbb30165cb860008e92a4d',
        status: 'complete',
        result: {
          outcome: 'rejected',
        },
        updatedAt: '2025-03-20T07:15:16.458Z',
        createdAt: '2025-03-20T07:13:37.638Z',
      },
      {
        id: '67dbbf04b9cbac00082749a6',
        entityName: 'demo demo',
        type: 'document_check',
        clientId: '67dba7d465cb860008e92984',
        documentId: '67dbb30165cb860008e92a4d',
        status: 'complete',
        result: {
          outcome: 'clear',
        },
        updatedAt: '2025-03-20T07:08:53.373Z',
        createdAt: '2025-03-20T07:08:52.441Z',
      },
      {
        id: '67dbb849f013bb0008d7832b',
        entityName: 'demo demo',
        type: 'document_check',
        clientId: '67dba7d465cb860008e92984',
        documentId: '67dbb45a92e0130008e508e1',
        status: 'complete',
        result: {
          outcome: 'rejected',
        },
        updatedAt: '2025-03-20T06:40:26.990Z',
        createdAt: '2025-03-20T06:40:09.989Z',
      },
      {
        id: '67dbb6b0672d3300081b5be1',
        entityName: 'demo demo',
        type: 'document_check',
        clientId: '67dba7d465cb860008e92984',
        documentId: '67dbb30165cb860008e92a4d',
        status: 'complete',
        result: {
          outcome: 'clear',
        },
        updatedAt: '2025-03-20T06:33:21.562Z',
        createdAt: '2025-03-20T06:33:20.646Z',
      },
      {
        id: '67dbb56965cb860008e92aac',
        entityName: 'demo demo',
        type: 'standard_screening_check',
        clientId: '67dba7d465cb860008e92984',
        status: 'complete',
        result: {
          outcome: 'clear',
        },
        updatedAt: '2025-03-20T06:27:55.489Z',
        createdAt: '2025-03-20T06:27:53.350Z',
      },
    ],
    proofs: [
      '0x24c7236161fa203ed5a791966840ac205c0fef0195d48aaccfb7beca4f8c9486',
      '0xfb14e691be16634fedbaa58bb379e319b46be0d9920dabd5a315603bded75c0d',
      '0xf4e7101fcb9557d186a207d2a453e882a0ccea9e31d0e3a971317ef3c852ce13',
    ],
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
        proofs: string[];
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
  const [failedDialogOpen, setFailedDialogOpen] = useState(false);

  const { data, refetch } = useQuery<KYCContextValue['kyc']>({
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
        data: { checks, token, proofs },
      } = result;

      // const {
      //   data: { checks, token },
      // } = result;
      // const proofs = kycApiResponse.data.proofs;

      if (!checks || checks.length === 0) {
        return {
          type: 'unverified',
          token,
        };
      }

      const clearChecks = checks.filter(
        (check) =>
          check.status === 'complete' && check.result.outcome === 'clear',
      );

      if (clearChecks.length === 0) {
        return {
          type: 'failed',
          token,
        };
      }

      if (!proofs || proofs.length === 0 || !proofs[0]) {
        return {
          type: 'pending',
        };
      }

      return {
        type: 'verified',
        proofs,
      };
    },
    refetchInterval: 1000 * 60 * 5,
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
    <KYCContext.Provider value={{ kyc: data }}>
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
                href="https://www.google.com"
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
                startVerification({
                  token: data.token,
                  callback: () => {
                    refetch();
                  },
                });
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
