import Card from "../../../../components/Card/Card";
import ProgressRing from "../../../../components/ProgressRing/ProgressRing";
import "./SalaryPartition.css";
import { useState, useEffect } from "react";
import { getSplitRuleSummary } from "../../../../service/splitRuleApi";
import { formatCurrency } from "../../../../utils/formatCurrency";

export default function SalaryPartition({triggerRefresh}) {
  /* The real numbers w come from the API.*/
  // const remaining = 0;
  // const percentLeft = 0;
  // const toWallets = 0;
  // const toBeneficiaries = 0;
  // const walletsPercent = 0;
  // const beneficiariesPercent = 0;

  const [partition, setPartition] = useState(null);

  const remaining = formatCurrency(partition?.remainder);
  const percentLeft = partition?.remainderPercent || 0;

  const toWallets = formatCurrency(partition?.toWallets);
  const toBeneficiaries = formatCurrency(partition?.toBeneficiaries);

  const walletsPercent = partition?.baselineSalary
    ? (partition.toWallets / partition.baselineSalary) * 100
    : 0;

  const beneficiariesPercent = partition?.baselineSalary
    ? (partition.toBeneficiaries / partition.baselineSalary) * 100
    : 0;

  useEffect(() => {
    const fetchPartition = async () => {
      try {
        const response = await getSplitRuleSummary();

        console.log("Salary partition:", response.data);

        setPartition(response.data);
      } catch (error) {
        console.error("Salary partition error:", error.response?.data || error);
      }
    };

    fetchPartition();
  }, [triggerRefresh]);

  return (
    <Card title="Salary Partition" className="salary__partition-div">
      <div className="salary-partition-wrapper">
        <div className="salaryPartition__ring">
          <ProgressRing
            percent={walletsPercent}
            secondPercent={beneficiariesPercent}
            size={170}
          >
            <p className="salaryPartition__small">Salary Remaining</p>
            <strong className="salaryPartition__amount">{remaining}</strong>
            <span className="salaryPartition__small">{percentLeft}% Left</span>
          </ProgressRing>
        </div>

        <div className="salaryPartition__split">
          <div className="salaryPartition__item salaryPartition__item--blue">
            <strong>{toWallets}</strong>
            <span>Wallets</span>
          </div>
          <div className="salaryPartition__item salaryPartition__item--black">
            <strong>{toBeneficiaries}</strong>
            <span>Beneficiaries</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
