import React from 'react'
import "./Card.css";

const Card = (props) => {
  return (
    <>
    {/* <img src="https://plus.unsplash.com/premium_photo-1661963874418-df1110ee39c1?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y29kZXxlbnwwfHwwfHx8MA%3D%3D" alt="" width={200} height={100} /> */}
      <div className="card">
        <h1> {props.title} </h1>
        <p> {props.Description}   </p>
      </div>

    </>
  )
}

export default Card
