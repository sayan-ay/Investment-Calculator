import { useState } from "react";

export default function Form({ calculate, resetPage }) {
  const [userInput, setUserInput] = useState({
    currentInvestment: "",
    yearlyContribution: "",
    expectedReturn: "",
    investmentDuration: "",
  });

  function currentInvestmentHandler(e) {
    console.log(e.target.value);
    setUserInput((prev) => {
      return {
        ...prev,
        currentInvestment: e.target.value,
      };
    });
  }

  function yearlyContributionHandler(e) {
    setUserInput((prev) => {
      return {
        ...prev,
        yearlyContribution: e.target.value,
      };
    });
  }

  function expectedReturnHandler(e) {
    setUserInput((prev) => {
      return {
        ...prev,
        expectedReturn: e.target.value,
      };
    });
  }

  function investmentDurationHandler(e) {
    setUserInput((prev) => {
      return {
        ...prev,
        investmentDuration: e.target.value,
      };
    });
  }

  function submitHandler(e) {
    e.preventDefault();
    const numericInput = {
      currentInvestment: +userInput.currentInvestment || 0,
      yearlyContribution: +userInput.yearlyContribution || 0,
      expectedReturn: +userInput.expectedReturn || 0,
      investmentDuration: +userInput.investmentDuration || 0,
    };
    calculate(numericInput);
    setUserInput({
      currentInvestment: "",
      yearlyContribution: "",
      expectedReturn: "",
      investmentDuration: "",
    });
  }

  function resetHandler() {
    setUserInput({
      currentInvestment: "",
      yearlyContribution: "",
      expectedReturn: "",
      investmentDuration: "",
    });
    resetPage();
  }

  return (
    <form
      onSubmit={submitHandler}
      className="mx-auto my-12 max-w-[30rem] flex flex-col gap-4 bg-gradient-to-b from-[#307e6c] to-[#2b996b]  font-serif p-8 rounded-lg"
    >
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col">
          <label htmlFor="currentInvestment">Current Investment</label>
          <input
            value={userInput.currentInvestment}
            onChange={currentInvestmentHandler}
            className="input"
            type="number"
            id="currentInvestment"
            name="currentInvestment"
            required
            min={0}
            step={100}
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="yearlyContribution">Yearly Contribution</label>
          <input
            value={userInput.yearlyContribution}
            onChange={yearlyContributionHandler}
            className="input"
            type="number"
            id="yearlyContribution"
            name="yearlyContribution"
            required
            step={100}
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="expectedReturn">Expected Return(%pa)</label>
          <input
            value={userInput.expectedReturn}
            onChange={expectedReturnHandler}
            className="input  "
            type="number"
            id="expectedReturn"
            name="expectedReturn"
            required
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="investmentDuration">Investment Duration(years)</label>
          <input
            value={userInput.investmentDuration}
            onChange={investmentDurationHandler}
            className="input"
            type="number"
            id="investmentDuration"
            name="investmentDuration"
            required
            min={0}
          />
        </div>
      </div>

      <div className="flex gap-2 items-center justify-center">
        <button
          type="submit"
          className="cursor-pointer  bg-[#0a3121] p-2 rounded-md"
        >
          Calculate
        </button>
        <button
          type="reset"
          onClick={resetHandler}
          className="cursor-pointer p-2"
        >
          Reset
        </button>
      </div>
    </form>
  );
}
