'use client';

import { ChainId } from '@dodoex/api';
import Page from '../page';
import { useEffect } from 'react';
import { useGlobalStatus } from '@/utils/useGlobalStatus';


export default function HashkeyPage() {
  useEffect(() => {
    useGlobalStatus.setState({ chainId: ChainId.HASHKEY })  
  }, [])

  return <Page />
}
