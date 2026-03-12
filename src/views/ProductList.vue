<template>
  <div>
    <!-- Cabeçalho -->
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h4 class="fw-bold mb-0">Lista de Produtos</h4>
        <small class="text-muted">{{ pagination.total ?? 0 }} produto(s) cadastrado(s)</small>
      </div>
      <RouterLink to="/products/create" class="btn btn-primary btn-sm">
        + Novo Produto
      </RouterLink>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Carregando...</span>
      </div>
      <p class="mt-2 text-muted">Carregando produtos...</p>
    </div>

    <!-- Tabela -->
    <div v-else-if="products.length > 0" class="card">
      <div class="card-body p-0">
        <div class="table-responsive">
          <table class="table table-striped align-middle mb-0 text-center">
            <thead class="table-light">
            <tr>
              <th>#</th>
              <th>Produto</th>
              <th>Marca</th>
              <th>Preço</th>
              <th>Estoque</th>
              <th>Ações</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="product in products" :key="product.id">
              <td class="text-muted" style="width: 50px">{{ product.id }}</td>
              <td>
                <div class="fw-semibold">{{ product.name }}</div>
                <small class="text-muted">{{ truncate(product.description, 60) }}</small>
              </td>
              <td>
                <span class="badge bg-secondary badge-brand">{{ product.brand }}</span>
              </td>
              <td class="fw-semibold text-success">
                R$ {{ formatPrice(product.price) }}
              </td>
              <td>
                  <span :class="['badge', product.stock === 0 ? 'bg-danger' : 'bg-success']">
                    {{ product.stock === 0 ? 'Sem estoque' : product.stock + ' un.' }}
                  </span>
              </td>
              <td>
                <RouterLink
                    :to="`/products/${product.id}/edit`"
                    class="btn btn-outline-primary btn-sm"
                    title="Editar">
                  ✏️ Editar
                </RouterLink>
                <button
                    class="btn btn-outline-danger btn-sm m-lg-2"
                    title="Excluir"
                    @click="confirmDelete(product)">
                  🗑️
                </button>
              </td>
            </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Sem produtos -->
    <div v-else class="text-center py-5">
      <div style="font-size: 3rem">📦</div>
      <h5 class="mt-2">Nenhum produto cadastrado</h5>
      <p class="text-muted">Comece adicionando seu primeiro produto.</p>
      <RouterLink to="/products/create" class="btn btn-primary btn-sm">
        Cadastrar produto
      </RouterLink>
    </div>

    <!-- Paginação -->
    <nav v-if="pagination.last_page > 1" class="mt-3">
      <ul class="pagination pagination-sm justify-content-center mb-0">
        <li :class="['page-item', { disabled: pagination.current_page === 1 }]">
          <button class="page-link" @click="loadProducts(pagination.current_page - 1)">
            &laquo; Anterior
          </button>
        </li>
        <li
            v-for="page in pagination.last_page"
            :key="page"
            :class="['page-item', { active: page === pagination.current_page }]"
        >
          <button class="page-link" @click="loadProducts(page)">{{ page }}</button>
        </li>
        <li :class="['page-item', { disabled: pagination.current_page === pagination.last_page }]">
          <button class="page-link" @click="loadProducts(pagination.current_page + 1)">
            Próxima &raquo;
          </button>
        </li>
      </ul>
    </nav>
  </div>
</template>

<script setup>
import {ref, onMounted} from 'vue'
import {RouterLink, useRoute, useRouter} from 'vue-router'
import Swal from 'sweetalert2'
import {productService} from '../services/productService'

const route = useRoute()
const router = useRouter()

const products = ref([])
const pagination = ref({})
const loading = ref(true)

// Helpers de Listagens
function formatPrice(val) {
  return Number(val).toLocaleString('pt-BR', {minimumFractionDigits: 2})
}

function truncate(text, max) {
  return text?.length > max ? text.slice(0, max) + '…' : text
}

// Carregar produtos
async function loadProducts(page = 1) {
  loading.value = true
  try {
    const {data} = await productService.getAll(page)
    products.value = data.data
    pagination.value = {
      current_page: data.current_page,
      last_page: data.last_page,
      total: data.total,
    }
  } catch {
    Swal.fire({
      icon: 'error',
      title: 'Erro ao carregar',
      text: 'Não foi possível conectar à API. Verifique se o servidor está rodando.',
      confirmButtonColor: '#0d6efd',
    })
  } finally {
    loading.value = false
  }
}

// Excluir produto
async function confirmDelete(product) {
  const result = await Swal.fire({
    icon: 'warning',
    title: 'Excluir produto?',
    html: `Tem certeza que deseja excluir <strong>${product.name}</strong>?<br>Esta ação não pode ser desfeita.`,
    showCancelButton: true,
    confirmButtonColor: '#dc3545',
    cancelButtonColor: '#6c757d',
    confirmButtonText: 'Sim, excluir',
    cancelButtonText: 'Cancelar',
  })

  if (!result.isConfirmed) return

  try {
    await productService.delete(product.id)
    await Swal.fire({
      icon: 'success',
      title: 'Excluído!',
      text: `O produto "${product.name}" foi removido com sucesso.`,
      confirmButtonColor: '#0d6efd',
      timer: 2000,
      timerProgressBar: true,
    })
    await loadProducts(pagination.value.current_page)
  } catch {
    Swal.fire({
      icon: 'error',
      title: 'Erro ao excluir',
      text: 'Não foi possível excluir o produto. Tente novamente.',
      confirmButtonColor: '#0d6efd',
    })
  }
}

onMounted(async () => {
  await loadProducts()

  if (route.query.created) {
    Swal.fire({
      icon: 'success',
      title: 'Produto cadastrado!',
      text: 'O produto foi salvo com sucesso.',
      confirmButtonColor: '#0d6efd',
      timer: 2500,
      timerProgressBar: true,
    })
    router.replace({query: {}})
  } else if (route.query.updated) {
    Swal.fire({
      icon: 'success',
      title: 'Produto atualizado!',
      text: 'As informações foram salvas com sucesso.',
      confirmButtonColor: '#0d6efd',
      timer: 2500,
      timerProgressBar: true,
    })
    router.replace({query: {}})
  }
})

</script>
