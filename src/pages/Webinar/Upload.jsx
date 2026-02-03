import React, { useState } from "react";
import Papa from "papaparse";
import * as XLSX from "xlsx";
import axios from "axios";

export default function CsvPaymentUpload() {
  const [emails, setEmails] = useState([]);
  const [result, setResult] = useState([]);

  // 1. Read CSV
  const handleFile = (e) => {
    const file = e.target.files[0];

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (res) => {
        const emailList = res.data.map(row => row.email);
        setEmails(emailList);
      }
    });
  };

  // 2. Send to backend
  const fetchPayments = async () => {
    const res = await axios.post(
      "https://dashboard.internshipstudio.com/api/upload_payments_from_csv.php",
      { emails }
    );
    setResult(res.data.data);
  };

  // 3. Download Excel
  const downloadExcel = () => {

    const rows = [];

    result.forEach(item => {
      const row = {
        Email: item.email,
        User_ID: item.user_id
      };

      item.payments.forEach((date, index) => {
        row[`Payment_${index + 1}_Date`] = date;
      });

      rows.push(row);
    });

    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Payments");

    XLSX.writeFile(workbook, "payment_report.xlsx");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Upload CSV & Get Payment Report</h2>

      <input type="file" accept=".csv" onChange={handleFile} />

      <br /><br />

      <button onClick={fetchPayments}>Process CSV</button>

      <br /><br />

      {result.length > 0 && (
        <button onClick={downloadExcel}>
          Download Excel
        </button>
      )}
    </div>
  );
}
