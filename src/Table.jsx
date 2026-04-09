export default function Table({ results }) {
  if (!results || results.length === 0) {
    return (
      <div className="mx-auto text-3xl my-12 max-w-[30rem] text-center text-[#98ab83]">
        No Data Available
      </div>
    );
  }

  return (
    <div className="overflow-x-auto mx-auto my-12 max-w-[30rem]">
      <table className="table table-xs text-right ">
        <thead className="text-[0.7rem] text-[#83e6c0]">
          <tr>
            <th>Year</th>
            <th>Total Savings</th>
            <th>Interest (Year)</th>
            <th>Total Interest</th>
            <th>Invested Capital</th>
          </tr>
        </thead>
        <tbody className="text-[0.85rem] text-[#c2e9e0]">
          {results.map((item) => (
            <tr key={item.year}>
              <td>{item.year}</td>
              <td>{item.totalSavings.toFixed(2)}</td>
              <td>{item.interestThisYear.toFixed(2)}</td>
              <td>{item.totalInterest.toFixed(2)}</td>
              <td>{item.investedCapital.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
