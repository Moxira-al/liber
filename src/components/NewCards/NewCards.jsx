import React from 'react'
import { Button } from '../Ul/Button'

export const NewCardsSlider = ({ img, title, txt }) => {
    return (
        <Button classes="flex flex-col items-start">
            <img src={img} alt="" />
            <h5 className="text-darkpurple text-xl font-bold mt-[18px]">{title}</h5>
            <p className="text-primary text-sm font-regular mt-[10px]">{txt}</p>
        </Button>
    )
}
