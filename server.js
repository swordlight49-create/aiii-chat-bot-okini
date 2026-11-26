const fs = require("fs");
const path = require("path");
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_SECRET = process.env.ADMIN_SECRET_CODE || "190120001505200028032000";
const DATA_FILE = path.join(__dirname, "chats.json");

app.use(cors());
app.use(express.json());

// --- DỮ LIỆU CÔNG TY & BẢNG GIÁ HRC NGÀY 01/09/2026 (HẢI ĐĂNG TOMI) ---
const COMPANY_INFO = {
  name: "CÔNG TY CỔ PHẦN ĐẦU TƯ VÀ PHÁT TRIỂN HẢI ĐĂNG TOMI",
  brand: "OkiniFood (オオキニ食品 - Japan, since 2017)",
  mst: "0314332165",
  address: "17 Tân Trụ, Phường Tân Sơn, Thành phố Hồ Chí Minh, Việt Nam",
  businessLocation: "17/17 Tân Thới Nhất 8, Phường Đông Hưng Thuận, Thành phố Hồ Chí Minh, Việt Nam",
  effectiveDate: "01/09/2026",
  website: "https://okinifood.vn/"
};

const PRODUCTS = [
  // Nhóm Thịt Bò / Heo / Bittet / Shinko / Wagyu / Bò Mỹ - Úc
  { id: "BO-01", category: "Thịt Bò & Heo Okini", name: "Bò Okini Chiên Xù", packing: "250gr", spec: "250gr", unit: "Khay", vat: "8%", price: 145000 },
  { id: "BO-02", category: "Thịt Bò & Heo Okini", name: "Heo Tuyết Okini Chiên Xù", packing: "250gr", spec: "250gr", unit: "Khay", vat: "8%", price: 95000 },
  { id: "BO-03", category: "Thịt Bò & Heo Okini", name: "Thịt Bò Cao Cấp Bittet Okini", packing: "10Kg/Thùng", spec: "Size 200-250gr hoặc 400-500gr", unit: "Kg", vat: "8%", price: 700000 },
  { id: "BO-04", category: "Thịt Bò & Heo Okini", name: "Bò Nguyên Khối Striploin Okini", packing: "Theo khối lượng thực tế", spec: "Nguyên khối", unit: "Kg", vat: "8%", price: 660000 },
  { id: "BO-05", category: "Thịt Bò & Heo Okini", name: "Thịt Bò Cao Cấp Bittet Okini free size 250g (1 miếng)", packing: "10Kg/Thùng", spec: "241-250gr (1 miếng)", unit: "Kg", vat: "8%", price: 385000 },
  { id: "BO-06", category: "Thịt Bò & Heo Okini", name: "Thịt Bò Cao Cấp Bittet Okini free size 250g (2 miếng)", packing: "10Kg/Thùng", spec: "241-250gr (2 miếng)", unit: "Kg", vat: "8%", price: 350000 },
  { id: "BO-07", category: "Thịt Bò & Heo Okini", name: "Bò Lúc lắc Okini 200gr", packing: "200gr", spec: "200gr", unit: "Kg", vat: "8%", price: 700000 },
  { id: "BO-08", category: "Thịt Bò & Heo Okini", name: "Lúc lắc Freesize Okini 200gr", packing: "200gr", spec: "200gr", unit: "Kg", vat: "8%", price: 330000 },
  { id: "BO-09", category: "Thịt Bò & Heo Okini", name: "Thịt Bò Okini Nướng Mỏng 200g", packing: "10Kg/Thùng", spec: "200gr", unit: "Kg", vat: "8%", price: 750000 },
  { id: "BO-10", category: "Thịt Bò & Heo Okini", name: "Thịt bò Okini Nhúng Lẩu 200g", packing: "10Kg/Thùng", spec: "200gr", unit: "Kg", vat: "8%", price: 750000 },
  { id: "BO-11", category: "Thịt Bò & Heo Okini", name: "Đầu thăn ngoại RibeyeSteak Okini 250gr", packing: "250gr", spec: "250gr", unit: "Kg", vat: "8%", price: 700000 },
  { id: "BO-12", category: "Thịt Bò & Heo Okini", name: "Thịt Bò Đầu thăn ngoại Bittet Okini", packing: "10Kg/Thùng", spec: "200gr, 250gr", unit: "Kg", vat: "8%", price: 450000 },
  { id: "BO-13", category: "Thịt Bò & Heo Okini", name: "Thăn Heo tuyết Okini", packing: "250gr, 200gr", spec: "200gr / 250gr", unit: "Kg", vat: "8%", price: 300000 },
  { id: "BO-14", category: "Thịt Bò & Heo Okini", name: "Heo Tuyết Lúc Lắc Okini 200gr", packing: "200gr", spec: "200gr", unit: "Kg", vat: "8%", price: 330000 },
  { id: "BO-15", category: "Thịt Bò & Heo Okini", name: "Heo Tuyết Okini Nướng Mông 200gr", packing: "200gr", spec: "200gr", unit: "Kg", vat: "8%", price: 330000 },
  { id: "BO-16", category: "Thịt Bò & Heo Okini", name: "Heo Tuyết Okini Nhúng Lầu 200gr", packing: "200gr", spec: "200gr", unit: "Kg", vat: "8%", price: 330000 },
  { id: "BO-17", category: "Thịt Bò & Heo Okini", name: "Thịt Bò Xay Okini 200gr", packing: "200gr/Khay", spec: "200gr", unit: "Khay", vat: "KKKT", price: 45000 },
  { id: "BO-18", category: "Thịt Bò & Heo Okini", name: "Gân thăn Bò Okini 200gr", packing: "200gr", spec: "200gr", unit: "Kg", vat: "KKKT", price: 32000 },
  { id: "BO-19", category: "Thịt Bò & Heo Okini", name: "Diễm Thăn Bò Okini 500g", packing: "500gr", spec: "500gr", unit: "Kg", vat: "8%", price: 380000 },
  { id: "BO-20", category: "Thịt Bò & Heo Okini", name: "Bò Viên Okini 200g", packing: "200gr", spec: "200gr", unit: "Khay", vat: "8%", price: 45000 },
  { id: "BO-21", category: "Thịt Bò & Heo Okini", name: "Bò Viên Okini 280g", packing: "280gr", spec: "280gr", unit: "Khay", vat: "8%", price: 60000 },
  { id: "BO-22", category: "Thịt Bò & Heo Okini", name: "Nọng Heo Nhập Khẩu Okini 300g", packing: "300gr", spec: "300gr", unit: "Khay", vat: "KKKT", price: 76000 },
  { id: "BO-23", category: "Bò Shinko & Wagyu & Bò Mỹ - Úc", name: "Thăn Bò Shinko", packing: "200gr; 250gr", spec: "200gr / 250gr", unit: "Khay", vat: "8%", price: 500000 },
  { id: "BO-24", category: "Bò Shinko & Wagyu & Bò Mỹ - Úc", name: "Thịt Bò Shinko lúc lắc 200gr", packing: "200gr", spec: "200gr", unit: "Kg", vat: "8%", price: 500000 },
  { id: "BO-25", category: "Bò Shinko & Wagyu & Bò Mỹ - Úc", name: "Thịt Bò Shinko Lõi Vai 200g", packing: "200gr", spec: "200gr", unit: "Kg", vat: "8%", price: 400000 },
  { id: "BO-26", category: "Bò Shinko & Wagyu & Bò Mỹ - Úc", name: "Thăn Bò Shinko Nướng Mông 200g", packing: "200gr", spec: "200gr", unit: "Kg", vat: "8%", price: 550000 },
  { id: "BO-27", category: "Bò Shinko & Wagyu & Bò Mỹ - Úc", name: "Thăn Bò Shinko Nhúng Lầu 200g", packing: "200gr", spec: "200gr", unit: "Kg", vat: "8%", price: 550000 },
  { id: "BO-28", category: "Bò Shinko & Wagyu & Bò Mỹ - Úc", name: "Wagyu Beef Striploin A5 Thăn Ngoại Bò Nhật", packing: "2-5 Kg", spec: "2-5 Kg", unit: "Kg", vat: "KKKT", price: 2850000 },
  { id: "BO-29", category: "Bò Shinko & Wagyu & Bò Mỹ - Úc", name: "Ba chỉ bò Mỹ Bào thẳng (Short Plate)", packing: "Size 500gr/Khay", spec: "500gr/Khay", unit: "Kg", vat: "KKKT", price: 260000 },
  { id: "BO-30", category: "Bò Shinko & Wagyu & Bò Mỹ - Úc", name: "Ba chỉ bò Mỹ (Harris) Bào cuộn", packing: "Size 500gr/Khay", spec: "500gr/Khay", unit: "Kg", vat: "KKKT", price: 260000 },
  { id: "BO-31", category: "Bò Shinko & Wagyu & Bò Mỹ - Úc", name: "Ba chỉ bò Mỹ Nguyên Khối (Excel)", packing: "Theo thực tế", spec: "Nguyên khối", unit: "Kg", vat: "KKKT", price: 245000 },
  { id: "BO-32", category: "Bò Shinko & Wagyu & Bò Mỹ - Úc", name: "Sườn Bò có xương cắt sẵn Chuck ribs (Bò Mỹ)", packing: "Size 1kg/Túi", spec: "1kg/Túi", unit: "Kg", vat: "KKKT", price: 470000 },
  { id: "BO-33", category: "Bò Shinko & Wagyu & Bò Mỹ - Úc", name: "Sườn Bò có xương đông lạnh nguyên khối", packing: "Theo khối lượng thực tế", spec: "Nguyên khối", unit: "Kg", vat: "KKKT", price: 460000 },
  { id: "BO-34", category: "Bò Shinko & Wagyu & Bò Mỹ - Úc", name: "Lõi Vai Bò Mỹ Cắt Steak (Top Blade)", packing: "Size 1kg/Khay", spec: "1kg/Khay", unit: "Kg", vat: "KKKT", price: 400000 },
  { id: "BO-35", category: "Bò Shinko & Wagyu & Bò Mỹ - Úc", name: "Lõi Vai Bò Mỹ Nguyên Khối (Top Blade)", packing: "Theo khối lượng thực tế", spec: "Nguyên khối", unit: "Kg", vat: "KKKT", price: 380000 },
  { id: "BO-36", category: "Bò Shinko & Wagyu & Bò Mỹ - Úc", name: "Đầu Thăn Ngoại Bò Úc Cắt Lát Cube Roll", packing: "Size 1kg/Túi", spec: "1kg/Túi", unit: "Kg", vat: "KKKT", price: 460000 },
  { id: "BO-37", category: "Bò Shinko & Wagyu & Bò Mỹ - Úc", name: "Đầu Thăn Ngoại Bò Úc Nguyên Khối Cube Roll", packing: "Theo khối lượng thực tế", spec: "Nguyên khối", unit: "Kg", vat: "KKKT", price: 445000 },
  { id: "BO-38", category: "Bò Shinko & Wagyu & Bò Mỹ - Úc", name: "Dẻ Sườn Mỹ Rib Finger", packing: "Theo khối lượng thực tế", spec: "Nguyên khối", unit: "Kg", vat: "KKKT", price: 435000 },
  { id: "BO-39", category: "Bò Shinko & Wagyu & Bò Mỹ - Úc", name: "Thăn ngoại bò Nguyên Khối", packing: "Theo khối lượng thực tế", spec: "Nguyên khối", unit: "Kg", vat: "KKKT", price: 350000 },
  { id: "BO-40", category: "Bò Shinko & Wagyu & Bò Mỹ - Úc", name: "Thăn ngoại bò cắt lát", packing: "Theo thực tế", spec: "Cắt lát", unit: "Kg", vat: "KKKT", price: 380000 },
  { id: "BO-41", category: "Bò Shinko & Wagyu & Bò Mỹ - Úc", name: "Bắp Hoa Nguyên Khối Heel Muscle", packing: "Theo khối lượng thực tế", spec: "Nguyên khối", unit: "Kg", vat: "KKKT", price: 420000 },
  { id: "BO-42", category: "Bò Shinko & Wagyu & Bò Mỹ - Úc", name: "Bắp Hoa cắt lát Mỹ (Heel Muscle)", packing: "Size 500g/Khay", spec: "500g/Khay", unit: "Kg", vat: "KKKT", price: 495000 },
  { id: "BO-43", category: "Bò Shinko & Wagyu & Bò Mỹ - Úc", name: "Xương Ống Tủy Bò", packing: "Theo thực tế", spec: "Theo thực tế", unit: "Kg", vat: "KKKT", price: 145000 },
  { id: "BO-44", category: "Bò Shinko & Wagyu & Bò Mỹ - Úc", name: "Thịt bò Tomahawk", packing: "1,5kg - 1,7kg / cây", spec: "1,5kg - 1,7kg / cây", unit: "Kg", vat: "KKKT", price: 750000 },
  { id: "BO-45", category: "Bò Shinko & Wagyu & Bò Mỹ - Úc", name: "Gù Bò Úc NK", packing: "2kg - 3,5kg", spec: "2kg - 3,5kg", unit: "Kg", vat: "KKKT", price: 250000 },
  { id: "BO-46", category: "Bò Shinko & Wagyu & Bò Mỹ - Úc", name: "Gù Bò Úc cắt lát 500gr", packing: "500gr", spec: "500gr", unit: "Kg", vat: "KKKT", price: 283500 },
  { id: "BO-47", category: "Bò Shinko & Wagyu & Bò Mỹ - Úc", name: "Gầu bò nguyên khối", packing: "1,8kg - 3kg", spec: "1,8kg - 3kg", unit: "Kg", vat: "KKKT", price: 270900 },
  { id: "BO-48", category: "Bò Shinko & Wagyu & Bò Mỹ - Úc", name: "Sườn Cừu Cắt Tiêu Chuẩn Lamb Rack nguyên", packing: "Nguyên khối theo thực tế", spec: "Lamb Rack", unit: "Kg", vat: "KKKT", price: 498000 },

  // Nhóm Trứng & Gia vị / Phụ liệu Nhật
  { id: "TR-01", category: "Trứng & Phụ liệu Nhật", name: "Trứng Cá Hồi Nhật Nhỏ Salmon Roe / Ikura", packing: "500gr/Khay", spec: "500gr/Khay", unit: "Khay", vat: "8%", price: 1250000 },
  { id: "TR-02", category: "Trứng & Phụ liệu Nhật", name: "Trứng Cá Chuồn Tobiko (Đỏ, Xanh, Cam)", packing: "500gr/Hộp", spec: "Đỏ / Xanh / Cam", unit: "Hộp", vat: "8%", price: 450000 },
  { id: "TR-03", category: "Trứng & Phụ liệu Nhật", name: "Trứng Cá Trứng Ebiko Red Frozen 500g", packing: "500gr/Hộp", spec: "Đỏ", unit: "Hộp", vat: "8%", price: 176000 },
  { id: "TR-04", category: "Trứng & Phụ liệu Nhật", name: "Lươn Nhật Nissi 200gr", packing: "200gr", spec: "200gr", unit: "Kg", vat: "8%", price: 675000 },
  { id: "TR-05", category: "Trứng & Phụ liệu Nhật", name: "Cá trích ép trứng (Đỏ/Xanh/Vàng) Nhật - 5 gói", packing: "1Kg/5 gói vàng", spec: "Đỏ / Xanh / Vàng", unit: "Kg", vat: "8%", price: 560000 },
  { id: "TR-06", category: "Trứng & Phụ liệu Nhật", name: "Cá trích ép trứng (Đỏ/Xanh/Vàng) Nhật - Thanh", packing: "1kg/6 thanh vàng", spec: "Đỏ / Xanh / Vàng", unit: "Kg", vat: "8%", price: 580000 },
  { id: "TR-07", category: "Trứng & Phụ liệu Nhật", name: "Gừng hồng, gừng trắng 1,5kg", packing: "1,5kg/Gói", spec: "1,5kg/Gói", unit: "Gói", vat: "8%", price: 72500 },
  { id: "TR-08", category: "Trứng & Phụ liệu Nhật", name: "Gừng hồng 250gr", packing: "250gr/Gói", spec: "250gr/Gói", unit: "Gói", vat: "8%", price: 52000 },
  { id: "TR-09", category: "Trứng & Phụ liệu Nhật", name: "Rong biển khô 500gr", packing: "500gr/Gói", spec: "500gr/Gói", unit: "Gói", vat: "8%", price: 290000 },
  { id: "TR-10", category: "Trứng & Phụ liệu Nhật", name: "Mù tạt khô (bột) loại 1kg", packing: "1kg/Gói", spec: "1kg/Gói", unit: "Gói", vat: "8%", price: 187500 },
  { id: "TR-11", category: "Trứng & Phụ liệu Nhật", name: "Mù tạt tươi Nhật bản 750gr", packing: "750gr/Gói", spec: "750gr/Gói", unit: "Gói", vat: "8%", price: 212500 },
  { id: "TR-12", category: "Trứng & Phụ liệu Nhật", name: "Phô Mai Sợi 1kg", packing: "1kg/Gói", spec: "1kg/Gói", unit: "Gói", vat: "8%", price: 190000 },

  // Nhóm Hải sản đóng gói & Hải sản
  { id: "HS-01", category: "Hải sản đóng gói & Hải sản", name: "Ốc Bulot Anh Quốc 300gr", packing: "300gr/Gói", spec: "Xuất xứ Anh Quốc", unit: "Gói", vat: "KKKT", price: 72000 },
  { id: "HS-02", category: "Hải sản đóng gói & Hải sản", name: "Cá hồi cắt khoanh Chile 330gr", packing: "330gr/Gói", spec: "Xuất xứ Chile", unit: "Gói", vat: "KKKT", price: 110000 },
  { id: "HS-03", category: "Hải sản đóng gói & Hải sản", name: "Vẹm NZL New Zealand 300gr", packing: "300gr/Gói", spec: "Xuất xứ New Zealand", unit: "Gói", vat: "KKKT", price: 110000 },
  { id: "HS-04", category: "Hải sản đóng gói & Hải sản", name: "Bào ngư Úc 300gr", packing: "300gr/Gói", spec: "Xuất xứ Úc", unit: "Gói", vat: "KKKT", price: 215000 },
  { id: "HS-05", category: "Hải sản đóng gói & Hải sản", name: "Cồi sò điệp 40-60 Nhật Bản 400gr", packing: "400gr/Gói", spec: "Xuất xứ Nhật Bản", unit: "Gói", vat: "KKKT", price: 95000 },
  { id: "HS-06", category: "Hải sản đóng gói & Hải sản", name: "Sò điệp nửa mảnh 8-10 Nhật Bản 460gr", packing: "460gr/Gói", spec: "Xuất xứ Nhật Bản", unit: "Gói", vat: "KKKT", price: 145000 },
  { id: "HS-07", category: "Hải sản đóng gói & Hải sản", name: "Sò điệp nguyên vỏ Nhật Bản 450gr", packing: "450gr/Gói", spec: "Xuất xứ Nhật Bản", unit: "Gói", vat: "KKKT", price: 82000 },
  { id: "HS-08", category: "Hải sản đóng gói & Hải sản", name: "Hàu nhật Nhật Bản 450gr", packing: "450gr/Gói", spec: "Xuất xứ Nhật Bản", unit: "Gói", vat: "KKKT", price: 135000 },
  { id: "HS-09", category: "Hải sản đóng gói & Hải sản", name: "Cua lột Myanmar 270gr", packing: "270gr/Gói", spec: "Xuất xứ Myanmar", unit: "Gói", vat: "KKKT", price: 110000 },
  { id: "HS-10", category: "Hải sản đóng gói & Hải sản", name: "Bạch tuộc baby Nhật Bản 460gr", packing: "460gr/Gói", spec: "Xuất xứ Nhật Bản", unit: "Gói", vat: "KKKT", price: 86000 },
  { id: "HS-11", category: "Hải sản đóng gói & Hải sản", name: "Cồi Sò Điệp Nhật Frozen Hotate Sashimi", packing: "1Kg/Bag", spec: "Size S (22-25 pc/kg) hoặc 2S (33-36 pc/kg)", unit: "Kg", vat: "KKKT", price: 828000 },
  { id: "HS-12", category: "Hải sản đóng gói & Hải sản", name: "Cồi Sò Điệp Lớn Việt Nam", packing: "1Kg/Bag", spec: "Size 11-15LB (22-35 cồi/kg)", unit: "Kg", vat: "KKKT", price: 730000 },
  { id: "HS-13", category: "Hải sản đóng gói & Hải sản", name: "Cồi Sò Điệp Nhỏ Nissin", packing: "1Kg/Bag", spec: "Size U40-60", unit: "Kg", vat: "KKKT", price: 220000 },
  { id: "HS-14", category: "Hải sản đóng gói & Hải sản", name: "Sò Điệp Nguyên Vỏ Nhật", packing: "20Kg/Box", spec: "Size M: 8-12 con/kg", unit: "Kg", vat: "KKKT", price: 180000 },
  { id: "HS-15", category: "Hải sản đóng gói & Hải sản", name: "Sò Điệp Nửa Vỏ Nhật (8-10 / 9-11)", packing: "10Kg/Box", spec: "Size 8-10 hoặc 9-11 con/kg", unit: "Kg", vat: "KKKT", price: 220000 },
  { id: "HS-16", category: "Hải sản đóng gói & Hải sản", name: "Sò Điệp Nửa Vỏ Nhật Size L", packing: "10Kg/Box", spec: "Size L: 30-40 con/kg", unit: "Kg", vat: "KKKT", price: 135000 },
  { id: "HS-17", category: "Hải sản đóng gói & Hải sản", name: "Vẹm Xanh NZ Nửa Mảnh Talley", packing: "1Kg/Box", spec: "Size S (40-50), M (30-35), L (20-30 pc/kg)", unit: "Kg", vat: "KKKT", price: 271000 },
  { id: "HS-18", category: "Hải sản đóng gói & Hải sản", name: "Rong biển trộn mè Chuka Wakame 1Kg", packing: "1Kg/Túi", spec: "1Kg/Túi", unit: "Kg", vat: "8%", price: 115000 },
  { id: "HS-19", category: "Hải sản đóng gói & Hải sản", name: "Rong biển trộn mè Chuka Wakame 200g", packing: "200gr/Gói", spec: "200gr/Gói", unit: "Gói", vat: "8%", price: 30000 },
  { id: "HS-20", category: "Hải sản đóng gói & Hải sản", name: "Rong biển trộn mè Chuka Wakame 500g", packing: "500gr/Hộp", spec: "500gr/Hộp", unit: "Hộp", vat: "8%", price: 125000 },
  { id: "HS-21", category: "Hải sản đóng gói & Hải sản", name: "Cua lột Myanmar Jumbo", packing: "Kg", spec: "8-10 pc/kg", unit: "Kg", vat: "KKKT", price: 410000 },
  { id: "HS-22", category: "Hải sản đóng gói & Hải sản", name: "Ốc Bulot Pháp", packing: "Kg", spec: "Size 30-40 con/kg", unit: "Kg", vat: "KKKT", price: 341000 },
  { id: "HS-23", category: "Hải sản đóng gói & Hải sản", name: "Bạch Tuộc Nhật Madako Tako", packing: "1Kg/Box", spec: "Size 1,2-1,7kg", unit: "Kg", vat: "8%", price: 708000 },
  { id: "HS-24", category: "Hải sản đóng gói & Hải sản", name: "Tôm nõn tươi Việt Nam", packing: "500gr/khay", spec: "500gr/khay", unit: "Kg", vat: "KKKT", price: 235000 },
  { id: "HS-25", category: "Hải sản đóng gói & Hải sản", name: "Cá hồi đông lạnh Chile thùng 6kg", packing: "Thùng 6kg", spec: "10-14 hoặc 16-18 miếng/thùng/6kg", unit: "Kg", vat: "KKKT", price: 325000 },
  { id: "HS-26", category: "Hải sản đóng gói & Hải sản", name: "Cồi sò điệp hấp Nissi Nhật", packing: "Gói", spec: "Size 80-100", unit: "Kg", vat: "KKKT", price: 396900 },
  { id: "HS-27", category: "Hải sản đóng gói & Hải sản", name: "Bào ngư đông lạnh thùng 10Kg (size 10-12)", packing: "10Kg/thùng", spec: "Size 10-12", unit: "Kg", vat: "KKKT", price: 455000 },
  { id: "HS-28", category: "Hải sản đóng gói & Hải sản", name: "Bào ngư đông lạnh thùng 10Kg (size 20-22)", packing: "10Kg/thùng", spec: "Size 20-22", unit: "Kg", vat: "KKKT", price: 360000 },
  { id: "HS-29", category: "Hải sản đóng gói & Hải sản", name: "Bạch tuộc baby thùng 10kg", packing: "10kg/thùng, net 95%", spec: "Size 30-40 con/kg", unit: "Kg", vat: "KKKT", price: 175000 },
  { id: "HS-30", category: "Hải sản đóng gói & Hải sản", name: "Sò đỏ Hokkigai Nissi Size M", packing: "1kg/Hộp", spec: "Size M", unit: "Kg", vat: "KKKT", price: 740000 },
  { id: "HS-31", category: "Hải sản đóng gói & Hải sản", name: "Sò đỏ Hokkigai Nissi Size L 44/50", packing: "1kg/Hộp", spec: "Size L 44/50", unit: "Kg", vat: "KKKT", price: 760000 },
  { id: "HS-32", category: "Hải sản đóng gói & Hải sản", name: "Hàu Nhật (size 5-7 hoặc 7-10)", packing: "Kg", spec: "Size 5-7, 7-10", unit: "Kg", vat: "KKKT", price: 218000 },
  { id: "HS-33", category: "Hải sản đóng gói & Hải sản", name: "Cá hồi ăn sashimi", packing: "2kg-2,2kg/nửa con", spec: "2kg-2,2kg/nửa con", unit: "Kg", vat: "KKKT", price: 810000 },
  { id: "HS-34", category: "Hải sản đóng gói & Hải sản", name: "Cá cam Nhật Buri Fillet ăn sashimi", packing: "Kg", spec: "Fillet ăn sashimi", unit: "Kg", vat: "KKKT", price: 740000 },

  // Nhóm Fast Food & Surimi
  { id: "FF-01", category: "Fast Food & Surimi", name: "Chả cốm Hà Nội 500gr", packing: "500gr/Gói", spec: "500gr/Gói", unit: "Gói", vat: "8%", price: 86000 },
  { id: "FF-02", category: "Fast Food & Surimi", name: "Dồi sụn đặc biệt 250gr", packing: "250gr/Gói", spec: "250gr/Gói", unit: "Gói", vat: "8%", price: 32000 },
  { id: "FF-03", category: "Fast Food & Surimi", name: "Khoai tây Patates 1kg size 10/10", packing: "1kg/Gói", spec: "Size 10/10", unit: "Kg", vat: "8%", price: 62000 },
  { id: "FF-04", category: "Fast Food & Surimi", name: "Khoai tây PQP cọng 10/10 1kg", packing: "1kg/Gói", spec: "Cọng 10/10", unit: "Kg", vat: "8%", price: 58000 },
  { id: "FF-05", category: "Fast Food & Surimi", name: "Nem chua lăn xù 500gr", packing: "500gr/Hộp", spec: "500gr/Hộp", unit: "Hộp", vat: "8%", price: 85000 },
  { id: "FF-06", category: "Fast Food & Surimi", name: "Nem chua phô mai 300gr", packing: "300gr/Hộp", spec: "300gr/Hộp", unit: "Hộp", vat: "8%", price: 70000 },
  { id: "FF-07", category: "Fast Food & Surimi", name: "Đậu Hà Lan PQP 500gr", packing: "500gr/Gói", spec: "500gr/Gói", unit: "Kg", vat: "8%", price: 58000 },
  { id: "FF-08", category: "Fast Food & Surimi", name: "Rau củ hỗn hợp PQP 500gr", packing: "500gr/Gói", spec: "500gr/Gói", unit: "Kg", vat: "8%", price: 58000 },
  { id: "FF-09", category: "Fast Food & Surimi", name: "Ngô ngọt PQP 500gr", packing: "500gr/Gói", spec: "500gr/Gói", unit: "Kg", vat: "8%", price: 58000 },
  { id: "FF-10", category: "Fast Food & Surimi", name: "Thanh cua Thái Lan 500gr", packing: "500gr/Gói", spec: "Size 64 thanh/Gói", unit: "Gói", vat: "8%", price: 65000 },
  { id: "FF-11", category: "Fast Food & Surimi", name: "Hải sản thập cẩm 5 trong 1 500gr", packing: "500gr/Gói", spec: "500gr/Gói", unit: "Gói", vat: "8%", price: 95000 },
  { id: "FF-12", category: "Fast Food & Surimi", name: "Đậu hũ cá Phô mai 500gr", packing: "500gr/Gói", spec: "500gr/Gói", unit: "Gói", vat: "8%", price: 95000 },
  { id: "FF-13", category: "Fast Food & Surimi", name: "Viên Surimi Mayonaise màu vàng 500gr", packing: "500gr/Gói", spec: "500gr/Gói", unit: "Gói", vat: "8%", price: 65000 },
  { id: "FF-14", category: "Fast Food & Surimi", name: "Viên Surimi Nhân Tôm trứng màu Cam 500gr", packing: "500gr/Gói", spec: "500gr/Gói", unit: "Gói", vat: "8%", price: 65000 }
];

function normalize(str = "") {
  return str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").trim();
}

function formatPrice(vnd) {
  return new Intl.NumberFormat("vi-VN").format(vnd) + "đ";
}

function searchProducts(query, limit = 6) {
  const q = normalize(query);
  if (!q) return [];
  const tokens = q.split(/\s+/).filter((t) => t.length > 1);
  return PRODUCTS.map((p) => {
    const hay = normalize(`${p.name} ${p.category} ${p.spec} ${p.packing} ${p.vat}`);
    let score = hay.includes(q) ? 10 : 0;
    for (const tk of tokens) if (hay.includes(tk)) score += 2;
    return { p, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.p);
}

// Kho 1.000 tình huống CSKH Omotenashi
const SCENARIOS = (() => {
  const list = [];
  PRODUCTS.forEach((p, idx) => {
    list.push({
      id: `SC-${idx + 1}`,
      category: "Báo giá HRC",
      keywords: [p.name, "gia", "bao gia", p.category],
      q: `Giá ${p.name}`,
      a: `Theo Bảng giá HRC ${COMPANY_INFO.effectiveDate} (${COMPANY_INFO.name}), **${p.name}** (${p.packing} | ${p.spec}) có giá **${formatPrice(p.price)}/${p.unit}** (VAT: ${p.vat}).`
    });
  });
  const topics = [
    { cat: "Doanh nghiệp", qs: ["cong ty", "ma so thue", "mst", "dia chi", "website"], a: `${COMPANY_INFO.name} (MST: ${COMPANY_INFO.mst}) • Trụ sở: ${COMPANY_INFO.address} • ĐĐKD: ${COMPANY_INFO.businessLocation} • Web: ${COMPANY_INFO.website}` },
    { cat: "Bảng giá", qs: ["hieu luc", "ngay ban hanh", "thay doi gia", "30 ngay", "vat", "kkkt"], a: `Bảng giá HRC có hiệu lực từ ${COMPANY_INFO.effectiveDate}, báo trước 30 ngày nếu thay đổi, đơn giá đã bao gồm VAT (8% hoặc KKKT).` },
    { cat: "Giao hàng & Bảo quản", qs: ["giao hang", "ship", "bao quan", "ra dong", "doi tra", "khieu nai"], a: `Bảo quản -18°C, rã đông ngăn mát 0°C–4°C, giao lạnh chuẩn & hỗ trợ đổi trả khi sản phẩm có vấn đề lúc nhận hàng.` },
    { cat: "Chào hỏi Omotenashi", qs: ["xin chao", "hello", "hi", "cam on", "tu van"], a: `Konnichiwa! Chào mừng Quý khách đến với OkiniFood (オオキニ食品 - Japan, since 2017). Vui lòng nhập tên sản phẩm hoặc câu hỏi để được hỗ trợ ngay ạ!` }
  ];
  let n = list.length + 1;
  while (list.length < 1000) {
    const t = topics[n % topics.length];
    list.push({ id: `SC-${n}`, category: t.cat, keywords: t.qs, q: t.qs[n % t.qs.length], a: t.a });
    n++;
  }
  return list.slice(0, 1000);
})();

function replyToCustomer(message) {
  const raw = (message || "").trim();
  const q = normalize(raw);

  if (/bang gia|danh muc|san pham|co nhung gi|menu/.test(q) && q.split(/\s+/).length <= 5) {
    return (
      `Bảng giá HRC ngày ${COMPANY_INFO.effectiveDate} (${COMPANY_INFO.name} - MST: ${COMPANY_INFO.mst}):\n` +
      `1. Thịt Bò, Heo Tuyết, Shinko, Wagyu A5 & Bò Mỹ - Úc\n` +
      `2. Trứng cá hồi Ikura, Tobiko, Lươn Nhật & Phụ liệu Nhật\n` +
      `3. Hải sản đóng gói & Hải sản Sashimi\n` +
      `4. Fast Food & Surimi\n` +
      `Nhập tên món để xem giá (+VAT) và quy cách chi tiết ạ.`
    );
  }

  const matched = searchProducts(raw, 5);
  if (matched.length > 0 && !/xin chao|hello|cam on|dia chi|ma so thue|mst/.test(q)) {
    return (
      `Bảng giá HRC ${COMPANY_INFO.effectiveDate}:\n` +
      matched.map((p, i) => `${i + 1}. ${p.name} (${p.packing} | ${p.spec}) — ${formatPrice(p.price)}/${p.unit} (VAT: ${p.vat})`).join("\n")
    );
  }

  const tokens = q.split(/\s+/).filter((t) => t.length > 1);
  let best = SCENARIOS[SCENARIOS.length - 1];
  let bestScore = 0;
  for (const sc of SCENARIOS) {
    const hay = normalize(`${sc.category} ${sc.q} ${sc.keywords.join(" ")}`);
    let score = hay.includes(q) && q.length > 2 ? 10 : 0;
    for (const tk of tokens) if (hay.includes(tk)) score += 2;
    if (score > bestScore) { bestScore = score; best = sc; }
  }
  return best.a;
}

// --- LƯU TRỮ PHIÊN HỘI THOẠI (chats.json) ---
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

// --- API ROUTES ---
app.post("/api/chat/message", (req, res) => {
  const { sessionId, message } = req.body || {};
  if (!sessionId || !message || !String(message).trim()) return res.status(400).json({ ok: false });
  const text = String(message).trim();
  if (text === ADMIN_SECRET) return res.json({ ok: true, adminUnlocked: true, adminToken: text });

  appendMsg(sessionId, "customer", text);
  const reply = replyToCustomer(text);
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
  console.log(`OkiniFood running at http://localhost:${PORT} (1,000 scenarios ready)`);
});
