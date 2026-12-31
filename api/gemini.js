export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.AQ.Ab8RN6KXxD-_x_vg0-A8MhWrf3EF1HTaSAnhcUgZTYH57VfNVg;
  if (!apiKey) {
    return res.status(500).json({ error: "GEMINI_API_KEY is not configured" });
  }

  const { model, payload } = req.body || {};
  const allowedModels = new Set([
    "gemini-2.5-flash",
    "gemini-3.1-flash-image"
  ]);
  const targetModel = allowedModels.has(model) ? model : "gemini-2.5-flash";

  try {
    const upstream = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${targetModel}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }
    );

    const data = await upstream.json();
    return res.status(upstream.status).json(data);
  } catch (err) {
    return res.status(502).json({ error: "Upstream Gemini request failed", details: String(err) });
  }
}