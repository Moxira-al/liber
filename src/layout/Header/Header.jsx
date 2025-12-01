import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import { images } from '../../constants/images'
import { MenuSelect } from '../../assets/icons/menuSelect'
import { Down } from '../../assets/icons/down'
import { SearchBtn } from '../../assets/icons/searchBtn'
import { UzLang } from '../../assets/icons/uzLang'
import { User } from '../../assets/icons/user'
import { links } from './data'
import { MainHeader } from './MainHeader'

export const Header = () => {
    const [refresh, setRefresh] = React.useState(false)
    const hendleRefresh = (e) => {
        e.preventDefault();
        setRefresh(true);
    }
    const [open, setOpen] = React.useState(false)
    const modalOpen = () => {
        setOpen(!open)
    }
    return (
        <>
            <header className="py-5 border-b-[2px] border-whiteblue">
                <div className="container flex justify-between items-center">
                    <Link to="/">
                        <img src={images.Logo} alt="logo" />
                    </Link>
                    <div className="flex items-center max-w-[738px] relative w-full gap-[4px]">
                        <div className="header__select flex items-center py-3 pl-[22px] pr-[18px]">
                            <MenuSelect />
                            <button className={`flex items-center `} onClick={() => modalOpen()}>
                                <span className="mr-4 ml-3">
                                    Рукнлар
                                </span>
                                <Down />
                            </button>
                        </div>
                        <div className={`absolute top-[100%] z-10 left-[2px] hidden ${open && 'active'}`}>
                            <div className="bg-primary rounded-b-lg" >
                                {links.map((item, i) => (
                                    <ul className="py-3 p-[35px] flex flex-col gap-[10px] " key={item.path}>
                                        <Link to={item.path} className='text-white font-regular'>{item.name}</Link>
                                    </ul>
                                ))}
                            </div>
                        </div>
                        <form onSubmit={hendleRefresh} className="max-w-[555px] w-full header__blog flex items-center">
                            <input type="text" className="w-full bg-transparent py-3 pl-[29px] placeholder:text-gray outline-primary text-base" placeholder='Қидириш' />
                            <button className="py-3 pl-[19px] header__border pr-[27px]"><SearchBtn /></button>
                        </form>
                    </div>
                    <div className="flex items-center gap-[20px]">
                        <button className="flex items-center font-semibold bg-whiteblue rounded-[14px] py-[11px] px-[16px]">
                            <UzLang />
                            <span className="text-base text-primary font-semibold px-[8px]">Ўз</span>
                            <Down />
                        </button>
                        <button className="flex items-center font-semibold bg-primary rounded-[14px] py-[9px] px-[24px]">
                            <User />
                            <span className="text-base font-bold text-white px-[8px]">Кириш</span>
                        </button>
                    </div>
                </div>
            </header>
            <div className="main__header py-[9px] border-b-[2px] border-whiteblue ">
                <div className="container">
                    <MainHeader />
                </div>
            </div>
        </>
    )
}
