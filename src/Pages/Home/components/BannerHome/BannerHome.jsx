import React from 'react'
import { bannerCards } from '../../../../data/banner'
import { Banner } from '../../../../components/Banners'
import { images } from '../../../../constants/images'
import { Left } from '../../../../assets/icons/left'
import { Right } from '../../../../assets/icons/right'
import { Button } from '../../../../components/Ul/Button'
import { Heart } from '../../../../assets/icons/heart'

export const BannerHome = () => {
    return (
        <section className='mt-[16px]'>
            <div className="container flex items-center gap-6">
                <div className="flex rounded-xl bg-whiteblue pt-8 pb-4 pl-8 pr-6 relative">
                    <div className="flex flex-col ">
                        <h1 className="text-dark font-bold text-2xl">Кўп ўқилаётганлар</h1>
                    </div>
                    <img src={images.MoreReadBook} alt="" className="absolute bottom-[2px] left-[1px]" />
                    <div className="flex items-center gap-4 ml-6 relative">
                        {bannerCards.map((item) => (
                            <Banner key={item.id} img={item.img} title={item.txt} />
                        ))}
                        <Button classes="bg-primary absolute left-[-24px] p-[8px] top-[43%] rounded-full"><Left /></Button>
                        <Button classes="bg-primary absolute right-[-20px] p-[8px] top-[43%] rounded-full"><Right /></Button>
                    </div>
                </div>
                <div className="relative">
                    <div className="flex flex-col ">
                        <img src={images.SingIn} alt="" className='h-[360px]' />
                        <div className="flex flex-col absolute z-10 top-[32px] left-[24px] right-[24px]">
                            <h2 className="text-white text-2xl font-bold">Китоб ўқишни ёқтирасизми?</h2>
                            <p className="text-white text-lg font-regular max-w-[215px] w-full mt-5">Унда пулингизни тежаш учун ўзингиз йоқтирган рукнга обуна бўлинг</p>
                            <div className="mt-[77px] flex items-center justify-center">
                                <Button classes="flex items-center bg-white py-[7px] px-[24px] rounded-[14px]"><Heart /><span className="ml-[12px]">Обуна бўлиш</span></Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
