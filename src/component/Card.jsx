import React from 'react'


const Card = (props) => {
    console.log(props);
    
    return (
        <div>
            <a href={props.elem.url}>
                <div className='h-40 w-44 bg-white rounded-2xl overflow-hidden cursor: pointer'>
                    <img className='h-full w-full object-cover' src={props.elem.download_url} alt="" />
                </div>
                <h2 className='font-bold'>{props.elem.author}</h2>
                <h3>{props.elem.id}</h3>
            </a>
        </div>
    )
}

export default Card
