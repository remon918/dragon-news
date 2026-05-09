import Image from 'next/image';
import React from 'react';
import avatar from "@/assets/user.png";
import Link from 'next/link';
import NavLink from './NavLink';

const Navbar = () => {
    return (
        <div className='flex justify-between items-center gap-15 md:gap-55 mx-10 md:mx-27 mt-4'>
            <div></div>
            <ul className='flex justify-center items-center gap-7 md:gap-15 font-medium text-gray-500'>
                <li><NavLink href={"/"}>Home</NavLink></li>
                <li><NavLink href={"/about-us"}>About</NavLink></li>
                <li><NavLink href={"/career"}>Career</NavLink></li>
                
            </ul>
            <div className="flex justify-center items-center gap-2">
                <Image className='mx-auto' src={avatar} width={30} height={30} alt='avatar'></Image>
                <button className='btn bg-purple-500 text-white'><Link href={"/login"}>Login</Link></button>
            </div>
        </div>
    );
};

export default Navbar;