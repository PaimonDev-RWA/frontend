import { useWalletStore } from '@dodoex/wallet-web3';
import clsx from 'clsx';
import React from 'react';
import Dialog from '../Dialog';
import AccountPage from './AccountPage';
import ConnectPage from './ConnectPage';

export default function WalletDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { account } = useWalletStore();

  const [showSendTokenPage, setShowSendTokenPage] = React.useState(false);
  const [showReceiveTokenPage, setShowReceiveTokenPage] = React.useState(false);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      bodyClassName={clsx('md:w-[420px]', { 'h-[80vh]': account })}
    >
      {account ? (
        <>
          <AccountPage
            onClose={onClose}
            setShowSendTokenPage={setShowSendTokenPage}
            setShowReceiveTokenPage={setShowReceiveTokenPage}
          />
        </>
      ) : (
        <ConnectPage onClose={onClose} />
      )}
    </Dialog>
  );
}
