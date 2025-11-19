import React, { ReactNode } from 'react'
import { cn } from '@/helper/general'
const AbsoluteContainer = ({children, className} : {children : ReactNode, className : string}) => {
  return (
    <div className={cn(`absolute w-fit h-fit ${className}`)}>
      {children}
    </div>
  )
}

export default AbsoluteContainer
