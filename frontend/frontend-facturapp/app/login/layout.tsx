'use client';

import SideLogin from '@/app/ui/login/side-login';
import Stepper from '@/app/ui/register/Stepper';
import { inter } from '@/app/ui/fonts';
import '@/app/ui/css/modules.css'
import Image from 'next/image';
import { usePathname } from 'next/navigation';
 
export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  let currentStep = 1;

  if (pathname.includes('/code-verification')) currentStep = 2;
  if (pathname.includes('/confirm-account')) currentStep = 3;

  return (
    <div className= {`${inter.className} flex h-screen flex-col md:flex-row md:overflow-hidden`}>

      <div className="w-full flex-none md:w-1/5">
        <SideLogin />
      </div>
      
      <div className="grow md:px-[20rem] color-back-form items-center justify-center flex flex-col">
          {children}
      </div>
        
    </div>
  );
}