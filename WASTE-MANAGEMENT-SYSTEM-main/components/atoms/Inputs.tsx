import React from 'react'

const Inputs = ({setValue} :  any) => {
  return (
     <input onChange={(e) => setValue(e.target.value)} type="text" placeholder='Search' className='text-xs p-[7px] border-dgray/30 border outline-none rounded-sm' />
  )
}

export default Inputs
