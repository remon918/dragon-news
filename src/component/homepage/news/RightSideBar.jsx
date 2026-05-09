import React from 'react';
import { FaGithub, FaGoogle } from 'react-icons/fa';

const RightSideBar = () => {
    return (
        <div className='space-y-2'>
            <h2 className='font-semibold md:text-lg '>Login with</h2>
            <div className="flex flex-col gap-2">
                <button className='btn border-blue-500 text-blue-500'><FaGoogle />Login with Google</button>
            </div>
            <div className="flex flex-col gap-2">
                <button className='btn'> <FaGithub />Login with Github</button>
            </div>
        </div>
    );
};

export default RightSideBar;