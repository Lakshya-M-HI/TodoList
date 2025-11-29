import React from 'react'

const Navbar = () => {
    return (
        <nav className="flex justify-between items-center text-white bg-slate-900 p-2">
            <span className="font-bold text-xl sm:mx-8">iTask</span>
            <ul className='flex items-center gap-8 sm:mx-12 font-semibold'>
                <li className="transition-all ease-in-out duration-150 hover:scale-105 cursor-pointer">Home</li>
                <li className="transition-all ease-in-out duration-150 hover:scale-105 cursor-pointer">Your Tasks</li>
            </ul>
        </nav>
    )
}

export default Navbar