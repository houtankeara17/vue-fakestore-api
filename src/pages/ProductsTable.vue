
<template>
  <div class="p-4">
    <h2 class="text-xl font-bold mb-2">Products</h2>
    <table border="1" class="w-full border-collapse">
      <thead>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Price</th>
          <th>Category</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="product in products" :key="product.id">
          <td>{{ product.id }}</td>
          <td>{{ product.title }}</td>
          <td>${{ product.price }}</td>
          <td>{{ product.category }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { getProducts } from "../api";

export default {
  name: "ProductsTable",
  data() {
    return { products: [] };
  },
  async mounted() {
    const res = await getProducts();
    this.products = res.data;
  },
};
</script>
