 import { useEffect, useState, SyntheticEvent } from "react";
 import { useSearchParams } from "react-router-dom";
  ...
  function OrdersPage() {
    const [orders, setOrders] = useState<IOrder[]>([]);
   const [searchParams, setSearchParams] = useSearchParams();

    async function loadOrders() {
     const data = await orderAPI.list(searchParams.get("status") ?? undefined);
      setOrders(data);
    }
    ...
    useEffect(() => {
      loadOrders();

   }, [searchParams.get("status")]);   // ← re-runs when the filter changes

   function handleStatusChange(event: SyntheticEvent) {
         setSearchParams({ status: (event.target as HTMLSelectElement).value });
   }

    return (
      <section className="content container-fluid mx-5 my-2 py-4">
        <h2 className="pb-4 mb-4 border-bottom border-2">Orders</h2>
        <section className="list bg-body-tertiary p-4 rounded-4">
        <select id="status" className="form-select w-auto mb-3"
           value={searchParams.get("status") ?? ""}
           onChange={handleStatusChange}>
           <option value="">All</option>
           <option value="PLACED">Placed</option>
           <option value="PREPARING">Preparing</option>
           <option value="READY">Ready</option>
           <option value="SERVED">Served</option>
           <option value="CANCELLED">Cancelled</option>
         </select>
         <table className="table table-hover w-100 rounded-4">
            ...
          </table>
        </section>
      </section>
    );
  }