<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
    <div class="container">
      <RouterLink class="navbar-brand" to="/">
        🛒 Produtos
      </RouterLink>
      <div class="ms-auto">
        <RouterLink class="btn btn-light btn-sm fw-semibold" to="/products/create">
          + Novo Produto
        </RouterLink>
      </div>
    </div>
  </nav>

  <main class="container py-4">
    <RouterView />
  </main>
</template>

<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>
