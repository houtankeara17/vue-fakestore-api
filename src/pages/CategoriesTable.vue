
<template>
  <div class="p-4">
    <h2 class="text-xl font-bold mb-2">Categories</h2>
    <table border="1" class="w-full border-collapse">
      <thead>
        <tr>
          <th>#</th>
          <th>Category Name</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(category, index) in categories" :key="index">
          <td>{{ index + 1 }}</td>
          <td>{{ category }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { getCategories } from "../api";

export default {
  name: "CategoriesTable",
  data() {
    return { categories: [] };
  },
  async mounted() {
    const res = await getCategories();
    this.categories = res.data;
  },
};
</script>
