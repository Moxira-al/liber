import React from 'react'
import { Button } from '../Ul/Button'

export const HistoryCards = ({ title, img }) => {
    return (
        <div className="relative">
            <Button classes='flex items-start justify-start'>
                <img src={img} alt="" />
                <p className="absolute z-10 bottom-[17px] left-[18px] max-w-[171px] w-full text-start text-white font-semibold text-[18px] ">{title}</p>
            </Button>
        </div>
    )
}
