import React from 'react'

const Resize = ({position, onPointerDown, onPointerUp, isMoved}) => {
  
  return (
    <div>{!isMoved && <div
      style={{
        width:'.7vw',
        height: '80vh',
        cursor:'ew-resize',
        left:position + 'vw',
      }}
      className='bg-dark position-absolute'
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
    </div>}</div>
  )
}

export default Resize