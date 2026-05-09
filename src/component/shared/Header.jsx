import React from 'react';
import logo from "@/assets/logo.png";
import Image from 'next/image';
import { format } from "date-fns";

const header = () => {
    return (
        <div className='text-center py-5 space-y-2'>
            <Image className='mx-auto' src={logo} width={300} height={200} alt='logo'></Image>
            <p className='text-gray-400 text-sm font-medium'>Journalism Without Fear or Favour</p>
            <p className='text-gray-400 text-sm font-semibold'>{format(new Date(), "EEEE, MMM dd, yyyy")}</p>
        </div>
    );
};

export default header;