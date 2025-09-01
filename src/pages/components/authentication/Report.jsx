import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import axios from "axios";
import { useAuth } from "../context/Authcontext";

export default function Reports() {
  const { dbName } = useParams();
  const { user } = useAuth();
  const [reportData, setReportData] = useState({});
  const [batchName, setBatchName] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [batchHeader, setBatchHeader] = useState(false);
  const [loading, setLoading] = useState(true);
  const [fetchTrigger, setFetchTrigger] = useState(false);

  useEffect(() => {
    if (dbName) {
      setLoading(true);
      fetch(`http://127.0.0.1:8000/reports/${dbName}/`)
        .then((res) => {
          if (!res.ok) throw new Error("Failed to fetch data");
          return res.json();
        })
        .then((data) => {
          setBatchHeader(data.mode === "batch_header");
          setReportData({ data: {} });
          setLoading(false);
        })
        .catch(() => {
          setReportData({ data: {} });
          setLoading(false);
        });
    }
  }, [dbName]);

  useEffect(() => {
    if (dbName && fetchTrigger) {
      setLoading(true);
      let url = `http://127.0.0.1:8000/reports/${dbName}/`;
      if (batchHeader && batchName) {
        url += `?batch_name=${encodeURIComponent(batchName)}`;
      } else if (!batchHeader && fromDate && toDate) {
        url += `?from_date=${fromDate}&to_date=${toDate}`;
      } else {
        setReportData({ data: {} });
        setLoading(false);
        return;
      }

      fetch(url)
        .then((res) => {
          if (!res.ok) throw new Error("Failed to fetch data");
          return res.json();
        })
        .then((data) => {
          setReportData(data);
          setLoading(false);
        })
        .catch(() => {
          setReportData({ data: {} });
          setLoading(false);
        });
    }
  }, [dbName, fetchTrigger, batchHeader, batchName, fromDate, toDate]);

  const handleApplyFilter = () => {
    setFetchTrigger(!fetchTrigger);
  };

  const handleDownloadPDF = async () => {
    if (!user?.user_id) {
      alert("User not logged in.");
      console.error("No user_id available");
      return;
    }

    try {
      console.log("Logging report download:", { user_id: user.user_id, db_name: dbName });
      const logResponse = await axios.post("http://127.0.0.1:8000/user/log-report-download/", {
        user_id: user.user_id,
        db_name: dbName,
      });
      console.log("Log response:", logResponse.data);

      const userResponse = await axios.get(`http://127.0.0.1:8000/user/users/?user_id=${user.user_id}`);
      const username = userResponse.data.find(item => item.user_id === user.user_id)?.username || user.user_id;
      console.log("Using username:", username);

      const currentDateTime = new Date().toLocaleString();
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      let currentY = 15;

      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.text("SYSTEM SUPPLIED BY : ANTOGLOBAL INDIA PVT LTD", pageWidth / 2, currentY, { align: "center" });
      currentY += 6;
      doc.text("CLIENT : SOFTGEL HEALTHCARE", pageWidth / 2, currentY, { align: "center" });
      currentY += 6;
      doc.text(`PLANT: ${dbName.toUpperCase()}`, pageWidth / 2, currentY, { align: "center" });
      currentY += 8;

      const isNumericColumn = (rows, colIndex) => {
        return rows.every(row => {
          const cell = row[colIndex];
          return cell === null || !isNaN(parseFloat(cell)) && isFinite(cell);
        });
      };

      const addTable = (title, columns, rows, fontSize = 10, headFontSize = 11) => {
        if (!columns || rows.length === 0) return;
        if (currentY > pageHeight - 40) {
          doc.addPage();
          currentY = 15;
        }

        doc.setFont("helvetica", "bold");
        doc.setFontSize(10);
        doc.text(title.toUpperCase(), pageWidth / 2, currentY, { align: "center" });
        currentY += 5;

        autoTable(doc, {
          head: [columns],
          body: rows.map(row => row.map(cell => (cell === null ? "" : String(cell)))),
          startY: currentY,
          theme: "grid",
          headStyles: {
            fillColor: [255, 255, 255],
            textColor: [0, 0, 0],
            fontStyle: "bold",
            font: "helvetica",
            fontSize: headFontSize,
            halign: "center",
            lineWidth: 0.2,
            lineColor: [204, 204, 204],
          },
          bodyStyles: {
            textColor: [0, 0, 0],
            halign: "center",
            lineColor: [204, 204, 204],
            lineWidth: 0.2,
            fontSize: fontSize,
          },
          styles: {
            font: "helvetica",
            fontSize: fontSize,
            lineWidth: 0.2,
            lineColor: [204, 204, 204],
          },
          margin: { left: 10, right: 10 },
          tableWidth: "auto",
        });

        currentY = doc.lastAutoTable.finalY + 10;
      };

      const tablesAdded = Object.keys(reportData.data || {}).filter(
        (tableName) => reportData.data[tableName]?.rows?.length > 0
      );

      if (tablesAdded.length === 0) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        doc.text("No data available for the selected filters.", pageWidth / 2, currentY, { align: "center" });
        currentY += 10;
      } else {
        tablesAdded.forEach((tableName) => {
          const tableObj = reportData.data[tableName];
          const numCols = tableObj.columns.length;
          const isAuditLogOrAlarm = tableName.toLowerCase().includes("audit") || tableName.toLowerCase().includes("alarm");
          const fontSize = isAuditLogOrAlarm ? 7 : 8; // Smaller font for audit log and alarm server
          const headFontSize = isAuditLogOrAlarm ? 8 : 9;

          // Check if all columns (excluding titles) are numeric
          const isAllNumeric = tableObj.columns.every((_, index) => isNumericColumn(tableObj.rows, index));

          if (numCols > 8 && isAllNumeric) {
            // For numeric-only data, limit to 8 columns
            addTable(
              tableName,
              tableObj.columns.slice(0, 8),
              tableObj.rows.map(row => row.slice(0, 8)),
              fontSize,
              headFontSize
            );
          } else if (numCols > 7 && !isAllNumeric) {
            // For mixed data, split into portions of 5 columns, with the last portion taking the remainder
            let startIndex = 0;
            let partNumber = 1;
            while (startIndex < numCols) {
              const columnsToTake = Math.min(5, numCols - startIndex);
              if (columnsToTake > 0) {
                addTable(
                  `${tableName} (Part ${partNumber})`,
                  tableObj.columns.slice(startIndex, startIndex + columnsToTake),
                  tableObj.rows.map(row => row.slice(startIndex, startIndex + columnsToTake)),
                  fontSize,
                  headFontSize
                );
                startIndex += columnsToTake;
                partNumber++;
              }
            }
          } else {
            // Normal table with 7 or fewer columns
            addTable(tableName, tableObj.columns, tableObj.rows, isAuditLogOrAlarm ? 7 : 10, isAuditLogOrAlarm ? 8 : 11);
          }
        });
      }

      if (currentY > pageHeight - 30) {
        doc.addPage();
        currentY = 15;
      }
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.text("Reviewed by:", 10, pageHeight - 25);
      doc.rect(35, pageHeight - 32, 50, 10);

      const totalPages = doc.internal.getNumberOfPages();
      for (let i = 1; i <= totalPages; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.text(`Page ${i} of ${totalPages}`, pageWidth - 10, pageHeight - 5, { align: "right" });
        doc.text(`Username: ${username} | ${currentDateTime}`, 10, pageHeight - 5);
      }

      doc.save(`${dbName}_report.pdf`);
    } catch (err) {
      console.error("Error logging report download:", err.response?.data || err.message);
      alert(`Failed to log report download: ${err.response?.data?.error || err.message}`);
    }
  };

  const isFilterValid = batchHeader ? batchName.trim() !== "" : fromDate && toDate;

  return (
    <div className="p-6">
      <h2 className="mb-6 text-2xl font-bold text-blue-600">
        Dynamic Reports Viewer
      </h2>
      {loading ? (
        <p>Loading data...</p>
      ) : !dbName ? (
        <p>Please select a database from the sidebar.</p>
      ) : (
        <>
          <div className="flex flex-wrap gap-4 mb-6">
            {batchHeader ? (
              <div>
                <label className="mr-2 font-medium">Batch Name:</label>
                <input
                  type="text"
                  value={batchName}
                  onChange={(e) => setBatchName(e.target.value)}
                  className="border rounded px-2 py-1"
                  placeholder="Enter batch name"
                />
              </div>
            ) : (
              <>
                <div>
                  <label className="mr-2 font-medium">From:</label>
                  <input
                    type="date"
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    className="border rounded px-2 py-1"
                  />
                </div>
                <div>
                  <label className="mr-2 font-medium">To:</label>
                  <input
                    type="date"
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                    className="border rounded px-2 py-1"
                  />
                </div>
              </>
            )}
            <button
              onClick={handleApplyFilter}
              disabled={!isFilterValid}
              className={`px-4 py-2 rounded shadow ${
                isFilterValid
                  ? "bg-green-600 text-white hover:bg-green-700"
                  : "bg-gray-400 text-white cursor-not-allowed"
              }`}
            >
              Apply Filter
            </button>
            <button
              onClick={handleDownloadPDF}
              disabled={Object.keys(reportData.data || {}).length === 0}
              className={`px-4 py-2 rounded shadow ${
                Object.keys(reportData.data || {}).length > 0
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-gray-400 text-white cursor-not-allowed"
              }`}
            >
              Download as PDF
            </button>
          </div>
          {batchHeader && !batchName ? (
            <p>Please enter a batch name and apply the filter.</p>
          ) : Object.keys(reportData.data || {}).length === 0 && !loading ? (
            <p>No data available for the selected filters.</p>
          ) : null}
        </>
      )}
    </div>
  );
}