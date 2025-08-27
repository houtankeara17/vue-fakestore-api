# 🛒 Vue FakeStore Dashboard

A simple **eCommerce Dashboard** built with **Vue 3 + Vite** that fetches data from the [Fake Store API](https://fakestoreapi.com/).  
It displays **Products, Users, and Categories** in separate tables using Vue components.

---

## 📂 Project Structure

```
vue-fakestore/
├── node_modules/
├── public/
├── src/
│   ├── api.js                # Axios API calls to FakeStore API
│   ├── App.vue               # Root component
│   ├── main.js               # App entry point
│   │
│   ├── components/           # Reusable components
│   │   ├── ProductsTable.vue
│   │   ├── UsersTable.vue
│   │   └── CategoriesTable.vue
│   │
│   ├── pages/                # Pages
│   │   └── Home.vue
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/vue-fakestore.git
cd vue-fakestore
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run development server

```bash
npm run dev
```

---

## 🔗 API Endpoints Used

- **Products:** `https://fakestoreapi.com/products`
- **Users:** `https://fakestoreapi.com/users`
- **Categories:** `https://fakestoreapi.com/products/categories`

---

## 🧩 Components

### `ProductsTable.vue`

Displays products in a table with **ID, Title, Price, Category**.

```vue
<tr v-for="product in products" :key="product.id">
  <td>{{ product.id }}</td>
  <td>{{ product.title }}</td>
  <td>${{ product.price }}</td>
  <td>{{ product.category }}</td>
</tr>
```

---

### `UsersTable.vue`

Displays users with **ID, Username, Email, City**.

```vue
<tr v-for="user in users" :key="user.id">
  <td>{{ user.id }}</td>
  <td>{{ user.username }}</td>
  <td>{{ user.email }}</td>
  <td>{{ user.address.city }}</td>
</tr>
```

---

### `CategoriesTable.vue`

Displays a list of categories.

```vue
<tr v-for="(category, index) in categories" :key="index">
  <td>{{ index + 1 }}</td>
  <td>{{ category }}</td>
</tr>
```

---

## 📸 Screenshot (Example)

![preview](https://i.imgur.com/L5pG7mY.png)  
_(Example UI – your table design may look different)_

---

## 📜 License

This project is open-source and free to use.
