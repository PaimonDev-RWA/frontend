import { FC } from 'react';

const ComingSoon: FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100 p-4">
      <div className="text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
          Coming Soon
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-8">
          We are working hard on something awesome...
        </p>
        <div className="animate-spin">
          <div className="w-16 h-16 border-4 border-gray-800 border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>
      </div>
    </div>
  );
};

export default function Aircraft() {
  return <ComingSoon />;
}
