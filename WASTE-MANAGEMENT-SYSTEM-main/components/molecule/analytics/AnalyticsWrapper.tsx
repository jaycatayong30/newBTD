import React from 'react'
import Card from "@/components/atoms/Card";
const AnalyticsWrapper = () => {
  return (
     <div className="grid grid-cols-2 mt-5 items-center gap-2 w-full">
      <Card
        title="Strongest Correlation"
        description="r = 0.87 (Very Strong)"
        value="Population Density"
        icon="mdi:trending-up"
        iconColor="text-blue"
        h1Style='text-lg'
      />
      <Card
        title="Avg Correlation"
        description="Moderate to Strong"
        value="0.61"
        icon="mdi:pulse"
        iconColor="text-blue"
      />
    
    </div>
  )
}

export default AnalyticsWrapper
