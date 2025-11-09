import React from 'react'

const SingleCard = ({ heading, price, unlimitedAccess, food }) => {
  return (
    <div>
        <div className="card">
            <h2>{heading}</h2>   <br></br>
                <div className='content'>
                    <p>Price: {price}</p>
                    <p>Unlimited Access: {unlimitedAccess}</p>
                    <p>Food: {food}</p>
                </div>
        </div>
    </div>
  )
}

export default SingleCard