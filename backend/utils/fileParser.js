import csv from "csv-parser";
import xlsx from "xlsx";
import fs from "fs";

export const parseFile = (file) => {
  return new Promise((resolve, reject) => {
    if (file.originalname.endsWith(".csv")) {
      const results = [];
      const stream = fs.createReadStream(file.path);

      stream
        .pipe(csv())
        .on("data", (data) => results.push(data))
        .on("end", () => resolve(results))
        .on("error", reject);

    } else if (file.originalname.endsWith(".xlsx")) {
      const workbook = xlsx.readFile(file.path);

      const sheet = workbook.Sheets[workbook.SheetNames[0]];

  const data = xlsx.utils.sheet_to_json(sheet);

  resolve(data);

    } else {
      reject("Unsupported file format");
    }
  });
};
