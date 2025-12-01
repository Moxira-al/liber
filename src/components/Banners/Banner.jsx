import React from 'react'

export const Banner = ({ img, title }) => {
  return (
    <div className="flex items-center flex-col">
      <img src={img} alt="" />
      <p className="text-dark text-xl font-regular">{title}</p>
    </div>
  )
}
