const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const { PrismaClient } = require("./generated/prisma");

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Middleware kiểm tra admin
const checkAdmin = (req, res, next) => {
  const role = req.headers.role;
  if (role !== "admin") return res.status(403).json({ error: "Chỉ admin mới được phép" });
  next();
};

// Cấu hình lưu ảnh
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// Upload ảnh
app.post("/upload", upload.single("image"), (req, res) => {
  res.json({ imageUrl: `http://localhost:4000/uploads/${req.file.filename}` });
});

// --- Sản phẩm ---
// Lấy danh sách sản phẩm
app.get("/products", async (req, res) => {
  try {
    const products = await prisma.product.findMany();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Thêm sản phẩm (admin)
app.post("/products", checkAdmin, async (req, res) => {
  const { name, price, stock, image } = req.body;
  try {
    const product = await prisma.product.create({
      data: { name, price: parseFloat(price), stock: parseInt(stock), image },
    });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Sửa sản phẩm (admin)
app.put("/products/:id", checkAdmin, async (req, res) => {
  const id = parseInt(req.params.id);
  const { name, price, stock, image } = req.body;
  try {
    const product = await prisma.product.update({
      where: { id },
      data: { name, price: parseFloat(price), stock: parseInt(stock), image },
    });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Xóa sản phẩm (admin)
app.delete("/products/:id", checkAdmin, async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    await prisma.product.delete({ where: { id } });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Sửa sản phẩm (admin)
app.put("/products/:id", checkAdmin, async (req, res) => {
  const id = parseInt(req.params.id);
  const { name, price, stock, image } = req.body;
  try {
    const product = await prisma.product.update({
      where: { id },
      data: { name, price: parseFloat(price), stock: parseInt(stock), image },
    });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Xóa sản phẩm (admin)
app.delete("/products/:id", checkAdmin, async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    await prisma.product.delete({ where: { id } });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- Voucher ---
// Kiểm tra voucher
app.get("/validate-voucher/:code", async (req, res) => {
  const code = req.params.code;
  try {
    const voucher = await prisma.voucher.findUnique({ where: { code } });
    if (!voucher) return res.status(404).json({ valid: false });
    res.json({ valid: true, discount: voucher.discount });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Không thể kiểm tra voucher" });
  }
});

// Lấy voucher
app.get("/vouchers", async (req, res) => {
  console.log("API /vouchers được gọi");
  try {
    const vouchers = await prisma.voucher.findMany();
    res.json(vouchers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// Thêm voucher (admin)
app.post("/vouchers", checkAdmin, async (req, res) => {
  const { code, discount, isInternal } = req.body;
  try {
    const voucher = await prisma.voucher.create({
      data: { code, discount, isInternal: isInternal || false }
    });
    res.json(voucher);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Sửa voucher (admin)
app.put("/vouchers/:id", checkAdmin, async (req, res) => {
  const id = parseInt(req.params.id);
  const { code, discount, isInternal } = req.body;
  try {
    const voucher = await prisma.voucher.update({
      where: { id },
      data: { code, discount, isInternal }
    });
    res.json(voucher);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Xóa voucher (admin)
app.delete("/vouchers/:id", checkAdmin, async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    await prisma.voucher.delete({ where: { id } });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/products", async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      include: { category: true, toppings: true }
    });
    const productsWithImage = products.map(p => ({
      ...p,
      image: p.image ? `http://localhost:4000/uploads/${p.image}` : null
    }));
    res.json(productsWithImage);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Không thể lấy sản phẩm" });
  }
});

app.post("/order", async (req, res) => {
  const { items, paymentMethod } = req.body;
  try {
    for (const item of items) {
      await prisma.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity } }
      });
    }
    // Có thể lưu order vào DB nếu cần
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Không thể hoàn tất đơn hàng" });
  }
});

// API: Lấy danh sách topping
app.get("/toppings", async (req, res) => {
  try {
    const toppings = await prisma.topping.findMany();
    res.json(toppings);
  } catch (err) {
    console.error("❌ Lỗi khi lấy topping:", err);
    res.status(500).json({ error: "Không thể lấy topping" });
  }
});

// API thêm sản phẩm
app.post("/products", async (req, res) => {
  const { name, price, stock, image } = req.body;
  try {
    const product = await prisma.product.create({
      data: { name, price: parseFloat(price), stock: parseInt(stock), image },
    });
    res.json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Không thể thêm sản phẩm" });
  }
});

// API bán sản phẩm (trừ stock)
app.post("/sell/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    const product = await prisma.product.update({
      where: { id },
      data: { stock: { decrement: 1 } },
    });
    res.json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Không thể bán sản phẩm" });
  }
});
// --- Checkout / Hoàn thành order ---
app.post("/order", async (req, res) => {
  const { items, paymentMethod } = req.body;
 
  if (!paymentMethod) {
    return res.status(400).json({ error: "Vui lòng chọn phương thức thanh toán" });
  }

  try {
    // Xử lý từng sản phẩm
    for (const item of items) {
      // Trừ stock sản phẩm
      await prisma.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: 1 } }
      });

      // Trừ stock topping nếu có
      for (const topping of item.toppings || []) {
        await prisma.topping.update({
          where: { id: topping.id },
          data: { stock: { decrement: 1 } }
        });
      }
    }

    // Nếu muốn, có thể lưu thông tin đơn hàng vào DB
    const order = await prisma.order.create({
      data: {
        paymentMethod,
        items: { create: items.map(i => ({
          productId: i.productId,
          quantity: 1,
          toppings: { connect: i.toppings?.map(t => ({ id: t.id })) || [] }
        })) }
      },
      include: { items: true }
    });

    res.json({ success: true, message: "Đã hoàn thành đơn hàng và trừ stock", order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Không thể hoàn thành đơn hàng" });
  }
});
app.post("/sell/:id", async (req, res) => {
  const id = parseInt(req.params.id);

  try {
    const product = await prisma.product.findUnique({ where: { id } });

    if (!product) return res.status(404).json({ error: "Sản phẩm không tồn tại" });
    if (product.stock <= 0) return res.status(400).json({ error: "Sản phẩm đã hết hàng" });

    const updatedProduct = await prisma.product.update({
      where: { id },
      data: { stock: { decrement: 1 } },
    });

    res.json(updatedProduct);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Không thể bán sản phẩm" });
  }
});

const PORT = 4000;
app.listen(PORT, () => console.log(` Server chạy tại http://localhost:${PORT}`));