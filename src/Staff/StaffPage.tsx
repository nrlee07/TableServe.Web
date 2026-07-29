// src/menuItems/MenuItemsPage.tsx
import { useEffect, useState } from "react";
import { IStaff } from "./IStaff";
import { StaffAPI } from "./StaffAPI";

function Staff() {
  const [loading, setLoading] = useState(false);
  const [Staff, setStaff] = useState<IStaff[]>([]);

  async function loadStaff() {
    setLoading(true);
    try {
      const data = await StaffAPI.list();
      setStaff(data);
    } catch (error: any) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStaff();
  }, []);

  return (
    <section className="content container-fluid mx-5 my-2 py-4">
      <h2 className="pb-4 mb-4 border-bottom border-2">Staff</h2>
      <section className="list d-flex flex-row flex-wrap bg-light gap-5 p-4 rounded-4">
        {loading && <p>Loading…</p>}
        {Staff.map((Staff) => (
          <div
            className="card p-4"
            style={{ width: "23rem" }}
            key={Staff.id}
          >
          </div>
        ))}
      </section>
    </section>
  );
}

export default Staff;

 import StaffCardSkeleton from "./StaffCardSkeleton";
  ...
  function StaffPage() {
    const [loading, setLoading] = useState(false);   // already added in Lesson 4
    const [Staff, setStaff] = useState<IStaff[]>([]);
   const StaffCardSkeletons = Array.from(Array(12), (_value, index) => (
     <StaffCardSkeleton key={index} />
   ));
    ...
    return (
      ...
      <section className="list d-flex flex-row flex-wrap bg-light gap-5 p-4 rounded-4">
       {loading && StaffCardSkeleton}
        {Staff.map((Staff) => (
          <StaffCard key={Staff.id} Staff={Staff} />
        ))}
      </section>
      ...
    );
  }