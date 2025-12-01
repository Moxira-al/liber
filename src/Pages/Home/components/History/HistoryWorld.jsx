import React from 'react'
import { historyWorld } from '../../../../data/history'
import { HistoryCards } from '../../../../components/HistroyCards'
import { Button } from '../../../../components/Ul/Button'
import { Right } from '../../../../assets/icons/right'

export const HistoryWorld = () => {
    return (
        <section className="mt-10">
            <div className='container '>
                <h3 className="text-dark text-2xl font-semibold">Рукнлар</h3>
                <div className="flex items-center gap-[16px] mt-8 relative">
                    {historyWorld.map((item) => (
                        <HistoryCards key={item.id} img={item.img} title={item.txt} />
                    ))}
                    <Button classes="bg-gray p-[14px] rounded-full absolute top-[40%] right-[-2%]"><Right /></Button>
                </div>
            </div>
        </section>
    )
}
