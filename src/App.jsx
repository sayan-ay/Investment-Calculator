import { Fragment, useState } from "react";
import Form from "./Form";
import Header from "./Header";
import Table from "./Table";

function App() {
  const [results, setResults] = useState([]);

  function calculate({
    currentInvestment,
    yearlyContribution,
    expectedReturn,
    investmentDuration,
  }) {
    const rate = expectedReturn / 100;
    const results = [];
    let totalSavings = currentInvestment;
    let totalInterest = 0;

    for (let year = 1; year <= investmentDuration; year++) {
      const interestThisYear = totalSavings * rate;
      totalSavings = (totalSavings + yearlyContribution) * (1 + rate);
      totalInterest += interestThisYear;
      const investedCapital = currentInvestment + yearlyContribution * year;

      results.push({
        year,
        totalSavings,
        interestThisYear,
        totalInterest,
        investedCapital,
      });
    }

    setResults(results);
  }

  return (
    <Fragment>
      <div className="  text-white w-screen min-h-screen">
        <Header />
        <Form calculate={calculate} resetPage={setResults} />
        <Table results={results} />
      </div>
    </Fragment>
  );
}

export default App;
