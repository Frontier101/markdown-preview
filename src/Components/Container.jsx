import React from 'react'


const Container = ({
    children, title, color, cursor, width,
    left, top, onPointerDown, onPointerUp, 
    isMoved, maximize, info
}) => {

    const border = isMoved ? '1px solid #000' : '';
    const currentWidth = isMoved ? '20rem' : width + 'vw';
    const currentHight = isMoved ? '25rem' : '80vh';
    const positioning = isMoved ? 'position-absolute' : '';

    return (
        <div className={'d-flex flex-column ' + positioning } 
            style={{
                width : currentWidth,
                height: currentHight,
                left: left + 'vw',
                top: top + 'vh',
                border: border,
            }}
        >
            <div 
                title={!isMoved && info}
                className={`
                    ${color} text-center clearfix
                    align-content-center
                `}
                style={{
                    height:'7%',
                    cursor: cursor,
                    overflow:'hidden',
                    borderBottom:'1px solid #000',
                }}
                onPointerDown={onPointerDown}
                onPointerUp={onPointerUp}
            >
                <strong>{title}</strong>
                <i 
                    role='button'
                    style={{
                        width:'3rem', 
                        height:'3rem'
                    }}
                    title='click to maximize'
                    className={
                        isMoved 
                        ? 'bi bi-arrows-angle-expand float-end' 
                        : ''
                    }
                    onClick={maximize}
                ></i>
            </div>
            {children}
        </div>
    )
}

export default Container