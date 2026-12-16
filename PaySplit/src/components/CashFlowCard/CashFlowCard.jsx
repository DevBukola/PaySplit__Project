import Card from "../Card/Card";
// import EmptyState from "../EmptyState/EmptyState";
import "./CashFlowCard.css";
import CashFlowChart from "../CashFlowChart/CashFlowChart";
import { useState, useEffect } from "react";
import { getCashFlow } from "../../service/dashboardApi";
import {formatCurrency} from "../../utils/formatCurrency"

export default function CashFlowCard({triggerRefresh}) {
  const [cashFlow, setCashFlow] = useState(null);

  useEffect(() => {
    const fetchCashFlow = async () => {
      try {
        const response = await getCashFlow();

        console.log("Cash flow:", JSON.stringify(response.data, null, 2));

        setCashFlow(response.data);
      } catch (error) {
        console.error("Cash flow error:", error.response?.data || error);
      }
    };

    fetchCashFlow();
  }, [triggerRefresh]);

  return (
    <Card
      title="Salary Allocation & Split Cash Flow"
      className="cashFlow__card"
    >
      <strong className="cashFlow__total">
        {formatCurrency((cashFlow?.monthOverMonth?.current || 0) / 100)}
      </strong>
      {cashFlow?.monthOverMonth?.changePercent !== null &&
        cashFlow?.monthOverMonth?.changePercent !== undefined && (
          <span className="cashFlow__change">
            {cashFlow.monthOverMonth.changePercent > 0 ? "+" : ""}
            {cashFlow.monthOverMonth.changePercent}% from last month
          </span>
        )}
      {/* <EmptyState
        title="No cash flow yet"
        text="Your salary splits will show here."
      /> */}
      <CashFlowChart data={cashFlow?.buckets || []} />
    </Card>
  );
}
