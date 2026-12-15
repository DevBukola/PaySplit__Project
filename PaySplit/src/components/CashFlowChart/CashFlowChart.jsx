import "./CashFlowChart.css";

// const yLabels = ["₦65k", "₦45k", "₦25k", "₦0", "-₦25k", "-₦45k", "-₦65k"];

// const months = [
//   "Jun 25",
//   "Jul 25",
//   "Aug 25",
//   "Sep 25",
//   "Oct 25",
//   "Nov 25",
//   "Dec 25",
//   "Jan 26",
//   "Feb 26",
// ];

export default function CashFlowChart({ data = [] }) {
  const largestAmount = Math.max(
    0,
    ...data.flatMap((item) => [
      Number(item.toWallets || 0) / 100,
      Number(item.toBeneficiaries || 0) / 100,
    ]),
  );

  const chartMax =
    largestAmount === 0 ? 65000 : Math.ceil(largestAmount / 5000) * 5000;

  const months = data.map((item) => {
    const [year, month] = item.period.split("-");
    return new Date(Number(year), Number(month) - 1).toLocaleDateString(
      "en-NG",
      {
        month: "short",
        year: "2-digit",
      },
    );
  });

  const yLabels = [
    `₦${(chartMax / 1000).toFixed(0)}k`,
    `₦${((chartMax * 2) / 3 / 1000).toFixed(0)}k`,
    `₦${(chartMax / 3 / 1000).toFixed(0)}k`,
    "₦0",
    `-₦${(chartMax / 3 / 1000).toFixed(0)}k`,
    `-₦${((chartMax * 2) / 3 / 1000).toFixed(0)}k`,
    `-₦${(chartMax / 1000).toFixed(0)}k`,
  ];

  return (
    <div className="cashFlowChart">
      <div className="cashFlowChart__inner">
        <div className="cashFlowChart__top">
          <div className="cashFlowChart__yAxis">
            {yLabels.map((label, index) => (
              <span
                key={label}
                className="cashFlowChart__yLabel"
                style={{ top: `${(index / (yLabels.length - 1)) * 100}%` }}
              >
                {label}
              </span>
            ))}
          </div>

          <div className="cashFlowChart__plot">
            {yLabels.map((label, index) => (
              <div
                key={label}
                className={
                  label === "₦0"
                    ? "cashFlowChart__line cashFlowChart__line--zero"
                    : "cashFlowChart__line"
                }
                style={{ top: `${(index / (yLabels.length - 1)) * 100}%` }}
              ></div>
            ))}

            <div className="cashFlowChart__columns">
              {data.map((item) => {
                const walletAmount = item.toWallets / 100;
                const beneficiaryAmount = item.toBeneficiaries / 100;

                // const walletHeight = Math.min((walletAmount / 65000) * 50, 50);
                // const beneficiaryHeight = Math.min(
                //   (beneficiaryAmount / 65000) * 50,
                //   50,
                // );

                const walletHeight = (walletAmount / chartMax) * 50;
                const beneficiaryHeight = (beneficiaryAmount / chartMax) * 50;

                return (
                  <div key={item.period} className="cashFlowChart__column">
                    <div
                      className="cashFlowChart__bar cashFlowChart__bar--wallet"
                      style={{ height: `${walletHeight}%` }}
                    />

                    <div
                      className="cashFlowChart__bar cashFlowChart__bar--beneficiary"
                      style={{ height: `${beneficiaryHeight}%` }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="cashFlowChart__xAxis">
          {months.map((month) => (
            <span key={month}>{month}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
