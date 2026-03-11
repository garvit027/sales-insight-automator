import fs from "fs";
import path from "path";

export const connectDB = async () => {
  console.log("Using Local Storage DB Service.");
};

const dbPath = path.join(process.cwd(), "dataStore.json");

// Initialize DB if it doesn't exist
if (!fs.existsSync(dbPath)) {
  fs.writeFileSync(dbPath, JSON.stringify([]));
}

export const saveRecord = (record) => {
  try {
    const data = fs.readFileSync(dbPath, "utf-8");
    const records = JSON.parse(data);
    records.push({
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      ...record
    });
    fs.writeFileSync(dbPath, JSON.stringify(records, null, 2));
    console.log("Record saved to local dataStore.json.");
  } catch (error) {
    console.error("Error saving record to local DB:", error);
  }
};
