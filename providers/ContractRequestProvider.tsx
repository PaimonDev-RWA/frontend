import { useInitContractRequest } from '@/hooks/useInitContractRequest';
import { ContractRequests } from '@dodoex/contract-request';
import React from 'react';

interface ContractRequestContextValue {
  contractRequests: ContractRequests | null;
}

export const ContractRequestContext =
  React.createContext<ContractRequestContextValue>({
    contractRequests: null,
  });

export function ContractRequestProvider({ children }: React.PropsWithChildren) {
  const contractRequests = useInitContractRequest();

  return (
    <ContractRequestContext.Provider value={{ contractRequests }}>
      {children}
    </ContractRequestContext.Provider>
  );
}

export function useContractRequest() {
  return React.useContext(ContractRequestContext);
}
