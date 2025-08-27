<template>
  <div class="p-4">
    <h2 class="text-xl font-bold mb-2">Users</h2>
    <table border="1" class="w-full border-collapse">
      <thead>
        <tr>
          <th>ID</th>
          <th>Username</th>
          <th>Email</th>
          <th>City</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.id">
          <td>{{ user.id }}</td>
          <td>{{ user.username }}</td>
          <td>{{ user.email }}</td>
          <td>{{ user.address.city }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { getUsers } from "../api";

export default {
  name: "UsersTable",
  data() {
    return { users: [] };
  },
  async mounted() {
    const res = await getUsers();
    this.users = res.data;
  },
};
</script>

