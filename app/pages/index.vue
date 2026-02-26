<script setup>
import { mockData } from "../../shared/data/mock-data";
</script>

<template>
  <h1 class="mb-2">Dashboard</h1>
  <div>
    <ul class="mb-4">
      <li>Total spend: {{ mockData.totalSpend }} {{ mockData.currency }}</li>
      <li>Period: {{ mockData.period }}</li>
    </ul>
    <h2 class="font-semibold mb-2">Categories</h2>
    <ul class="grid grid-flow-col gap-2 mb-6">
      <li
        v-for="item in mockData.categories"
        class="rounded-lg bg-gray-100 p-4"
      >
        <NuxtLink :to="`/category/${item.id}`">
          <p class="font-semibold">{{ item.name }}</p>
          <p>Amount: {{ item.amount }}</p>
          <p>Suppliers: {{ item.suppliers }}</p>
        </NuxtLink>
      </li>
    </ul>
    <h2 class="font-semibold mb-2">Top suppliers</h2>
    <ul class="grid grid-flow-col gap-2 mb-6">
      <li
        v-for="item in mockData.topSuppliers"
        class="rounded-lg bg-gray-100 p-4"
      >
        <p class="font-semibold">{{ item.name }}</p>
        <p>{{ item.category }}</p>
        <p>{{ item.amount }}</p>
      </li>
    </ul>
  </div>
</template>
