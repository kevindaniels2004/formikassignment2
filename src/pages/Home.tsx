import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-purple-100 px-4">
      <div className="max-w-4xl text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-800 mb-6">
          Formik + Yup Validation
        </h1>

        <p className="text-lg text-gray-600 mb-10">
          This project demonstrates three React forms built using
          <span className="font-semibold text-blue-600"> Formik</span>,
          <span className="font-semibold text-purple-600"> Yup</span>,
          <span className="font-semibold text-cyan-600"> React Router DOM</span>,
          and
          <span className="font-semibold text-green-600"> Tailwind CSS</span>.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          <Link
            to="/contact"
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition"
          >
            <h2 className="text-2xl font-bold text-blue-600 mb-3">
              Contact Form
            </h2>

            <p className="text-gray-500">
              Validate Full Name, Email and Message.
            </p>
          </Link>

          <Link
            to="/signup"
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition"
          >
            <h2 className="text-2xl font-bold text-purple-600 mb-3">
              Sign Up Form
            </h2>

            <p className="text-gray-500">
              Password Confirmation using Yup.ref().
            </p>
          </Link>

          <Link
            to="/feedback"
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition"
          >
            <h2 className="text-2xl font-bold text-green-600 mb-3">
              Feedback Form
            </h2>

            <p className="text-gray-500">
              Async submit with loading button.
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;