import React from 'react'

const Awards = () => {
  return (
    <div>
      <div className="container mt-5">
        Awards
        <div className="row">
            <div className="col-6">
                <img src="media/images/largestBroker.svg" alt="" />
            </div>
            <div className="col-6 ">
                <h1>Largest stock broker in India</h1>
                <p>2+ million Zerodha clients contribute to over 15% of all retail order volumes in India daily by trading and investing in:</p>
                <div className="row ">
                  <div className="col-6">
                  <ul>
                    <li>Futures and Options</li>
                    <li>Stocks & IPOs</li>
                    <li>Commodity derivatives</li>
                  </ul>
                </div>
                <div className="col-6">
                  <ul>
                    <li>Direct mutual funds</li>
                    <li>Currency derivatives</li>
                    <li>Bonds and Government Securities</li>
                  </ul>
                </div>
                
                </div>
                <img src="media/images/pressLogos.png" style={{width:"80%"}} alt="" />
           
               </div>

        </div>

      </div>
    </div>
  )
}

export default Awards
