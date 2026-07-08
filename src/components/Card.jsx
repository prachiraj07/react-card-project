import React from 'react'

const Card = (props) => {
  return (
    <div className='parent'>
      <div className='card'>
        <img src={props.img} alt="profile" />
        <h1>{props.user}</h1>
        <p>{props.detail}</p>
        <button onClick="red">View Details</button>
      </div>
    </div>
  )
}

export default Card
