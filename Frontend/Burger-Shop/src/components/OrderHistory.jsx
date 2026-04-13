import React, { useEffect, useState } from "react";
import axios from "axios";

function OrderHistory() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3000/api/order/order-history",
        );
        setOrders(res.data.data || []);
      } catch (err) {
        console.log(err);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div className="p-6 bg-gray-900 min-h-screen text-white">
      <h1 className="text-2xl font-bold mb-6 text-yellow-400">Order History</h1>

      <table className="w-full border bg-gray-300 text-black border-gray-700">
        <thead className="bg-black text-yellow-400">
          <tr>
            <th className="p-3 text-left">Name</th>
            <th className="p-3 text-left">Email</th>
            <th className="p-3 text-left">Items</th>
            <th className="p-3 text-left">Combos</th>
            <th className="p-3 text-left">Actual</th>
            <th className="p-3 text-left">Paid</th>
            <th className="p-3 text-left">Saved</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order, index) => (
            <tr key={index} className="border-t border-gray-800">
              <td className="p-3">{order.name}</td>
              <td className="p-3">{order.email}</td>

              <td className="p-3">
                {(Array.isArray(order.items) ? order.items : []).map(
                  (i, idx) => (
                    <div key={idx}>
                       {i.name} × {i.qty}
                    </div>
                  ),
                )}
              </td>

              <td className="p-3">
                {(Array.isArray(order.appliedCombos)
                  ? order.appliedCombos
                  : []
                ).map((c) => (
                  <div key={c.name}>
                   {c.name} × {c.count}
                  </div>
                ))}
              </td>

              <td className="p-3">₹{order.actualTotal}</td>
              <td className="p-3">₹{order.optimizedTotal}</td>
              <td className="p-3">
                ₹{order.actualTotal - order.optimizedTotal}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default OrderHistory;
