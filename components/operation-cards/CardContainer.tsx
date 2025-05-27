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
    <div className="md:bg-[#FFFFFF]">
      <div className="bg-white md:bg-transparent flex md:items-center justify-between px-5 md:px-7 pt-5 pb-[19px] border-b border-[#D9D9D9] flex-col md:flex-row">
        <div className="flex items-center gap-2">
          <div className="flex items-end">
            {productLogo}
            <div className="ml-[-8px] z-1">{chainLogo}</div>
          </div>
          <div className="flex flex-col items-start gap-1">
            {productFullname}
            <div className="hidden md:flex">{chainName}</div>
            <div className="flex md:hidden">{cardTopRight}</div>
          </div>
        </div>
      </div>
      <div className="md:px-7 md:py-10">{children}</div>
    </div>
  );
};
