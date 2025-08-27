<template>
  <div class="space-y-6">
    <ProductsTable />
    <UsersTable />
    <CategoriesTable />
  </div>
</template>

<script>
import ProductsTable from "./ProductsTable.vue";
import UsersTable from "./UsersTable.vue";
import CategoriesTable from "./CategoriesTable.vue";

export default {
  components: { ProductsTable, UsersTable, CategoriesTable },
};
</script>
