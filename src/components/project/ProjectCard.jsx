import React from 'react'

const ProjectCard = (props) => {

    return (
        <>
            <div className='lg:w-1/2 h-full group transition-all relative rounded-none hover:rounded-[70px] overflow-hidden '>
                <img className='w-full h-full object-cover' src={props.image1} alt="" />
                <div className='opacity-0 transition-all group-hover:opacity-100 absolute top-0 flex items-center justify-center left-0 h-full w-full bg-black/10 '>
                    <h2 className='uppercase lg:text-6xl text-2xl font-[font1] lg:border-4 border-1 lg:pt-4 pt-2 lg:px-8 px-4 text-white borde-white rounded-full '>Voir le projet</h2>
                </div>
            </div>
            <div className='lg:w-1/2 h-full group transition-all relative rounded-none hover:rounded-[70px] overflow-hidden '>
                <img className='w-full h-full object-cover' src={props.image2} alt="" />
                <div className='opacity-0 transition-all group-hover:opacity-100 absolute top-0 flex items-center justify-center left-0 h-full w-full bg-black/10 '>
                    <h2 className='uppercase lg:text-6xl text-2xl font-[font1] lg:border-4 border-1 lg:pt-4 pt-2 lg:px-8 px-4 text-white borde-white rounded-full '>Voir le projet</h2>
                </div>
            </div>
        </>
    )
}

export default ProjectCard
