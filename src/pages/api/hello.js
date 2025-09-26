// pages/api/hello.js

export default async function handler(req, res) {
  try {
    const sheetID = "1_N3EH67SpahaYBrII-u60MaNcff6roX_QCjwoiWgoLw";
    const sheetName = "Sheet1";
    const url = `https://docs.google.com/spreadsheets/d/${sheetID}/gviz/tq?tqx=out:json&sheet=${sheetName}`;

    const response = await fetch(url);
    const text = await response.text();

    const json = JSON.parse(text.substr(47).slice(0, -2));

    const rows = json.table.rows.map((row) =>
      row.c.map((cell) => (cell ? cell.v : ""))
    );
    const headers = json.table.cols.map((col) => col.label);

    const formattedData = rows.map((row) =>
      row.reduce((obj, value, i) => {
        obj[headers[i]] = value;
        return obj;
      }, {})
    );

    res.status(200).json(formattedData);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch sheet data" });
  }
}
