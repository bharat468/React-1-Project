import { useState } from "react"
// import React {useState} from 'react'


function Box(props) {
  const [state, setstate] = useState(true)

  function toggle() {
    if (state) setstate(false)
    else setstate(true)
  }
  return (
    <div className="box">
      <h2 onClick={toggle}
      >{props.heading}</h2>
      <div style={state ? { display: "block" } : { display: "none" }}>
        <img src="https://images.pexels.com/photos/236047/pexels-photo-236047.jpeg?cs=srgb&dl=clouds-cloudy-countryside-236047.jpg&fm=jpg" alt="" /></div>
      <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Pariatur dolor debitis itaque deserunt ducimus commodi dolorum nihil harum architecto a accusantium earum voluptates vero, perspiciatis at blanditiis corrupti quas velit.</p></div>

  )
}

export default Box
