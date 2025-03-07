import { UserRequestI } from '@/utils/types';
import { CardContainer } from './CardContainer';
import { Skeleton } from './Skeleton';

export interface DepositCardProps {
  productLogo: React.ReactNode;
  productFullname: React.ReactNode;
  chainLogo: React.ReactNode;
  chainName: React.ReactNode;
  userRequest: UserRequestI;
}

export const DepositCard = ({
  productLogo,
  productFullname,
  chainLogo,
  chainName,
  userRequest,
}: DepositCardProps) => {
  const { productId, productName, chainId, chainName, chainLogo } = userRequest;

  return (
    <CardContainer
      productLogo={productLogo}
      productFullname={productFullname}
      chainLogo={chainLogo}
      chainName={chainName}
      cardTopRight={<Skeleton variant="rectangular" width={200} height={15} />}
    >
      <Skeleton variant="rectangular" width="100%" height={48} />
      <div className="w-full h-7" />
      <Skeleton variant="rectangular" width="100%" height={48} />
    </CardContainer>
  );
};
