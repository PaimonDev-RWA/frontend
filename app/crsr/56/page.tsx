'use client';

import { ChainId } from '@dodoex/api';
import Page from '../page';
import { useEffect } from 'react';
import { useGlobalStatus } from '@/utils/useGlobalStatus';


export default function BSCPage() {
  useEffect(() => {
    useGlobalStatus.setState({ chainId: ChainId.BSC })  
  }, [])

  return <Page />
}
