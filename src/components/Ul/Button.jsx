import React from 'react'

export const Button = ({ children, classes, type, disable, click }) => {
    return (
        <button className={`btn ${classes}`} type={type} disabled={disable} onClick={click}>{children}</button>
    )
}