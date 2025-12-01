import React from 'react'
import { BannerHome } from './components/BannerHome'
import { HistoryWorld } from './components/History'
import { NewCards } from './components/NewCards'
export const Home = () => {
    return (
        <>
            <BannerHome />
            <HistoryWorld />
            <NewCards />
        </>

    )
}
