import { Formik, Form, Field } from "formik";
import { nanoid } from "nanoid";
import * as Yup from "yup";
import css from "./ContactForm.module.css";

const schema = Yup.object({
  name: Yup.string().min(3).max(50).required("Name is required"),
  number: Yup.string().min(3).max(50).required("Number is required"),
});

export default function ContactForm({ onAdd }) {
  const formatPhone = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 7);
    if (digits.length <= 3) return digits;
    if (digits.length <= 5)
      return `${digits.slice(0, 3)}-${digits.slice(3)}`;
    return `${digits.slice(0, 3)}-${digits.slice(3, 5)}-${digits.slice(5)}`;
  };

  return (
    <Formik
      initialValues={{ name: "", number: "" }}
      validationSchema={schema}
      onSubmit={(values, actions) => {
        onAdd({ id: nanoid(), ...values });
        actions.resetForm();
      }}
    >
      {({ values, setFieldValue }) => (
        <Form className={css.form}>
          <label >Name</label>
          <Field name="name"/>
          <label >Number</label>
          <input
            type="text"
            value={values.number}
            onChange={(e) =>
              setFieldValue("number", formatPhone(e.target.value))
            }
            
          />

          <button type="submit">Add Contact</button>
        </Form>
      )}
    </Formik>
  );
}