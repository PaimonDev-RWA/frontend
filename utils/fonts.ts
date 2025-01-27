import { Archivo } from 'next/font/google';

export const archivoFont = Archivo({
  // weight: ['400', '500', '600'],
  // If loading a variable font, you don't need to specify the font weight
  weight: 'variable',
  subsets: ['latin'],
  display: 'auto',
  fallback: ['PingFangSC-Regular', '"Microsoft YaHei"', 'sans-serif'],
});
