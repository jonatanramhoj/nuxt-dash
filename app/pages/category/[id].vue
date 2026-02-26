<script setup>
const route = useRoute();
const categoryId = route.params.id;

const { data } = useFetch(`/api/category/${categoryId}`);
</script>

<template>
  <h1 class="mb-4">{{ data?.name }}</h1>
  <div v-if="data" class="grid grid-cols-2 gap-4">
    <div>
      <h2 class="font-bold mb-2">Suppliers</h2>
      <ul class="grid gap-2 mb-4">
        <li v-for="item in data?.suppliers" class="rounded-lg bg-gray-100 p-4">
          <span class="block font-semibold">{{ item.name }}</span>
          <span class="block">Amount: {{ item.amount }}</span>
          <span>Contracts: {{ item.contracts }}</span>
        </li>
      </ul>
    </div>
    <div>
      <h2 class="font-bold mb-2">Saving opportunities</h2>
      <ul class="grid gap-2">
        <li
          v-for="item in data?.savings_opportunities"
          class="rounded-lg bg-gray-100 p-4"
        >
          <span class="block font-semibold">{{ item.title }}</span>
          <span>Potential: {{ item.potential }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>
