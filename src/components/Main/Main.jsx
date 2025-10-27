import React from 'react'
import './Main.css'
import { assets } from '../../assets/assets'
const Main = () => {
  return (
    <div className='main'>
      <div className="nav">
        <p>Gemini</p>
        <img src={assets.user_icon} alt="" />
      </div>
      <div className="main-container">
        <div className="greet">
          <p><span>Hello,Ricky</span></p>
          <p>How can I help You Today</p>
        </div>
       <div className="cards">
         <div className="card">
          <p>Suggest beautiful places to see on an upcoming trip</p>
        <img src={assets.compass_icon} alt="" />
        </div>
        <div className="card">
          <p>anthing</p>
        <img src={assets.bulb_icon} alt="" />
        </div>
        <div className="card">
          <p>anything2</p>
        <img src={assets.message_icon} alt="" />
        </div>
        <div className="card">
          <p>anything3</p>
        <img src={assets.code_icon} alt="" />
        </div>
       </div>
        <div className="main-bottom">
          <div className="search-box">
            <input type="text" placeholder='Enter a Prompt here' />
            <div>
              <img src={assets.gallery_icon} alt="" />
              <img src={assets.mic_icon} alt="" />
              <img src={assets.send_icon} alt="" />
            </div>
          </div>
          <p className="bottom-info">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit.
          </p>
        </div>

      </div>
    </div>
  )
}

export default Main
