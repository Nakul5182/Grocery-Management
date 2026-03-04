import React, { useState } from "react";

function BillingSales() {
  const [sales, setSales] = useState([]);
  const [amount, setAmount] = useState("");

  const generateInvoice = () => {
    const profit = amount * 0.2;

    const newSale = {
      id: Date.now(),
      amount,
      profit,
    };

    setSales([...sales, newSale]);
    setAmount("");
  };

  return (
    <div>
      <h2>Billing & Sales</h2>

      <div className="card">
        <input
          type="number"
          placeholder="Sale Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button onClick={generateInvoice}>Generate Invoice</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Amount</th>
            <th>Profit (20%)</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((s) => (
            <tr key={s.id}>
              <td>₹{s.amount}</td>
              <td>₹{s.profit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BillingSales;
