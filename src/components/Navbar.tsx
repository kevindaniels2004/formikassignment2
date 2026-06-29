import { NavLink } from "react-router-dom";

const Navbar = () => {
  const navClass = ({ isActive }: { isActive: boolean }) =>
    `px-4 py-2 rounded-lg font-semibold transition ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-gray-700 hover:bg-blue-100"
    }`;

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold text-blue-600">
          Formik + Yup
        </h1>

        <div className="flex gap-4">

          <NavLink to="/" className={navClass}>
            Contact
          </NavLink>

          <NavLink to="/signup" className={navClass}>
            Sign Up
          </NavLink>

          <NavLink to="/feedback" className={navClass}>
            Feedback
          </NavLink>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;