import express from "express";
import fetch from "node-fetch";
const router = express.Router();

router.get("/test", async (req, res) => {
  try {
    const xml = `
    <ENVELOPE>
      <HEADER><TALLYREQUEST>Export Data</TALLYREQUEST></HEADER>
      <BODY>
        <EXPORTDATA>
          <REQUESTDESC>
            <REPORTNAME>Trial Balance</REPORTNAME>
            <STATICVARIABLES>
              <SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT>
            </STATICVARIABLES>
          </REQUESTDESC>
        </EXPORTDATA>
      </BODY>
    </ENVELOPE>`;
    const r = await fetch(process.env.TALLY_NODE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/xml" },
      body: xml,
    });
    const text = await r.text();
    res.send(text);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
