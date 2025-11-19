import React from 'react'

const ModalWrapper = ({children} : {children : React.ReactNode}) => {
  return (
    <div  className="w-screen fixed h-screen  inset-0 bg-black/20 
        z-50 flex items-center justify-center">
      {children}
    </div>
  )
}

export default ModalWrapper
