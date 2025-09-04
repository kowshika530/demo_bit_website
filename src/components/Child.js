import React from 'react'
function Child(props) {
  return (
    <div>
      <h1 className='para'>Hi {props.name}. your'e registered to {props.course}</h1>
    </div>
  )
}
export default Child
