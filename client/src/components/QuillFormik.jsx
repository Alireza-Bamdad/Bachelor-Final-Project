import { useEffect, useRef } from "react";
import Quill from "quill";
import "quill/dist/quill.snow.css";
import { ErrorMessage } from "formik";

const QuillFormik = ({ name, setFieldValue, value, placeholder }) =>{
  const quillRef = useRef(null);

  useEffect(() => {
    if (quillRef.current) return; 
    const quill = new Quill(`#${name}-editor`, {
      theme: "snow",
      placeholder: placeholder || "",
      modules: {
        toolbar: [
          ["bold", "italic", "underline"],
          [{ list: "ordered" }, { list: "bullet" }],
          ["link"],
        ],
      },
    });

    if (value) quill.root.innerHTML = value;

    quill.on("text-change", () => {
      setFieldValue(name, quill.root.innerHTML);
    });

    quillRef.current = quill;
  }, []);

  return (
    <div>
      <div id={`${name}-editor`} className="border rounded h-40 mb-1" />
      <ErrorMessage
        name={name}
        component="div"
        className="text-red-500 mb-2"
      />
    </div>
  );
}

export default  QuillFormik;