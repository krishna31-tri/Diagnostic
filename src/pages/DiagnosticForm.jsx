import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Editor from "../components/Editor";
import "../index.css";

export default function DiagnosticForm() {
  const [content, setContent] = useState("");

  const handlePrint = () => window.print();

  return (
    <div className="page">
      <Header />
      <div className="content">
        <Editor value={content} onChange={setContent} />
      </div>
      <Footer />

      <button className="print-btn" onClick={handlePrint}>
        🖨️ Print / Save PDF
      </button>
    </div>
  );
}
