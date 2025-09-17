import fs from "fs";
import path from "path";

const dataFile = path.join(process.cwd(), "data.json");

function loadData() {
  if (!fs.existsSync(dataFile)) return {};
  return JSON.parse(fs.readFileSync(dataFile));
}

function saveData(data) {
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
}

export default function handler(req, res) {
  const { id, state } = req.query;
  if (!id || !state) return res.status(400).send("Missing params");

  const data = loadData();
  data[id] = state;
  saveData(data);

  res.status(200).send(`Updated ${id} to ${state}`);
}