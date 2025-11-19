import React from 'react'
import ProgressBar from '@/components/atoms/ProgressBar'
const RouteEfficiency = () => {
  return (
    <div className="bg-white p-5 w-full rounded-md h-full  border-dgray/20 border">
      <div>
        <h1 className="font-semibold text-xl">
       Route Efficiency
        </h1>
        <p className="text-lgray text-xs">
           Today &apos; performance metrics
        </p>
      </div>

      <div>
        <ProgressBar data={{ title: "Route Completion", accuracy: 40, color : "bg-green" }} />
        <ProgressBar data={{ title: "On-Time Performance", accuracy: 40, color : "bg-green" }} />
        <ProgressBar data={{ title: "Delay Blocker", accuracy: 40, color : "bg-red" }}/>
      </div>
    </div>
  )
}

export default RouteEfficiency
