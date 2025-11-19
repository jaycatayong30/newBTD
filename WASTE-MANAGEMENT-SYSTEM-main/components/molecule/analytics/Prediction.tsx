import React from 'react'
import Card from '@/components/atoms/Card'
const Prediction = () => {
  return (
    <div className="grid grid-cols-3 mt-5 items-center gap-2 w-full">
     <Card
        title="Total Staff"
        description="Total number of Staff"
        value="5"
        icon="mdi:user-group-outline"
        iconColor="text-blue"
      />
      <Card
        title="Total Staff"
        description="Total number of Staff"
        value="5"
        icon="mdi:user-group-outline"
        iconColor="text-blue"
      />
      <Card
        title="Total Staff"
        description="Total number of Staff"
        value="5"
       icon="mdi:user-group-outline"
        iconColor="text-blue"
      />
    </div>
  )
}

export default Prediction
