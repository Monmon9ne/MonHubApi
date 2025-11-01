let logs = []; 

export default async function handler(req, res) {
    if (req.method === "POST") {
        const payload = req.body ?? {};
        const record = {
            id: Date.now().toString(36) + "-" + Math.floor(Math.random()*10000),
            time: new Date().toISOString(),
            data: payload
        };
        logs.unshift(record);
        if (logs.length > 500) logs.length = 500;
        return res.status(200).json({ ok: true, message: "received", recordId: record.id });
    }

    if (req.method === "GET") {
        const limit = Math.min(parseInt(req.query.limit || "50", 10), 500);
        return res.status(200).json({ ok: true, count: logs.length, logs: logs.slice(0, limit) });
    }

    return res.status(405).json({ ok: false, error: "method not allowed" });
}
