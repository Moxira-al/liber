import React from 'react'
import { links } from './data'
import { Link } from 'react-router-dom'

export const MainHeader = () => {
    return (
        <header className="py-[9px]">
            <ul className="flex items-center gap-[20px]">
                {links.map((route) => (
                    <Link to={route.path} key={route.id} className='text-primary text-base font-semibold'>{route.name}</Link>
                ))}
            </ul>
        </header>
    )
}
