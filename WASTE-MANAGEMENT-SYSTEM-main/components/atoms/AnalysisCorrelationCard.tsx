import React from 'react'

const AnalysisCorrelationCard = () => {
  return (
    <div className='flex items-center justify-between bg-white p-3 w-full rounded-md mt-3 border-dgray/20 border'>
        <div>
            <h1 className='text-md font-medium'>Population Density</h1>
            <p className='text-xs text-dgray/80'>Strong positive correlation between population density and waste volume</p>
        </div>

        <div className='flex items-center gap-2'>
             <div className='text-end text-xs text-dgray/80'>
                <h1 className='text-lg text-black font-medium'>0.87</h1>
                <p>Correlation</p>
             </div>

            <span className='text-xs px-2 bg-red text-white rounded-full py-.5 border border-red'>High</span>
        </div>
    </div>
  )
}

export default AnalysisCorrelationCard
