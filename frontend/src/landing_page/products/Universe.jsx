
import React from "react";

const Universe = () => {
  return (
    <div className="container mt-5">
      <div className="row text-center">

        <div className="col-12">
          <h1>The Zerodha Universe</h1>
          <p>
            Extend your trading and investment experience even further with our
            partner platforms
          </p>
        </div>

        {/* Smallcase */}
        <div className="col-12 col-md-4 p-3 mt-5">
          <div className="d-flex justify-content-center align-items-center mb-3" style={{ height: "100px" }}>
            <img
              src="/media/images/smallcaseLogo.png"
              alt="Smallcase"
              style={{ maxWidth: "220px", maxHeight: "75px", width: "auto", height: "auto" }}
            />
          </div>
          <p>
            Thematic investing platform that helps you invest in diversified
            baskets of stocks on ETFs.
          </p>
        </div>

        {/* Sensibull */}
        <div className="col-12 col-md-4 p-3 mt-5">
          <div className="d-flex justify-content-center align-items-center mb-3" style={{ height: "100px" }}>
            <img
              src="/media/images/sensibullLogo.svg"
              alt="Sensibull"
              style={{ maxWidth: "220px", maxHeight: "75px", width: "auto", height: "auto" }}
            />
          </div>
          <p>
            Options trading platform that lets you create strategies, analyze
            positions, and examine data points like open interest, FII/DII, and
            more.
          </p>
        </div>

        {/* Streak */}
        <div className="col-12 col-md-4 p-3 mt-5">
          <div className="d-flex justify-content-center align-items-center mb-3" style={{ height: "100px" }}>
            <img
              src="/media/images/streakLogo.png"
              alt="Streak"
              style={{ maxWidth: "220px", maxHeight: "75px", width: "auto", height: "auto" }}
            />
          </div>
          <p>
            Systematic trading platform that allows you to create and backtest
            strategies without coding.
          </p>
        </div>

        {/* Smallcase */}
        <div className="col-12 col-md-4 p-3 mt-5">
          <div className="d-flex justify-content-center align-items-center mb-3" style={{ height: "100px" }}>
            <img
              src="/media/images/smallcaseLogo.png"
              alt="Smallcase"
              style={{ maxWidth: "220px", maxHeight: "75px", width: "auto", height: "auto" }}
            />
          </div>
          <p>
            Thematic investing platform that helps you invest in diversified
            baskets of stocks on ETFs.
          </p>
        </div>

        {/* Zerodha Fund House */}
        <div className="col-12 col-md-4 p-3 mt-5">
          <div className="d-flex justify-content-center align-items-center mb-3" style={{ height: "100px" }}>
            <img
              src="/media/images/zerodhaFundhouse.png"
              alt="Zerodha Fund House"
              style={{ maxWidth: "220px", maxHeight: "75px", width: "auto", height: "auto" }}
            />
          </div>
          <p>
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>

        {/* Ditto */}
        <div className="col-12 col-md-4 p-3 mt-5">
          <div className="d-flex justify-content-center align-items-center mb-3" style={{ height: "100px" }}>
            <img
              src="/media/images/dittoLogo.png"
              alt="Ditto"
              style={{ maxWidth: "220px", maxHeight: "75px", width: "auto", height: "auto" }}
            />
          </div>
          <p>
            Personalized advice on life and health insurance. No spam and no
            mis-selling.
          </p>
        </div>

        <div className="col-12 mt-4 mb-5">
          <button className="btn btn-primary btn-lg">
            Sign up for free
          </button>
        </div>

      </div>
    </div>
  );
};

export default Universe;
