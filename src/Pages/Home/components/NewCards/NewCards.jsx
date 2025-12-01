import React from 'react'
import { newCard } from '../../../../data/newCard'
import { NewCardsSlider } from '../../../../components/NewCards/NewCards'

export const NewCards = () => {
    return (
        <section className="mt-16">
            <div className="container">
                <h3 className="text-dark text-2xl font-semibold">Янги қўшилганлар</h3>
                <div className="flex items-center gap-[24px] mt-8">
                    {newCard.map((item) => (
                        <NewCardsSlider key={item.id} img={item.img} title={item.title} txt={item.txt} />
                    ))}
                </div>
            </div>
        </section>
    )
}
