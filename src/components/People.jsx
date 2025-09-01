import { Link, Outlet } from "react-router-dom";

const People = ({ staff }) => {
  return (
    <>
    <div className="container-fluid">
      <h2>Meet our Staff</h2>
      <ul className="list-group">
        {staff.map((person) => (
          <li className="list-group-item" key={person.staffNumber}>
            <Link className="btn btn-success custom" to={person.staffId}>{person.fullName}</Link>
          </li>
        ))}
      </ul>
      <Outlet />
    </div>

    </>
  );
};

export default People;

