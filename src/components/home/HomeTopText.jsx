import React from 'react'
import Video from './Video'

const HomeTopText = () => {
    return (
        <div className='font-[font1] mt-70 lg:mt-0 pt-5 text-center'>
            <div className='lg:text-[9vw] text-[13vw] justify-center flex items-center uppercase lg:leading-[8vw] leading-[10vw]'>
                L'étincelle
            </div>
            <div className='lg:text-[9vw] text-[13vw] justify-center flex items-start uppercase lg:leading-[8vw] leading-[10vw]'>
                qui
                <div className='h-[8vw] w-[16vw] rounded-[25%] -lg:mt-3 -mt-0 overflow-hidden'>
                    <Video />
                </div>
                génère
            </div>
            <div className='lg:text-[9vw] text-[13vw] justify-center flex items-center uppercase lg:leading-[8vw] leading-[10vw]'>
                la créativité
            </div>
        </div>
    )
}

export default HomeTopText
