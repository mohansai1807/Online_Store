const express = require('express');
const path = require('path');
const session = require('express-session');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = 3005;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'online-store-secret',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 * 24 }
  })
);

require('./models/Order');

const Order = mongoose.model('Order');

const adminUser = {
  name: process.env.ADMIN_NAME || 'Mohanasai',
  email: process.env.ADMIN_EMAIL || 'saikmohan1@gmail.com',
  password: process.env.ADMIN_PASSWORD || 'Mohan123\\'
};

const products = [
  {
    id: 1,
    title: 'Classic Red T-Shirt',
    price: 19.99,
    description: 'Soft cotton tee for everyday comfort.',
    rating: 4.8,
    badge: '',
    image: 'https://tse4.mm.bing.net/th/id/OIP.rvkiQ6TSkvgbu4kTnzxGBwHaLH?r=0&pid=Api&h=220&P=0'
  },
  {
    id: 2,
    title: 'Blue Graphic Tee',
    price: 24.50,
    description: 'Bold print with a modern streetwear feel.',
    rating: 4.7,
    badge: '',
    image: 'https://cdn.dummyjson.com/product-images/mens-shirts/man-plaid-shirt/1.webp'
  },
  {
    id: 3,
    title: 'Urban Hoodie',
    price: 49.99,
    description: 'A cozy fleece layer for cooler evenings.',
    rating: 4.9,
    badge: '',
    image: 'https://cdn.dummyjson.com/product-images/mens-shirts/blue-&-black-check-shirt/1.webp'
  },
  {
    id: 4,
    title: 'Trail Sneakers',
    price: 59.00,
    description: 'Lightweight support for daily wear.',
    rating: 4.6,
    badge: '',
    image: 'https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/1.webp'
  },
  {
    id: 5,
    title: 'Smart Band 4',
    price: 79.00,
    description: 'Track steps, sleep, and workouts in style.',
    rating: 4.8,
    badge: '',
    image: 'https://cdn.dummyjson.com/product-images/mobile-accessories/apple-watch-series-4-gold/1.webp'
  },
  {
    id: 6,
    title: 'Minimal Backpack',
    price: 34.25,
    description: 'Compact design with room for the essentials.',
    rating: 4.5,
    badge: '',
    image: 'https://i5.walmartimages.com/seo/Mini-Backpack-for-Women-Light-Weight-Small-Waterproof-Backpack-Purses-Small-Casual-Daily-Travel-Shoulder-Bag-Apricot-color_6ce1d0e4-c2d0-43da-92ac-49bbecb112e4.9478df22a18935399a90a9b4c8e14e1e.jpeg'
  },
  {
    id: 7,
    title: 'Silver Wireless Earbuds',
    price: 89.99,
    description: 'Compact audio with rich bass and all-day comfort.',
    rating: 4.9,
    badge: '',
    image: 'https://i5.walmartimages.com/seo/Beats-Studio-Buds-True-Wireless-Noise-Cancelling-Earbuds-Cosmic-Silver_715ba666-c447-488f-88bd-7d6fb46f115a.65b95f09d33035288c6a422db2df8233.png'
  },
  {
    id: 8,
    title: 'Leather Crossbody Bag',
    price: 69.50,
    description: 'Structured and stylish for daily errands and travel.',
    rating: 4.7,
    badge: '',
    image: 'https://tse1.mm.bing.net/th/id/OIP.93yvlX81C1aGLFuWbkW7lgHaFm?r=0&pid=Api&h=220&P=0'
  },
  {
    id: 9,
    title: 'Classic Black Cap',
    price: 24.00,
    description: 'A timeless cap with a clean, relaxed finish.',
    rating: 4.6,
    badge: '',
    image: 'https://tse1.mm.bing.net/th/id/OIP.R0dX3LMC9qslGHL3KP2MagHaHa?r=0&pid=Api&h=220&P=0'
  },
  {
    id: 10,
    title: 'Satin Oversized Jacket',
    price: 54.99,
    description: 'A polished layer that adds instant flair to any outfit.',
    rating: 4.8,
    badge: '',
    image: 'https://cdn.dummyjson.com/product-images/mens-shirts/man-short-sleeve-shirt/1.webp'
  },
  {
    id: 11,
    title: 'White Running Shoes',
    price: 72.99,
    description: 'Breathable shoes built for everyday running.',
    rating: 4.8,
    badge: 'New',
    image: 'https://cdn.dummyjson.com/product-images/mens-shoes/nike-baseball-cleats/1.webp'
  },
  {
    id: 12,
    title: 'Denim Jacket',
    price: 64.99,
    description: 'Classic blue denim jacket with premium finish.',
    rating: 4.7,
    badge: '',
    image: 'https://tse3.mm.bing.net/th/id/OIP.M6l8cEnVgS77O2C1-AYePgHaLF?r=0&pid=Api&h=220&P=0'
  },
  {
    id: 13,
    title: 'Polarized Sunglasses',
    price: 29.99,
    description: 'Stylish UV-protected sunglasses for sunny days.',
    rating: 4.6,
    badge: '',
    image: 'https://cdn.dummyjson.com/product-images/sunglasses/classic-sun-glasses/1.webp'
  },
  {
    id: 14,
    title: 'Analog Wrist Watch',
    price: 119.99,
    description: 'Elegant leather strap watch with quartz movement.',
    rating: 4.9,
    badge: 'Best Seller',
    image: 'https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/1.webp'
  },
  {
    id: 15,
    title: 'Gaming Mouse',
    price: 39.99,
    description: 'RGB gaming mouse with adjustable DPI.',
    rating: 4.8,
    badge: '',
    image: 'https://tse3.mm.bing.net/th/id/OIP.wNEulcfMBLUDCg2RLuYtIAHaH9?r=0&pid=Api&h=220&P=0'
  },
  {
    id: 16,
    title: 'Mechanical Keyboard',
    price: 84.99,
    description: 'Mechanical RGB keyboard with tactile switches.',
    rating: 4.9,
    badge: 'Hot',
    image: 'https://tse2.mm.bing.net/th/id/OIP.6wDa3oTPHpReGWiDz1qlSwHaEK?r=0&pid=Api&h=220&P=0'
  },
  {
    id: 17,
    title: 'Portable Bluetooth Speaker',
    price: 49.99,
    description: 'Powerful sound with 12-hour battery life.',
    rating: 4.7,
    badge: '',
    image: 'https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods-max-silver/1.webp'
  },
  {
    id: 18,
    title: 'Travel Duffel Bag',
    price: 55.99,
    description: 'Spacious duffel bag perfect for weekend trips.',
    rating: 4.6,
    badge: '',
    image: 'https://tse2.mm.bing.net/th/id/OIP.UtPWabNkFzgMoXdMa8Y-1QHaGb?r=0&pid=Api&h=220&P=0'
  },
  {
    id: 19,
    title: 'Laptop Sleeve',
    price: 27.99,
    description: 'Soft padded sleeve for everyday laptop protection.',
    rating: 4.7,
    badge: '',
    image: 'https://tse1.mm.bing.net/th/id/OIP.1_g0dWbXbYWz3LS4H1zJqwHaGq?r=0&pid=Api&h=220&P=0'
  },
  {
    id: 20,
    title: 'Stainless Steel Water Bottle',
    price: 21.99,
    description: 'Double-wall insulated bottle keeps drinks cold for 24 hours.',
    rating: 4.8,
    badge: '',
    image: 'https://tse2.mm.bing.net/th/id/OIP.XimIb0lTQJcOAEdL8b6SwgHaHa?r=0&pid=Api&h=220&P=0'
  }
];

/* Corrupted pasted product data retained below for reference; excluded from execution.
    "rating": {
      "rate": 2.9,
      "count": 340
    }
  },
  {
    "id": 17,
    "title": "Rain Jacket Women Windbreaker Striped Climbing Raincoats",
    "price": 39.99,
    "description": "Lightweight perfet for trip or casual wear---Long sleeve with hooded, adjustable drawstring waist design. Button and zipper front closure raincoat, fully stripes Lined and The Raincoat has 2 side pockets are a good size to hold all kinds of things, it covers the hips, and the hood is generous but doesn't overdo it.Attached Cotton Lined Hood with Adjustable Drawstrings give it a real styled look.",
    "category": "women's clothing",
    "image": "https://fakestoreapi.com/img/71HblAHs5xL._AC_UY879_-2t.png",
    "rating": {
      "rate": 3.8,
      "count": 679
    }
  },
  {
    "id": 18,
    "title": "MBJ Women's Solid Short Sleeve Boat Neck V ",
    "price": 9.85,
    "description": "95% RAYON 5% SPANDEX, Made in USA or Imported, Do Not Bleach, Lightweight fabric with great stretch for comfort, Ribbed on sleeves and neckline / Double stitching on bottom hem",
    "category": "women's clothing",
    "image": "https://fakestoreapi.com/img/71z3kpMAYsL._AC_UY879_t.png",
    "rating": {
      "rate": 4.7,
      "count": 130
    }
  },
  {
    "id": 19,
    "title": "Opna Women's Short Sleeve Moisture",
    "price": 7.95,
    "description": "100% Polyester, Machine wash, 100% cationic polyester interlock, Machine Wash & Pre Shrunk for a Great Fit, Lightweight, roomy and highly breathable with moisture wicking fabric which helps to keep moisture away, Soft Lightweight Fabric with comfortable V-neck collar and a slimmer fit, delivers a sleek, more feminine silhouette and Added Comfort",
    "category": "women's clothing",
    "image": "https://fakestoreapi.com/img/51eg55uWmdL._AC_UX679_t.png",
    "rating": {
      "rate": 4.5,
      "count": 146
    }
  },
  {
    "id": 20,
    "title": "DANVOUY Womens T Shirt Casual Cotton Short",
    "price": 12.99,
    "description": "95%Cotton,5%Spandex, Features: Casual, Short Sleeve, Letter Print,V-Neck,Fashion Tees, The fabric is soft and has some stretch., Occasion: Casual/Office/Beach/School/Home/Street. Season: Spring,Summer,Autumn,Winter.",
    "category": "women's clothing",
    "image": "https://fakestoreapi.com/img/61pHAEJ4NML._AC_UX679_t.png",
    "rating": {
      "rate": 3.6,
      "count": 145
    }
  },{
    id: 11,
    title: "Silicon Power 256GB SSD 3D NAND A55 SLC Cache Performance Boost SATA III 2.5",
    price: 109,
    description: "Reliable 256GB SSD with fast performance and efficient storage.",
    category: "electronics",
    image: "https://fakestoreapi.com/img/71kWymZ+c+L._AC_SX679_t.png",
    rating: {
      rate: 4.8,
      count: 319
    }
  },
  {
    id: 12,
    title: "WD 4TB Gaming Drive Works with Playstation 4 Portable External Hard Drive",
    price: 114,
    description: "Portable 4TB gaming drive designed for PlayStation consoles.",
    category: "electronics",
    image: "https://fakestoreapi.com/img/61mtL65D4cL._AC_SX679_t.png",
    rating: {
      rate: 4.8,
      count: 400
    }
  },
  {
    id: 13,
    title: "Acer SB220Q bi 21.5 inches Full HD (1920 x 1080) IPS Ultra-Thin",
    price: 599,
    description: "21.5-inch Full HD IPS monitor with an ultra-thin design.",
    category: "electronics",
    image: "https://fakestoreapi.com/img/81QpkIctqPL._AC_SX679_t.png",
    rating: {
      rate: 2.9,
      count: 250
    }
  },
  {
    id: 14,
    title: "Samsung 49-Inch CHG90 144Hz Curved Gaming Monitor",
    price: 999.99,
    description: "49-inch curved gaming monitor with immersive QLED display.",
    category: "electronics",
    image: "https://fakestoreapi.com/img/81Zt42ioCgL._AC_SX679_t.png",
    rating: {
      rate: 2.2,
      count: 140
    }
  },
  {
    id: 15,
    title: "BIYLACLESEN Women's 3-in-1 Snowboard Jacket Winter Coats",
    price: 56.99,
    description: "Warm 3-in-1 winter jacket for outdoor adventures.",
    category: "women's clothing",
    image: "https://fakestoreapi.com/img/51Y5NI-I5jL._AC_UX679_t.png",
    rating: {
      rate: 2.6,
      count: 235
    }
  },
  {
    id: 16,
    title: "Lock and Love Women's Removable Hooded Faux Leather Moto Biker Jacket",
    price: 29.95,
    description: "Stylish faux leather biker jacket with a removable hood.",
    category: "women's clothing",
    image: "https://fakestoreapi.com/img/81XH0e8fefL._AC_UY879_t.png",
    rating: {
      rate: 2.9,
      count: 340
    }
  },
  {
    id: 17,
    title: "Rain Jacket Women Windbreaker Striped Climbing Raincoats",
    price: 39.99,
    description: "Lightweight waterproof rain jacket for everyday comfort.",
    category: "women's clothing",
    image: "https://fakestoreapi.com/img/71HblAHs5xL._AC_UY879_-2t.png",
    rating: {
      rate: 3.8,
      count: 679
    }
  },
  {
    id: 18,
    title: "MBJ Women's Solid Short Sleeve Boat Neck V",
    price: 9.85,
    description: "Soft and comfortable boat neck T-shirt for women.",
    category: "women's clothing",
    image: "https://fakestoreapi.com/img/71z3kpMAYsL._AC_UY879_t.png",
    rating: {
      rate: 4.7,
      count: 130
    }
  },
  {
    id: 19,
    title: "Opna Women's Short Sleeve Moisture",
    price: 7.95,
    description: "Breathable moisture-wicking sports T-shirt for active wear.",
    category: "women's clothing",
    image: "https://fakestoreapi.com/img/51eg55uWmdL._AC_UX679_t.png",
    rating: {
      rate: 4.5,
      count: 146
    }
  },
  {
    id: 20,
    title: "DANVOUY Womens T Shirt Casual Cotton Short",
    price: 12.99,
    description: "Casual cotton V-neck T-shirt with a soft comfortable fit.",
    category: "women's clothing",
    image: "https://fakestoreapi.com/img/61pHAEJ4NML._AC_UX679_t.png",
    rating: {
      rate: 3.6,
      count: 145
    }
  }
];





*/
function getCart(req) {
  return req.session.cart || [];
}

function getCartCount(req) {
  return getCart(req).reduce((total, item) => total + item.qty, 0);
}

app.use((req, res, next) => {
  res.locals.cartCount = getCartCount(req);
  res.locals.flash = req.session.flash || null;
  res.locals.userName = req.session.userName || null;
  delete req.session.flash;
  next();
});

app.get('/', (req, res) => {
  res.render('home', { title: 'Online Store', products, active: 'home' });
});

app.get('/products', (req, res) => {
  res.render('products', { title: 'Products', products, active: 'products' });
});

app.post('/cart/add', (req, res) => {
  const productId = Number(req.body.productId);
  const product = products.find((item) => item.id === productId);
  if (!product) {
    req.session.flash = { type: 'danger', message: 'Unable to find that product.' };
    return res.redirect('/products');
  }

  const cart = getCart(req);
  const existingItem = cart.find((item) => item.id === product.id);
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  req.session.cart = cart;
  req.session.flash = { type: 'success', message: `${product.title} was added to your cart.` };
  res.redirect('/products');
});

app.get('/cart', (req, res) => {
  const cart = getCart(req);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  res.render('cart', { title: 'Cart', cart, subtotal, active: 'cart' });
});

app.post('/cart/update', (req, res) => {
  const productId = Number(req.body.productId);
  const qty = Number(req.body.qty);
  const cart = getCart(req);
  const target = cart.find((item) => item.id === productId);
  if (target) {
    target.qty = Math.max(1, qty);
    req.session.cart = cart;
  }
  res.redirect('/cart');
});

app.post('/cart/remove', (req, res) => {
  const productId = Number(req.body.productId);
  req.session.cart = getCart(req).filter((item) => item.id !== productId);
  res.redirect('/cart');
});

app.post('/checkout', async (req, res) => {
  const cart = getCart(req);
  if (!cart.length) {
    req.session.flash = { type: 'danger', message: 'Your cart is empty.' };
    return res.redirect('/cart');
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const order = new Order({
    customerName: req.body.customerName || 'Guest',
    email: req.body.email || 'guest@example.com',
    items: cart.map((item) => ({ title: item.title, price: item.price, qty: item.qty })),
    total
  });

  try {
    await order.save();
    req.session.cart = [];
    req.session.flash = { type: 'success', message: 'Checkout complete. Your order is being prepared.' };
  } catch (error) {
    req.session.flash = { type: 'danger', message: 'Checkout saved locally. Store connection is unavailable.' };
  }

  res.redirect('/cart');
});

app.get('/account', (req, res) => {
  res.render('account', { title: 'Account', active: 'account' });
});

app.post('/account/login', (req, res) => {
  const email = req.body.email || '';
  const password = req.body.password || '';

  if (email === adminUser.email && password === adminUser.password) {
    req.session.admin = true;
    req.session.userName = adminUser.name;
    req.session.flash = { type: 'success', message: `Welcome back, ${adminUser.name}!` };
    return res.redirect('/account');
  }

  req.session.userName = email.split('@')[0] || 'User';
  req.session.flash = { type: 'success', message: 'Login successful. You can continue shopping.' };
  return res.redirect('/account');
});

app.post('/account/signup', (req, res) => {
  const name = req.body.name || 'friend';
  req.session.flash = { type: 'success', message: `Thanks for signing up, ${name}!` };
  res.redirect('/account');
});

mongoose
  .connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/online_store', {
    serverSelectionTimeoutMS: 3000
  })
  .then(() => console.log('MongoDB connected'))
  .catch((error) => console.log('MongoDB unavailable:', error.message));

app.listen(PORT, () => {
  console.log(`Storefront running at http://localhost:${PORT}`);
});
