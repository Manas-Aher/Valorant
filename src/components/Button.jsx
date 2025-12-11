import React from 'react'

const Button = ({ title, id, rightIcon, leftIcon, containerClass, href }) => {

    const content = (
        <button
            id={id}
            className={`group relative z-10 w-fit cursor-pointer overflow-hidden rounded-full bg-violet-50 px-7 py-3 text-black hover:bg-pink-300 hover:text-white duration-400 ease-in-out ${containerClass}`}
        >
            {leftIcon}

            <span className="relative inline-flex overflow-hidden font-general text-xs uppercase">
                <div>
                    {title}
                </div>
            </span>
            {rightIcon}
        </button>
    )
    return (
        <a href={href} target="_blank" rel="noopener noreferrer">
            {content}
        </a>
    )
}
export default Button
