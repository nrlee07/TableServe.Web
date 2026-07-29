// src/menuItems/StaffAPI.ts
import { IStaff, Staff } from "./IStaff";

const url = "http://localhost:5556/api/staff";

  export const StaffAPI = {
    ...  // list (Lesson 4)

  find(id: number): Promise<Staff> {
    return fetch(`${url}/${id}`).then((response) => response.json());
  },
   post(Staff: IStaff): Promise<Staff> {
     return fetch(url, {
       method: "POST",
       body: JSON.stringify(menuItem),
       headers: { "Content-Type": "application/json" },
     }).then((response) => response.json());
   },
   put(Staff: IStaff): Promise<IStaff> {
     return fetch(`${url}/${Staff.id}`, {
       method: "PUT",
             body: JSON.stringify(Staff),
       headers: { "Content-Type": "application/json" },
     }).then((response) => response.json());
   },
  };