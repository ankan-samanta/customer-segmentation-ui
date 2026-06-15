import React from 'react'
import RightContent from './RightContent'
import LeftContent from './LeftContent'

const Page1Content = (props) => {
  return (
    <div className='pb-15 pt-6 px-18 h-[90vh] flex items-center gap-10'>
        <LeftContent/>
        <RightContent user={props.user}/>
        
    </div>
  )
}

export default Page1Content