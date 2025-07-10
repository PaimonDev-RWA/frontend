import { ProductName } from '@/constants/config';
import { usePathname } from 'next/navigation';

export function useProductNameByPathname() {
  const pathname = usePathname();
  const path = pathname.split('/')[1];

  switch (path) {
    case 'spcx':
      return ProductName.SpaceX;
    case 'xai':
      return ProductName.XAI
    case 'strp':
      return ProductName.STRP
    case 'crsr':
      return ProductName.CRSR
    default:
      return ProductName.BCRED;
  }
}
