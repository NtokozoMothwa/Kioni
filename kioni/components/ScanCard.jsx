import { generateCSV, generatePDF } from "../utils/reportGenerator";

export default function ScanCard({ title, status, riskScore }) {
  const scanData = { title, status, riskScore };

  return (
    <div className="p-4 bg-gray-800 rounded-lg text-white shadow-lg">
      <h3 className="font-bold text-xl">{title}</h3>
      <p className="mt-2">Risk Score: <span className="font-bold">{riskScore}</span></p>
      <p>Status: {status}</p>

      <div className="mt-4 flex gap-3">
        <button
          onClick={() => generateCSV(scanData)}
          className="px-3 py-2 bg-blue-500 rounded-md"
        >
          Download CSV
        </button>

        <button
          onClick={() => generatePDF(scanData)}
          className="px-3 py-2 bg-green-500 rounded-md"
        >
          Download PDF
        </button>
      </div>
    </div>
  );
}
