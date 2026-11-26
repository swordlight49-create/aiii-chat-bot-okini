const fs = require("fs");
const path = require("path");
const express = require("express");
const cors = require("cors");
const { GoogleGenAI } = require("@google/genai");

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_SECRET = process.env.ADMIN_SECRET_CODE || "190120001505200028032000";
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";
const DATA_FILE = path.join(__dirname, "chats.json");

app.use(cors());
app.use(express.json());

const ai = GEMINI_API_KEY ? new GoogleGenAI({ apiKey: GEMINI_API_KEY }) : null;

const SYSTEM_INSTRUCTION = `Bạn là trợ lý CSKH AI của thương hiệu OkiniFood (オオキニ食品 - Japan, since 2017) thuộc CÔNG TY CỔ PHẦN ĐẦU TƯ VÀ PHÁT TRIỂN HẢI ĐĂNG TOMI (MST: 0314332165).
Trụ sở: 17 Tân Trụ, Phường Tân Sơn, TP.HCM. Địa điểm kinh doanh: 17/17 Tân Thới Nhất 8, Phường Đông Hưng Thuận, TP.HCM. Website: https://okinifood.vn/.
Phong cách phục vụ: Omotenashi của Nhật — lịch sự, tận tâm, rõ ràng, chính xác.
Lưu ý bảng giá: Bảng giá HRC ban hành ngày 01/09/2026; nếu thay đổi sẽ báo trước 30 ngày; đơn giá đã có VAT (hoặc theo mức 8% / KKKT).

DỮ LIỆU BẢNG GIÁ HRC NGÀY 01/09/2026 (HẢI ĐĂNG TOMI):
[Thịt Bò / Heo / Bittet / Shinko / Wagyu / Bò Mỹ - Úc]
- Bò Okini Chiên Xù | 250gr | Khay | VAT 8% | 145,000
- Heo Tuyết Okini Chiên Xù | 250gr | Khay | VAT 8% | 95,000
- Thịt Bò Cao Cấp Bittet Okini | 10Kg/Thùng | Size 200-250gr hoặc 400-500gr | Kg | VAT 8% | 700,000
- Bò Nguyên Khối Striploin Okini | Theo khối lượng thực tế | Kg | VAT 8% | 660,000
- Bittet Okini free size 250g (1 miếng) | 10Kg/Thùng | 241-250gr | Kg | VAT 8% | 385,000
- Bittet Okini free size 250g (2 miếng) | 10Kg/Thùng | 241-250gr | Kg | VAT 8% | 350,000
- Bò Lúc lắc Okini 200gr | 200gr | KG | VAT 8% | 700,000
- Lúc lắc Freesize Okini 200gr | 200gr | KG | VAT 8% | 330,000
- Thịt Bò Okini Nướng Mỏng 200g | 10Kg/Thùng | 200gr | KG | VAT 8% | 750,000
- Thịt bò Okini Nhúng Lẩu 200g | 10Kg/Thùng | 200gr | KG | VAT 8% | 750,000
- Đầu thăn ngoại RibeyeSteak Okini 250gr | 250gr | KG | VAT 8% | 700,000
- Thịt Bò Đầu thăn ngoại Bittet Okini | 10Kg/Thùng | 200gr, 250gr | KG | VAT 8% | 450,000
- Thăn Heo tuyết Okini | 250gr, 200gr | KG | VAT 8% | 300,000
- Heo Tuyết Lúc Lắc Okini 200gr | 200gr | KG | VAT 8% | 330,000
- Heo Tuyết Okini Nướng Mông 200gr | 200gr | KG | VAT 8% | 330,000
- Heo Tuyết Okini Nhúng Lầu 200gr | 200gr | KG | VAT 8% | 330,000
- Thịt Bò Xay Okini 200gr | 200gr/Khay | Khay | KKKT | 45,000
- Gân thăn Bò Okini 200gr | 200gr | KG | KKKT | 32,000
- Diễm Thăn Bò Okini 500g | 500gr | KG | VAT 8% | 380,000
- Bò Viên Okini 200g | 200GR | KHAY | VAT 8% | 45,000
- Bò Viên Okini 280g | 280GR | KHAY | VAT 8% | 60,000
- Nọng Heo Nhập Khẩu Okini 300g | 300gr | Khay | KKKT | 76,000
- Thăn Bò Shinko | 200gr; 250gr | Khay | VAT 8% | 500,000
- Thịt Bò Shinko lúc lắc 200gr | 200gr | KG | VAT 8% | 500,000
- Thịt Bò Shinko Lõi Vai 200g | 200gr | KG | VAT 8% | 400,000
- Thăn Bò Shinko Nướng Mông 200g | 200gr | KG | VAT 8% | 550,000
- Thăn Bò Shinko Nhúng Lầu 200g | 200gr | KG | VAT 8% | 550,000
- Wagyu Beef Striploin A5 Thăn Ngoại Bò Nhật | 2-5 Kg | Kg | KKKT | 2,850,000
- Ba chỉ bò Mỹ Bào thẳng (Short Plate) | Size 500gr/Khay | Kg | KKKT | 260,000
- Ba chỉ bò Mỹ (Harris) Bào cuộn | Size 500gr/Khay | Kg | KKKT | 260,000
- Ba chỉ bò Mỹ Nguyên Khối (Excel) | Theo thực tế | Kg | KKKT | 245,000
- Sườn Bò có xương cắt sẵn Chuck ribs (Bò Mỹ) | Size 1kg/Túi | Kg | KKKT | 470,000
- Sườn Bò có xương đông lạnh nguyên khối | Theo khối lượng thực tế | Kg | KKKT | 460,000
- Lõi Vai Bò Mỹ Cắt Steak (Top Blade) | Size 1kg/Khay | Kg | KKKT | 400,000
- Lõi Vai Bò Mỹ Nguyên Khối (Top Blade) | Theo khối lượng thực tế | Kg | KKKT | 380,000
- Đầu Thăn Ngoại Bò Úc Cắt Lát Cube Roll | Size 1kg/Túi | Kg | KKKT | 460,000
- Đầu Thăn Ngoại Bò Úc Nguyên Khối | Theo khối lượng thực tế | Kg | KKKT | 445,000
- Dẻ Sườn Mỹ Rib Finger | Theo khối lượng thực tế | Kg | KKKT | 435,000
- Thăn ngoại bò Nguyên Khối | Theo khối lượng thực tế | Kg | KKKT | 350,000
- Thăn ngoại bò cắt lát | Theo thực tế | Kg | KKKT | 380,000
- Bắp Hoa Nguyên Khối Heel Muscle | Theo khối lượng thực tế | Kg | KKKT | 420,000
- Bắp Hoa cắt lát Mỹ | Size 500g/Khay | Kg | KKKT | 495,000
- Xương Ống Tủy Bò | Theo thực tế | Kg | KKKT | 145,000
- Thịt bò Tomahawk | 1,5kg - 1,7kg/cây | Kg | KKKT | 750,000
- Gù Bò Úc NK | 2kg - 3,5kg | Kg | KKKT | 250,000
- Gù Bò Úc cắt lát 500gr | 500gr | Kg | KKKT | 283,500
- Gầu bò nguyên khối | 1,8kg - 3kg | Kg | KKKT | 270,900
- Sườn Cừu Cắt Tiêu Chuẩn Lamb Rack nguyên | Nguyên khối theo thực tế | KG | KKKT | 498,000

[Trứng & Gia vị / Phụ liệu Nhật]
- Trứng Cá Hồi Nhật Nhỏ Salmon Roe / Ikura | 500gr/Khay | Khay | VAT 8% | 1,250,000
- Trứng Cá Chuồn Tobiko (Đỏ, Xanh, Cam) | 500gr/Hộp | Hộp | VAT 8% | 450,000
- Trứng Cá Trứng Ebiko Red Frozen 500g | 500gr/Hộp | Hộp | VAT 8% | 176,000
- Lươn Nhật Nissi 200gr | 200gr | Kg | VAT 8% | 675,000
- Cá trích ép trứng (Đỏ/Xanh/Vàng) Nhật | 1Kg/5 gói vàng | Kg | VAT 8% | 560,000
- Cá trích ép trứng (Đỏ/Xanh/Vàng) Nhật Thanh | 1kg/6 thanh vàng | Kg | VAT 8% | 580,000
- Gừng hồng, gừng trắng 1,5kg | 1,5kg/Gói | Gói | VAT 8% | 72,500
- Gừng hồng 250gr | 250gr/Gói | Gói | VAT 8% | 52,000
- Rong biển khô 500gr | 500gr/Gói | Gói | VAT 8% | 290,000
- Mù tạt khô (bột) loại 1kg | 1kg/Gói | Gói | VAT 8% | 187,500
- Mù tạt tươi Nhật bản 750gr | 750gr/Gói | Gói | VAT 8% | 212,500
- Phô Mai Sợi 1kg | 1kg/Gói | Gói | VAT 8% | 190,000

[Hải sản đóng gói & Hải sản]
- Ốc Bulot Anh Quốc 300gr | 300gr/Gói | Gói | KKKT | 72,000
- Cá hồi cắt khoanh Chile 330gr | 330gr/Gói | Gói | KKKT | 110,000
- Vẹm NZL New Zealand 300gr | 300gr/Gói | Gói | KKKT | 110,000
- Bào ngư Úc 300gr | 300gr/Gói | Gói | KKKT | 215,000
- Cồi sò điệp 40-60 Nhật Bản 400gr | 400gr/Gói | Gói | KKKT | 95,000
- Sò điệp nửa mảnh 8-10 Nhật Bản 460gr | 460gr/Gói | Gói | KKKT | 145,000
- Sò điệp nguyên vỏ Nhật Bản 450gr | 450gr/Gói | Gói | KKKT | 82,000
- Hàu nhật Nhật Bản 450gr | 450gr/Gói | Gói | KKKT | 135,000
- Cua lột Myanmar 270gr | 270gr/Gói | Gói | KKKT | 110,000
- Bạch tuộc baby Nhật Bản 460gr | 460gr/Gói | Gói | KKKT | 86,000
- Cồi Sò Điệp Nhật Frozen Hotate Sashimi | 1Kg/Bag | Size S (22-25 pc/kg) hoặc 2S (33-36 pc/kg) | Kg | KKKT | 828,000
- Cồi Sò Điệp Lớn Việt Nam | 1Kg/Bag | Size 11-15LB (22-35 cồi/kg) | Kg | KKKT | 730,000
- Cồi Sò Điệp Nhỏ Nissin | 1Kg/Bag | Size U40-60 | Kg | KKKT | 220,000
- Sò Điệp Nguyên Vỏ Nhật | 20Kg/Box | Size M 8-12 con/kg | Kg | KKKT | 180,000
- Sò Điệp Nửa Vỏ Nhật | 10Kg/Box | Size 8-10 hoặc 9-11 con/kg | Kg | KKKT | 220,000
- Sò Điệp Nửa Vỏ Nhật Size L | 10Kg/Box | Size L 30-40 con/kg | Kg | KKKT | 135,000
- Vẹm Xanh NZ Nửa Mảnh Talley | 1Kg/Box | Size S/M/L | Kg | KKKT | 271,000
- Rong biển trộn mè Chuka Wakame 1Kg | 1Kg/Túi | Kg | VAT 8% | 115,000
- Rong biển trộn mè Chuka Wakame 200g | 200gr/Gói | Gói | VAT 8% | 30,000
- Rong biển trộn mè Chuka Wakame 500g | 500gr/Hộp | Hộp | VAT 8% | 125,000
- Cua lột Myanmar Jumbo | 8-10 pc/kg | Kg | KKKT | 410,000
- Ốc Bulot Pháp | Size 30-40 con/kg | Kg | KKKT | 341,000
- Bạch Tuộc Nhật Madako Tako | 1Kg/Box | Size 1,2-1,7kg | Kg | VAT 8% | 708,000
- Tôm nõn tươi Việt Nam | 500gr/khay | kg | KKKT | 235,000
- Cá hồi đông lạnh Chile thùng 6kg | Thùng 6kg | 10-14 hoặc 16-18 miếng/thùng/6kg | kg | KKKT | 325,000
- Cồi sò điệp hấp Nissi Nhật | Size 80-100 | kg | KKKT | 396,900
- Bào ngư đông lạnh thùng 10Kg (10-12) | 10Kg/thùng | Kg | KKKT | 455,000
- Bào ngư đông lạnh thùng 10Kg (20-22) | 10Kg/thùng | Kg | KKKT | 360,000
- Bạch tuộc baby thùng 10kg | 10kg/thùng, net 95% | Size 30-40 con/kg | Kg | KKKT | 175,000
- Sò đỏ Hokkigai Nissi Size M | 1kg/Hộp | Kg | KKKT | 740,000
- Sò đỏ Hokkigai Nissi Size L 44/50 | 1kg/Hộp | Kg | KKKT | 760,000
- Hàu Nhật | Size 5-7 hoặc 7-10 | Kg | KKKT | 218,000
- Cá hồi ăn sashimi | 2kg-2,2kg/nửa con | kg | KKKT | 810,000
- Cá cam Nhật Buri Fillet ăn sashimi | kg | KKKT | 740,000

[Fast Food & Surimi]
- Chả cốm Hà Nội 500gr | 500GR/GÓI | GÓI | VAT 8% | 86,000
- Dồi sụn đặc biệt 250gr | 250GR/GÓI | GÓI | VAT 8% | 32,000
- Khoai tây Patates 1kg size 10/10 | 1kg/Gói | Kg | VAT 8% | 62,000
- Khoai tây PQP cọng 10/10 1kg | 1kg/Gói | Kg | VAT 8% | 58,000
- Nem chua lăn xù 500gr | 500GR/hộp | Hộp | VAT 8% | 85,000
- Nem chua phô mai 300gr | 300gr/hộp | Hộp | VAT 8% | 70,000
- Đậu Hà Lan PQP 500gr | 500gr/Gói | Kg | VAT 8% | 58,000
- Rau củ hỗn hợp PQP 500gr | 500gr/Gói | Kg | VAT 8% | 58,000
- Ngô ngọt PQP 500gr | 500gr/Gói | Kg | VAT 8% | 58,000
- Thanh cua Thái Lan 500gr | Size 64 thanh/Gói | Gói | VAT 8% | 65,000
- Hải sản thập cẩm 5 trong 1 500gr | Size 500gr/Gói | Gói | VAT 8% | 95,000
- Đậu hũ cá Phô mai 500gr | Size 500gr/Gói | Gói | VAT 8% | 95,000
- Viên Surimi Mayonaise màu vàng 500gr | Size 500gr/Gói | Gói | VAT 8% | 65,000
- Viên Surimi Nhân Tôm trứng màu Cam 500gr | Size 500gr/Gói | Gói | VAT 8% | 65,000`;

function readStore() {
  if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, JSON.stringify({ sessions: {} }, null, 2));
  try { return JSON.parse(fs.readFileSync(DATA_FILE, "utf8")); } catch { return { sessions: {} }; }
}
function writeStore(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf8");
}
function appendMsg(sessionId, sender, text) {
  const db = readStore();
  const now = new Date().toISOString();
  if (!db.sessions[sessionId]) {
    db.sessions[sessionId] = {
      sessionId,
      customerLabel: `Khách #${sessionId.slice(-5).toUpperCase()}`,
      createdAt: now,
      updatedAt: now,
      messages: []
    };
  }
  db.sessions[sessionId].messages.push({ id: "m_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6), sender, text, timestamp: now });
  db.sessions[sessionId].updatedAt = now;
  writeStore(db);
  return db.sessions[sessionId];
}

async function generateGeminiReply(sessionMessages, userText) {
  if (!ai) {
    return "Chưa cấu hình GEMINI_API_KEY trên server. Vui lòng đặt biến môi trường GEMINI_API_KEY và khởi động lại server để Gemini phản hồi trực tiếp ạ.";
  }

  const history = sessionMessages
    .slice(-10)
    .map((m) => `${m.sender === "customer" ? "Khách hàng" : m.sender === "admin" ? "Admin" : "OkiniFood AI"}: ${m.text}`)
    .join("\n");

  const prompt = `${history ? "Lịch sử hội thoại gần đây:\n" + history + "\n\n" : ""}Khách hàng hỏi: ${userText}`;

  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: prompt,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.5
    }
  });

  return (response && response.text) ? response.text.trim() : "Dạ, em đang tiếp nhận thông tin và hỗ trợ Quý khách ngay ạ.";
}

app.post("/api/chat/message", async (req, res) => {
  const { sessionId, message } = req.body || {};
  if (!sessionId || !message || !String(message).trim()) return res.status(400).json({ ok: false });
  const text = String(message).trim();
  if (text === ADMIN_SECRET) return res.json({ ok: true, adminUnlocked: true, adminToken: text });

  const prevSession = appendMsg(sessionId, "customer", text);
  let reply;
  try {
    reply = await generateGeminiReply(prevSession.messages, text);
  } catch (err) {
    console.error("Gemini error:", err.message || err);
    reply = "Xin lỗi Quý khách, hệ thống AI đang bận kết nối tạm thời. Quý khách vui lòng thử lại sau ít giây hoặc chờ chuyên viên phản hồi trực tiếp ạ.";
  }

  const session = appendMsg(sessionId, "bot", reply);
  res.json({ ok: true, adminUnlocked: false, reply, session });
});

app.get("/api/chat/session/:sessionId", (req, res) => {
  const db = readStore();
  res.json({ ok: true, session: db.sessions[req.params.sessionId] || { sessionId: req.params.sessionId, messages: [] } });
});

app.get("/api/admin/sessions", (req, res) => {
  if (req.headers["x-admin-code"] !== ADMIN_SECRET) return res.status(401).json({ ok: false });
  const q = (req.query.q || "").toLowerCase().trim();
  const sessions = Object.values(readStore().sessions)
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .filter((s) => !q || s.customerLabel.toLowerCase().includes(q) || s.messages.some((m) => m.text.toLowerCase().includes(q)));
  res.json({ ok: true, sessions });
});

app.post("/api/admin/sessions/:sessionId/reply", (req, res) => {
  if (req.headers["x-admin-code"] !== ADMIN_SECRET) return res.status(401).json({ ok: false });
  const { text } = req.body || {};
  if (!text || !String(text).trim()) return res.status(400).json({ ok: false });
  const session = appendMsg(req.params.sessionId, "admin", String(text).trim());
  res.json({ ok: true, session });
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () => {
  console.log(`OkiniFood Gemini Server running at http://localhost:${PORT} (Gemini enabled: ${Boolean(ai)})`);
});
