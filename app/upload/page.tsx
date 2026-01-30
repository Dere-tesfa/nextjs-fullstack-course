"use client";
import { CldUploadWidget } from "next-cloudinary";
const UploadPage = () => {
  return (
    <>
      <CldUploadWidget
        uploadPreset="rrgaupyy"
        onUploadAdded={(result, widget) => {
          console.log("Upload added:", result);
        }}
      >
        {({ open }) => {
          return (
            <button onClick={() => open()} className="btn btn-primary m-4">
              Upload files
            </button>
          );
        }}
      </CldUploadWidget>
    </>
  );
};

export default UploadPage;
