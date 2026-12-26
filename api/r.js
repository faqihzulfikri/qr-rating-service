import fs from "fs";
import path from "path";

export default function handler(req, res) {
  const kode = String(req.query.kode || "").trim();

  try {
    const jsonPath = path.join(process.cwd(), "toko.json");
    const data = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
    const tujuan = String(data[kode] || "").trim();

    if (tujuan.startsWith("https://") || tujuan.startsWith("http://")) {
      res.setHeader("Cache-Control", "no-store, max-age=0");
      return res.redirect(302, tujuan);
    }

    res.setHeader("Content-Type", "text/html; charset=utf-8");
    return res
      .status(404)
      .send(`<h3>QR ${kode || "-"} belum diaktifkan</h3><p>Hubungi admin.</p>`);
  } catch {
    return res.status(500).send("Gagal memuat toko.json");
  }
}
