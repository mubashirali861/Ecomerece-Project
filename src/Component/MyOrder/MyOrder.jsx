// import React from "react";
// import "./MyOrder.css";
// import Table from "./../Common/Table";
// import useData from "../../hooks/useData";

// const MyOrder = () => {
//   let {data:orders,error,isLoading} = useData("/order");
//   return (
//     <section className="align_center myorder_page">
//       {orders && <Table headings={["Order", "Products", "Total", "Status"]}>
//         <tr>
//           <td>1</td>
//           <td>iphone 14</td>
//           <td>$1294</td>
//           <td>Shipped</td>
//         </tr>
//       </Table>}
//     </section>
//   );
// };

// export default MyOrder;

import React from "react";
import "./MyOrder.css";
import Table from "./../Common/Table";
import useData from "./../../hooks/useData";
import Loader from "./../Common/Loader";
const MyOrder = () => {
  let { data: orders, error, isLoading } = useData("/order");

  let getProductString = (order) => {
    let productStringArr = order.products.map(
      (p) => `${p.product.title} (${p.quantity}) `
    );

    return productStringArr.join(", ");
  };
  return (
    <section className="align_center myorder_page">
      {isLoading && <Loader />}
      {error && <em className="form_error">{error}</em>}
      {orders && (
        <Table headings={["Order", "Products", "Total", "Status"]}>
          <tbody>
            {orders.map((order, index) => (
              <tr key={order._id}>
                <td>{index + 1}</td>
                <td>{getProductString(order)}</td>
                <td>${order.total}</td>
                <td>{order.status}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </section>
  );
};

export default MyOrder;
