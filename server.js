const express = require("express");
const cors = require("cors");
const ExcelJS = require("exceljs");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Excel Export API is running" });
});

app.post("/export", async (req, res) => {
  const rows = Array.isArray(req.body) ? req.body : req.body.rows || [];

  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Sheet1");

  if (rows.length > 0) {
    const headers = Object.keys(rows[0]);
    worksheet.addRow(headers);

    rows.forEach((row) => {
      worksheet.addRow(headers.map((header) => row[header]));
    });
  } else {
    worksheet.addRow(["No data provided"]);
  }

  res.setHeader(
    "Content-Type",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  );
  res.setHeader("Content-Disposition", `attachment; filename="export.xlsx"`);

  await workbook.xlsx.write(res);
  res.end();
});

module.exports = app;