import React from 'react'
import { useOutletContext } from 'react-router';

const CultureAndBenefits = () => {
    const { singleStartupData , activeTab , setActiveTab  } = useOutletContext();
  return (
    <div>CultureAndBenefits</div>
  )
}

export default CultureAndBenefits