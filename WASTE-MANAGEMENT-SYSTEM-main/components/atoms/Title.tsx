import React from 'react'

const Title = ({title} : {title : string}) => {
  return (
     <h1 className="font-semibold text-xl">{title}</h1>
  )
}

export default Title
