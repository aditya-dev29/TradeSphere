
import React from "react";

const Hero = () => {
  return (
    <section className="container-fluid" id="supportHero">

      <div className="container">

        {/* Top Section */}
        <div className="d-flex justify-content-between pt-4">
          <h5>Support Portal</h5>
          <a href="">Track Tickets</a>
        </div>

        {/* Main Section */}
        <div className="row mt-5 pb-5">

          {/* Left Section */}
          <div className="col-md-6">

            <h4 className="mb-3">
              Search for an answer or browse help topics
              to create a ticket
            </h4>

            <input
              type="text"
              placeholder="Eg: how do i activate F&O, why is my order getting rejected..."
              className="form-control p-3 mb-3"
            />

            <div className="d-flex flex-wrap gap-3">
              <a href="">Track account opening</a>
              <a href="">Track segment activation</a>
              <a href="">Intraday margins</a>
              <a href="">Kite user manual</a>
            </div>

          </div>

          {/* Right Section */}
          <div className="col-md-6">

            <h4>Featured</h4>

            <ol>
              <li>
                <a href="">
                  Current Takeovers and Delisting - January 2024
                </a>
              </li>

              <li>
                <a href="">
                  Latest Intraday leverages - MIS & CO
                </a>
              </li>
            </ol>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
