import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const signupSchema = Yup.object({
  email: Yup.string()
    .email("Enter a valid email")
    .required("Email is required"),

  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),

  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords do not match")
    .required("Confirm Password is required"),
});

const SignupForm = () => {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">

        <h2 className="text-3xl font-bold text-center text-purple-600 mb-6">
          Sign Up
        </h2>

        <Formik
          initialValues={{
            email: "",
            password: "",
            confirmPassword: "",
          }}
          validationSchema={signupSchema}
          onSubmit={(values, { resetForm }) => {
            console.log(values);
            alert("Sign Up completed successfully!");
            resetForm();
          }}
        >
          <Form className="space-y-4">

            <div>
              <label className="block font-semibold mb-1">Email</label>
              <Field
                type="email"
                name="email"
                placeholder="Enter Email"
                className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <ErrorMessage
                name="email"
                component="div"
                className="text-red-500 text-sm"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Password</label>
              <Field
                type="password"
                name="password"
                placeholder="Enter Password"
                className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <ErrorMessage
                name="password"
                component="div"
                className="text-red-500 text-sm"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">
                Confirm Password
              </label>
              <Field
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <ErrorMessage
                name="confirmPassword"
                component="div"
                className="text-red-500 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition"
            >
              Sign Up
            </button>

          </Form>
        </Formik>

      </div>
    </div>
  );
};

export default SignupForm;