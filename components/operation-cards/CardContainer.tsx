export interface CardContainerProps {
  productLogo: React.ReactNode;
  productFullname: React.ReactNode;
  chainLogo: React.ReactNode;
  chainName: React.ReactNode;
  cardTopRight: React.ReactNode;
  children: React.ReactNode;
}

export const CardContainer = ({
  productLogo,
  productFullname,
  chainLogo,
  chainName,
  cardTopRight,
  children,
}: CardContainerProps) => {
  return (
    <div className="bg-[#FFFFFF]">
      <div className="flex items-center justify-between px-7 pt-5 pb-[19px] border-b border-[#D9D9D9]">
        <div className="flex items-center gap-2">
          <div className="flex items-end">
            {productLogo}
            <div className="ml-[-8px] z-1">{chainLogo}</div>
          </div>
          <div className="flex flex-col items-start gap-1">
            {productFullname}
            {chainName}
          </div>
        </div>
        {cardTopRight}
      </div>
      <div className="px-7 py-10">{children}</div>
    </div>
  );
};
