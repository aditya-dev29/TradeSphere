
import React from "react";

const LeftSection = ({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) => {
  return (
    <div className="container">
      <div className="row align-items-center">

        {/* Left Image */}
        <div className="col-6 p-5 d-flex justify-content-center align-items-center">
          <img
            src={imageURL}
            alt={productName}
            className="img-fluid"
            style={{ width: "100%", maxWidth: "500px" }}
          />
        </div>

        {/* Right Content */}
        <div className="col-6 p-5 mt-5">
          <h1>{productName}</h1>
          <p>{productDescription}</p>

          <div>
            <a href={tryDemo} style={{ textDecoration: "none" }}>
              Try Demo <i class="fa-solid fa-arrow-right-long"></i>
            </a>

            <a
              href={learnMore}
              style={{ marginLeft: "50px", textDecoration: "none" }}
            >
              Learn More <i class="fa-solid fa-arrow-right-long"></i>
            </a>
          </div>

          <div className="mt-3">
            <a href={googlePlay}>
              <img src="/media/images/googlePlayBadge.svg" alt="Google Play" />
            </a>

            <a href={appStore}>
              <img src="/media/images/appstoreBadge.svg" alt="App Store" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LeftSection;
