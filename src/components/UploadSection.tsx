import { useDropzone } from "react-dropzone";

export default function UploadSection() {

  const { getRootProps, getInputProps } =
    useDropzone();

  return (

    <section className="py-16 md:py-32 px-6">

      <div className="max-w-4xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-12">
          Start Detection
        </h2>

        <div
          {...getRootProps()}
          className="
            border-2
            border-dashed
            border-green-500
            rounded-3xl
            p-20
            text-center
            bg-white/5
            backdrop-blur-xl
            cursor-pointer
          "
        >

          <input {...getInputProps()} />

          <h3 className="text-2xl">
            Drag & Drop Cotton Leaf Image
          </h3>

          <p className="text-slate-400 mt-4">
            or click to browse files
          </p>

        </div>

      </div>

    </section>
  );
}