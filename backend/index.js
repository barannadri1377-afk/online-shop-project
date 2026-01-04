const express = require("express");
const cors = require("cors");
const path = require("path");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/images", express.static(path.join(__dirname, "public/images")));

/* ---------------- PRODUCTS ---------------- */
let products = [
  { id: 1, name: "جوراب آدیداس", price: 200000, stock: 10, category: "اکسسوری", brand: "Adidas", colors: ["قرمز","آبی","مشکی"], sizes: ["S","M","L"], image: "/images/jorab.jpg" },
  { id: 2, name: "شلوار جین ترک", price: 450000, stock: 7, category: "شلوار", brand: "Turk", colors: ["آبی","مشکی"], sizes: ["M","L"], image: "/images/jin.jpg" },
  { id: 3, name: "کفش آدیداس", price: 2500000, stock: 4, category: "کفش", brand: "Adidas", colors: ["مشکی"], sizes: ["42","43"], image: "/images/adidas.jpg" },
  { id: 4, name: "شلوار رویال", price: 1850000, stock: 6, category: "شلوار", brand: "Royal", colors: ["آبی","خاکستری"], sizes: ["M","L"], image: "/images/jinroyal.jpg" },
  { id: 5, name: "پافر", price: 750000, stock: 8, category: "زمستانه", brand: "Chen", colors: ["مشکی","طوسی"], sizes: ["S","M","L"], image: "/images/pafer.jpg" },
  { id: 6, name: "پافر طرح‌دار", price: 650000, stock: 5, category: "زمستانه", brand: "Chen", colors: ["قرمز","مشکی"], sizes: ["M","L"], image: "/images/pafertarhdar.jpg" },
  { id: 7, name: "هدبند", price: 250000, stock: 9, category: "اکسسوری", brand: "Nice", colors: ["قرمز","آبی"], sizes: ["Free"], image: "/images/kolah.jpg" },
  { id: 8, name: "شلوار پشمی", price: 1850000, stock: 3, category: "زمستانه", brand: "Chen", colors: ["خاکستری"], sizes: ["M","L"], image: "/images/paiinkesh.jpg" },
  { id: 9, name: "هودی", price: 1950000, stock: 6, category: "زمستانه", brand: "Chen", colors: ["مشکی","آبی"], sizes: ["M","L"], image: "/images/parvaneh.jpg" },
  { id: 10, name: "دورس", price: 1450000, stock: 7, category: "زمستانه", brand: "Chen", colors: ["خاکستری"], sizes: ["M","L"], image: "/images/dors.jpg" }
];

/* ---------------- CART ---------------- */
let cart = [];
app.get("/cart", (req, res) => res.json(cart));

app.post("/cart", (req, res) => {
  const item = req.body;
  const product = products.find(p => p.id === item.id);
  if(!product || product.stock === 0) return res.status(400).json({message:"تمام شد"});
  const exist = cart.find(i => i.id === item.id && i.color === item.color && i.size === item.size);
  if (exist) exist.quantity++;
  else cart.push({ ...item, quantity: 1 });
  res.json(cart);
});

app.delete("/cart/:index", (req, res) => {
  cart.splice(req.params.index, 1);
  res.json(cart);
});

/* نهایی کردن خرید */
app.post("/cart/checkout", (req,res)=>{
  cart.forEach(c=>{
    const product = products.find(p=>p.id===c.id);
    if(product) product.stock -= c.quantity;
  });
  cart = [];
  res.json({success:true, message:"خرید با موفقیت انجام شد"});
});

/* ---------------- ADMIN ---------------- */
const ADMIN_USER = "admin";
const ADMIN_PASS = "1234";

app.post("/admin/login", (req, res) => {
  const { username, password } = req.body;
  if (username === ADMIN_USER && password === ADMIN_PASS) {
    res.json({ success: true, token: "admin-token" });
  } else {
    res.status(401).json({ success: false, message: "نام کاربری یا رمز اشتباه است" });
  }
});

app.put("/admin/products/:id", (req, res) => {
  const { price, stock, colors, sizes } = req.body;
  const product = products.find(p => p.id == req.params.id);
  if (!product) return res.status(404).end();
  if(price !== undefined) product.price = price;
  if(stock !== undefined) product.stock = stock;
  if(colors) product.colors = colors;
  if(sizes) product.sizes = sizes;
  res.json(product);
});

app.get("/products", (req, res) => res.json(products));

app.listen(4000, () => console.log("✅ Backend running on http://localhost:4000"));
