import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const feedbackSchema = Yup.object({
  studentName: Yup.string().required("Student Name is required"),

  age: Yup.number()
    .required("Age is required")
    .min(18, "Minimum age is 18")
    .max(99, "Maximum age is 99"),

  course: Yup.string().required("Please select a course"),

  comments: Yup.string().test(
    "comments",
    "Comments must be at least 15 characters",
    (value) => !value || value.length >= 15
  ),
});

const FeedbackForm = () => {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">

        <h2 className="text-3xl font-bold text-center text-green-600 mb-6">
          Course Feedback
        </h2>

        <Formik
          initialValues={{
            studentName: "",
            age: "",
            course: "",
            comments: "",
          }}
          validationSchema={feedbackSchema}
          onSubmit={(values, { resetForm, setSubmitting }) => {
            setTimeout(() => {
              console.log(values);
              alert("Feedback Submitted Successfully!");
              resetForm();
              setSubmitting(false);
            }, 2000);
          }}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-4">

              <div>
                <label className="font-semibold">Student Name</label>
                <Field
                  name="studentName"
                  className="w-full border rounded-lg p-2 mt-1"
                />
                <ErrorMessage
                  name="studentName"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              <div>
                <label className="font-semibold">Age</label>
                <Field
                  type="number"
                  name="age"
                  className="w-full border rounded-lg p-2 mt-1"
                />
                <ErrorMessage
                  name="age"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              <div>
                <label className="font-semibold">Course</label>
                <Field
                  as="select"
                  name="course"
                  className="w-full border rounded-lg p-2 mt-1"
                >
                  <option value="">Select Course</option>
                  <option value="React">React</option>
                  <option value="Angular">Angular</option>
                  <option value="Vue">Vue</option>
                </Field>
                <ErrorMessage
                  name="course"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              <div>
                <label className="font-semibold">Comments</label>
                <Field
                  as="textarea"
                  rows={4}
                  name="comments"
                  className="w-full border rounded-lg p-2 mt-1"
                />
                <ErrorMessage
                  name="comments"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 disabled:bg-gray-400"
              >
                {isSubmitting ? "Submitting..." : "Submit"}
              </button>

            </Form>
          )}
        </Formik>

      </div>
    </div>
  );
};

export default FeedbackForm;