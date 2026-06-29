import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const contactSchema = Yup.object({
  fullName: Yup.string()
    .min(2, "Minimum 2 characters")
    .required("Full Name is required"),

  email: Yup.string()
    .email("Enter a valid email")
    .required("Email is required"),

  message: Yup.string()
    .min(10, "Message must be at least 10 characters")
    .required("Message is required"),

  domain: Yup.string()
  .min(10,"messsage must be at least 10 characters")
  .required("domain is required")

});

const ContactForm = () => {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">

        <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Contact Form
        </h2>

        <Formik
          initialValues={{
            fullName: "",
            email: "",
            message: "",
          }}
          validationSchema={contactSchema}
          onSubmit={(values, { resetForm }) => {
            console.log(values);
            resetForm();
          }}
        >
          <Form className="space-y-4">

            <div>
              <label className="block font-semibold mb-1">
                Full Name
              </label>

              <Field
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <ErrorMessage
                name="fullName"
                component="div"
                className="text-red-500 text-sm"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">
                Email
              </label>

              <Field
                type="email"
                name="email"
                placeholder="Enter your email"
                className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <ErrorMessage
                name="email"
                component="div"
                className="text-red-500 text-sm"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">
                domain
              </label>

              <Field
                as="textarea"
                rows={2}
                name="domain"
                placeholder="enter your domain"
                className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <ErrorMessage
                name="domain"
                component="div"
                className="text-red-500 text-sm"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">
                Message
              </label>

              <Field
                as="textarea"
                rows={4}
                name="message"
                placeholder="Write your message"
                className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <ErrorMessage
                name="message"
                component="div"
                className="text-red-500 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Submit
            </button>

          </Form>
        </Formik>

      </div>
    </div>
  );
};

export default ContactForm;