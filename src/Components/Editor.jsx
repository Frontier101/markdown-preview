import React from 'react'

const Editor = ({onChange, defaultText, id,}) => {
    return (
        <textarea
            className='bg-secondary flex-grow-1 pt-2 ps-3 '
            id={id}
            value={defaultText}
            onChange={onChange}
            style={{
                width:'100%', 
                overflow:'auto', 
                resize:'none',
                color:'#fff'
            }}
        >
        </textarea>
    )
}

export default Editor