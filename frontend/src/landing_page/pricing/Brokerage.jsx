import React, { useState } from "react";

const Brokerage = () => {
  const [activeTab, setActiveTab] = useState("Equity");

  const tabs = ["Equity", "Currency", "Commodity", "US Equity"];

  const data = {
    Equity: [
      [
        "Brokerage",
        "Zero Brokerage",
        "0.03% or Rs. 20/executed order whichever is lower",
        "0.03% or Rs. 20/executed order whichever is lower",
        "Flat Rs. 20 per executed order",
      ],
      [
        "STT/CTT",
        "0.1% on buy & sell",
        "0.025% on the sell side",
        "0.05% on the sell side",
        "0.15% of intrinsic value on options bought and exercised\n0.15% on sell side (on premium)",
      ],
      [
        "Transaction charges",
        "NSE: 0.00307%\nBSE: 0.00375%",
        "NSE: 0.00307%\nBSE: 0.00375%",
        "NSE: 0.00183%\nBSE: 0",
        "NSE: 0.03553% (on premium)\nBSE: 0.0325% (on premium)",
      ],
      [
        "GST",
        "18% on (brokerage + SEBI charges + transaction charges)",
        "18% on (brokerage + SEBI charges + transaction charges)",
        "18% on (brokerage + SEBI charges + transaction charges)",
        "18% on (brokerage + SEBI charges + transaction charges)",
      ],
      [
        "SEBI charges",
        "₹10 / crore",
        "₹10 / crore",
        "₹10 / crore",
        "₹10 / crore",
      ],
      [
        "Stamp charges",
        "0.015% or ₹1500 / crore on buy side",
        "0.003% or ₹300 / crore on buy side",
        "0.002% or ₹200 / crore on buy side",
        "0.003% or ₹300 / crore on buy side",
      ],
    ],
    Currency: [
      [
        "Brokerage",
        "Flat ₹20 per executed order",
        "Flat ₹20 per executed order",
        "Flat ₹20 per executed order",
        "Flat ₹20 per executed order",
      ],
      [
        "STT/CTT",
        "Not applicable",
        "Not applicable",
        "Not applicable",
        "Not applicable",
      ],
      [
        "Transaction charges",
        "Exchange charges apply",
        "Exchange charges apply",
        "Exchange charges apply",
        "Exchange charges apply",
      ],
      [
        "GST",
        "18% on applicable charges",
        "18% on applicable charges",
        "18% on applicable charges",
        "18% on applicable charges",
      ],
      [
        "SEBI charges",
        "₹10 / crore",
        "₹10 / crore",
        "₹10 / crore",
        "₹10 / crore",
      ],
      [
        "Stamp charges",
        "As applicable",
        "As applicable",
        "As applicable",
        "As applicable",
      ],
    ],
    Commodity: [
      [
        "Brokerage",
        "Flat ₹20 per executed order",
        "Flat ₹20 per executed order",
        "Flat ₹20 per executed order",
        "Flat ₹20 per executed order",
      ],
      [
        "STT/CTT",
        "As applicable",
        "As applicable",
        "As applicable",
        "As applicable",
      ],
      [
        "Transaction charges",
        "Exchange charges apply",
        "Exchange charges apply",
        "Exchange charges apply",
        "Exchange charges apply",
      ],
      [
        "GST",
        "18% on applicable charges",
        "18% on applicable charges",
        "18% on applicable charges",
        "18% on applicable charges",
      ],
      [
        "SEBI charges",
        "₹10 / crore",
        "₹10 / crore",
        "₹10 / crore",
        "₹10 / crore",
      ],
      [
        "Stamp charges",
        "As applicable",
        "As applicable",
        "As applicable",
        "As applicable",
      ],
    ],
    "US Equity": [
      [
        "Brokerage",
        "As per applicable plan",
        "As per applicable plan",
        "As per applicable plan",
        "As per applicable plan",
      ],
      [
        "Other charges",
        "As applicable",
        "As applicable",
        "As applicable",
        "As applicable",
      ],
    ],
  };

  return (
    <div className="container mt-5">
      {/* Tabs */}
      <div className="d-flex border-bottom mb-4 flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="btn rounded-0 px-4"
            style={{
              color: activeTab === tab ? "#444" : "#387ed1",
              borderBottom:
                activeTab === tab
                  ? "2px solid #387ed1"
                  : "2px solid transparent",
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="table-responsive">
        <table className="table table-bordered align-middle">
          <thead>
            <tr>
              <th></th>
              <th>Equity delivery</th>
              <th>Equity intraday</th>
              <th>F&O - Futures</th>
              <th>F&O - Options</th>
            </tr>
          </thead>

          <tbody>
            {data[activeTab].map((row, index) => (
              <tr key={index}>
                {row.map((cell, i) => (
                  <td key={i}>
                    {cell.split("\n").map((line, j) => (
                      <React.Fragment key={j}>
                        {line}
                        <br />
                      </React.Fragment>
                    ))}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <p className="text-center mt-4 mb-5">
        <a href="#" style={{ textDecoration: "none" }}>
          Calculate your costs upfront
        </a>{" "}
        using our brokerage calculator
      </p>

      {/* Account Opening Charges */}
      <div className="mt-5 mb-5">
        <h4 className="mb-3">Charges for account opening</h4>

        <div className="table-responsive">
          <table className="table table-bordered table-striped align-middle">
            <thead>
              <tr>
                <th>Type of account</th>
                <th>Charges</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Individual account</td>
                <td>
                  <span className="badge bg-success">FREE</span>
                </td>
              </tr>

              <tr>
                <td>Minor account</td>
                <td>
                  <span className="badge bg-success">FREE</span>
                </td>
              </tr>

              <tr>
                <td>NRI account</td>
                <td>₹ 500</td>
              </tr>

              <tr>
                <td>HUF account</td>
                <td>
                  <span className="badge bg-success">FREE</span> (online) / ₹
                  500 (offline)
                </td>
              </tr>

              <tr>
                <td>Partnership, LLP, and Corporate accounts (offline only)</td>
                <td>₹ 500</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Demat AMC */}
      <div className="mt-5 mb-5">
        <h4 className="mb-5">Demat AMC (Annual Maintenance Charge)</h4>

        <div
          className="p-3 mb-4"
          style={{
            backgroundColor: "#f5faff",
            borderLeft: "3px solid #387ed1",
            width: "fit-content",
          }}
        >
          Free for first year*
        </div>

        <p className="small text-muted">
          From second year onwards, for BSDA accounts:
        </p>

        <div className="table-responsive">
          <table className="table table-bordered table-striped align-middle">
            <thead>
              <tr>
                <th>Value of holdings</th>
                <th>AMC</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Up to ₹4 lakh</td>
                <td>
                  <span className="badge bg-success">FREE</span>
                </td>
              </tr>

              <tr>
                <td>₹4 lakh – ₹10 lakh</td>
                <td>₹100 per year + 18% GST, charged quarterly</td>
              </tr>

              <tr>
                <td>Above ₹10 lakh</td>
                <td>₹300 per year + 18% GST, charged quarterly</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="small">
          For a non-BSDA account, AMC is ₹300 per year + 18% GST, regardless of
          holdings value, charged quarterly.
        </p>

        <p className="small">
          To learn more about BSDA,{" "}
          <a href="#" style={{ textDecoration: "none" }}>
            click here
          </a>
          . To learn more about AMC,{" "}
          <a href="#" style={{ textDecoration: "none" }}>
            click here
          </a>
          .
        </p>
      </div>
    </div>
  );
};

export default Brokerage;
