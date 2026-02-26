<script setup>
const items = [
  { id: 1, title: "Home", link: "/" },
  { id: 2, title: "About", link: "/about" },
];
</script>

<template>
  <nav class="p-4">
    <ul class="flex flex-row">
      <li v-for="item in items" :key="item.id" class="mr-2">
        <NuxtLink :to="item.link">
          {{ item.title }}
        </NuxtLink>
      </li>
    </ul>
  </nav>
  <main class="px-4">
    <slot />
  </main>
</template>
