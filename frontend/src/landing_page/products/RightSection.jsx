import React from "react";

const RightSection = ({
  imageURL,
  productName,
  productDescription,
  learnMore,
}) => {
  return (
    <div className="container">
      <div className="row align-items-center">
        {/* left Content */}
        <div className="col-6 p-5 mt-5">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <div>
            <a
              href={learnMore}
              style={{textDecoration: "none" }}
            >
              {learnMore} <i class="fa-solid fa-arrow-right-long"></i>
            </a>
          </div>
        </div>

        {/*right Image */}
        <div className="col-6 p-5 d-flex justify-content-center align-items-center">
          <img
            src={imageURL}
            alt={productName}
            className="img-fluid"
            style={{ width: "100%", maxWidth: "500px" }}
          />
        </div>
      </div>
    </div>
  );
};

export default RightSection;
