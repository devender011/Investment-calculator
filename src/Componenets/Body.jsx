import React, { useState } from "react";
import Input from "./Input";

import { calculateInvestmentResults, formatter } from "../util/investment";
import Result from "./Result";
function Body() {
  const [initialInvestment, setInitialInvestment] = useState(15000);
  const [annualInvestment, setAnnualInvestment] = useState(1200);
  const [expectedReturn, setExpectedReturn] = useState(6);
  const [duration, setDuration] = useState(10);

  //storing result from investment.js calculateInvestmentResults function
  const res = calculateInvestmentResults({
    initialInvestment,
    annualInvestment,
    expectedReturn,
    duration,
  });
  console.log(res);

  //creating a function to set the value of initial investment
  function handelInputValue(val, setStateFunction) {
    const raw = Number(val);
    console.log(typeof raw);
    setStateFunction(raw);
  }
  // console.log(typeof(initialInvestment))
  const isDurationValid = duration >= 1;

  return (
    <>
      <section id="user-input">
        <div className="input-group">
          <Input
            labelText={"Initial Investment"}
            inputIdValue={"initial-investment"}
            placeHolderValue={1000}
            intitalStateValue={initialInvestment}
            setStateFunction={setInitialInvestment}
            handelInputValue={handelInputValue}
          />
          <Input
            labelText={"Annual Investment"}
            inputIdValue={"annual-investment"}
            placeHolderValue={120000}
            intitalStateValue={annualInvestment}
            setStateFunction={setAnnualInvestment}
            handelInputValue={handelInputValue}
          />
        </div>
        <div className="input-group">
          <Input
            labelText={"Expected Return"}
            inputIdValue={"expected-return"}
            placeHolderValue={6}
            intitalStateValue={expectedReturn}
            setStateFunction={setExpectedReturn}
            handelInputValue={handelInputValue}
          />
          <Input
            labelText={"Duration"}
            inputIdValue={"duration"}
            placeHolderValue={10}
            intitalStateValue={duration}
            setStateFunction={setDuration}
            handelInputValue={handelInputValue}
          />
        </div>
      </section>
      {isDurationValid ? (
        <Result res={res} initialInvestment={initialInvestment} />
      ) : (
        <p className="center">Enter duration greater than zero.</p>
      )}
    </>
  );
}

export default Body;
