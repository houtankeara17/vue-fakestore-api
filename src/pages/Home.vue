<template>
  <div class="space-y-6">
    <ProductsTable />
    <UsersTable />
    <CategoriesTable />
  </div>
</template>

<script>
import ProductsTable from "../components/ProductsTable.vue";
import UsersTable from "../components/UsersTable.vue";
import CategoriesTable from "../components/CategoriesTable.vue";

export default {
  components: { ProductsTable, UsersTable, CategoriesTable },
};
</script>
