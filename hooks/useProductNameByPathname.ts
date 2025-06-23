import { ProductName } from '@/constants/config';
import { usePathname } from 'next/navigation';

export function useProductNameByPathname() {
  const pathname = usePathname();
  const path = pathname.split('/')[1];

  switch (path) {
    case 'spcx':
      return ProductName.SpaceX;

    default:
      return ProductName.BCRED;
  }
}
