import fs from "fs";
import path from "path";

const dataFile = path.join(process.cwd(), "data.json");

export default function handler(req, res) {
  const { id } = req.query;
  const data = fs.existsSync(dataFile) ? JSON.parse(fs.readFileSync(dataFile)) : {};
  res.status(200).send(data[id] || "off");
}