 import { Link } from "react-router-dom";
 import Dropdown from "react-bootstrap/Dropdown";
 import bootstrapIcons from "../assets/bootstrap-icons.svg";
import Staff from "./StaffPage";
  ...
  function StaffEdit({ menuItem }: IStaffCardProps) {
    return (
      <div className="card p-4" style={{ width: "23rem" }}>
       <div className="d-flex justify-content-end">
            <Dropdown>
           <Dropdown.Toggle className="btn btn-light" style={{ background: "none" }}>
             <svg className="bi pe-none" width={20} height={20} fill="#007AFF">
               <use xlinkHref={`${bootstrapIcons}#three-dots-vertical`} />
             </svg>
           </Dropdown.Toggle>
           <Dropdown.Menu>
             <Dropdown.Item as={Link} to={`/staff/edit/${Staff.id}`}>Edit</Dropdown.Item>
           </Dropdown.Menu>
         </Dropdown>
       </div>
        <span className="fs-4 fw-medium">{Staff.name}</span>
        <span className="fs-5 fw-light">${Staff.email}</span>
      </div>
    );
  }