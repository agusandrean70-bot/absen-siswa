/**
 * Vercel Serverless Function Proxy -> Google Apps Script Web App API
 * Cara pakai: Tambahkan Environment Variable `GAS_API_URL` di Project Settings Vercel
 * berisi URL Web App deployment (https://script.google.com/macros/s/.../exec).
 */
module.exports = async function handler(req, res) {
  const gasUrl = process.env.GAS_API_URL;
  if (!gasUrl) {
    return res.status(500).json({
      status: "error",
      message: "Environment Variable GAS_API_URL belum diatur di Dashboard Vercel."
    });
  }

  try {
    const payloadBody = typeof req.body === "string" ? req.body : JSON.stringify(req.body || {});
    const gasResponse = await fetch(gasUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: payloadBody,
      redirect: "follow"
    });

    const text = await gasResponse.text();
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    return res.status(200).send(text);
  } catch (err) {
    return res.status(502).json({
      status: "error",
      message: "Gagal meneruskan permintaan ke Google Apps Script: " + err.message
    });
  }
};
