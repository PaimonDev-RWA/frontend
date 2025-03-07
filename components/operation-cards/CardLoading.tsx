import { CardContainer } from './CardContainer';
import { Skeleton } from './Skeleton';

export const CardLoading = () => {
  return (
    <CardContainer
      productLogo={<Skeleton variant="circular" width={36} height={36} />}
      productFullname={
        <Skeleton variant="rectangular" width={100} height={20} />
      }
      chainLogo={<Skeleton variant="circular" width={16} height={16} />}
      chainName={<Skeleton variant="rectangular" width={60} height={13} />}
      cardTopRight={<Skeleton variant="rectangular" width={200} height={15} />}
    >
      <Skeleton variant="rectangular" width="100%" height={48} />
      <div className="w-full h-7" />
      <Skeleton variant="rectangular" width="100%" height={48} />
    </CardContainer>
  );
};
