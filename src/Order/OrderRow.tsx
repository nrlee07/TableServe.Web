 import Dropdown from "react-bootstrap/Dropdown";
 import { Link } from "react-router-dom";
 import bootstrapIcons from "../assets/bootstrap-icons.svg";
 import { orderAPI } from "./OrderAPI";
  ...
 function OrderRow({ order }: IOrderRowProps) {
 function OrderRow({ order, onRemove }: IOrderRowProps) {
    return (
      <tr>
        ...
       <td>{/* 3-dots dropdown — section 5 */}</td>
       <td>+         <Dropdown className="d-inline">
          <Dropdown.Toggle className="btn btn-light" style={{ background: "none" }}>
             <svg className="bi pe-none" width={20} height={20} fill="#007AFF">
               <use xlinkHref={`${bootstrapIcons}#three-dots-vertical`} />
             </svg>
           </Dropdown.Toggle>
           <Dropdown.Menu>
             <Dropdown.Item as={Link} to={`/orders/detail/${order.id}`}>View</Dropdown.Item>
             <Dropdown.Item as="a" href="#" onClick={async (event) => {
               event.preventDefault();
               if (confirm("Are you sure you want to delete this order?")) {
                 if (order.id) {
                   await orderAPI.delete(order.id);
                   onRemove(order);   // tell the parent to drop the row
                 }
               }
             }}>
               Delete
             </Dropdown.Item>
           </Dropdown.Menu>
         </Dropdown>
       </td>
      </tr>
    );
  }