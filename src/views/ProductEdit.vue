<template>
  <div>
    <!-- Breadcrumb de Navegação -->
    <nav aria-label="breadcrumb" class="mb-3">
      <ol class="breadcrumb">
        <li class="breadcrumb-item">
          <RouterLink to="/">Produtos</RouterLink>
        </li>
        <li class="breadcrumb-item active">Editar Produto</li>
      </ol>
    </nav>

    <!-- Carregamento -->
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Carregando...</span>
      </div>
      <p class="mt-2 text-muted">Carregando produto...</p>
    </div>

    <!-- Não encontrado -->
    <div v-else-if="notFound" class="text-center py-5">
      <div style="font-size: 3rem">🔍</div>
      <h5 class="mt-2">Produto não encontrado</h5>
      <RouterLink to="/" class="btn btn-primary btn-sm mt-2">
        Voltar para a lista
      </RouterLink>
    </div>

    <!-- Formulário -->
    <div v-else class="row justify-content-center">
      <div class="col-lg-7 col-md-9">
        <div class="card">
          <div class="card-header bg-white py-3 d-flex justify-content-between align-items-center">
            <h5 class="mb-0 fw-bold">Editar Produto</h5>
            <span class="badge bg-light text-muted border">#{{ route.params.id }}</span>
          </div>
          <div class="card-body">
            <form novalidate @submit.prevent="handleSubmit">

              <div class="mb-3">
                <label for="name" class="form-label fw-semibold">Nome <span class="text-danger">*</span></label>
                <input
                    id="name"
                    v-model="form.name"
                    type="text"
                    :class="['form-control', { 'is-invalid': errors.name }]"
                    placeholder="Ex: Notebook Dell Inspiron 15"
                />
                <div v-if="errors.name" class="invalid-feedback">{{ errors.name }}</div>
              </div>

              <div class="mb-3">
                <label for="brand" class="form-label fw-semibold">Marca <span class="text-danger">*</span></label>
                <input
                    id="brand"
                    v-model="form.brand"
                    type="text"
                    :class="['form-control', { 'is-invalid': errors.brand }]"
                    placeholder="Ex: Dell, Samsung, Apple"
                />
                <div v-if="errors.brand" class="invalid-feedback">{{ errors.brand }}</div>
              </div>

              <div class="row">
                <div class="col-sm-6 mb-3">
                  <label for="price" class="form-label fw-semibold">Preço (R$) <span
                      class="text-danger">*</span></label>
                  <div class="input-group">
                    <span class="input-group-text">R$</span>
                    <input
                        id="price"
                        v-model="form.price"
                        type="number"
                        step="0.01"
                        min="0"
                        :class="['form-control', { 'is-invalid': errors.price }]"
                        placeholder="0,00"
                    />
                    <div v-if="errors.price" class="invalid-feedback">{{ errors.price }}</div>
                  </div>
                </div>

                <div class="col-sm-6 mb-3">
                  <label for="stock" class="form-label fw-semibold">Estoque <span class="text-danger">*</span></label>
                  <input
                      id="stock"
                      v-model="form.stock"
                      type="number"
                      min="0"
                      :class="['form-control', { 'is-invalid': errors.stock }]"
                      placeholder="0"
                  />
                  <div v-if="errors.stock" class="invalid-feedback">{{ errors.stock }}</div>
                </div>
              </div>

              <div class="mb-4">
                <label for="description" class="form-label fw-semibold">Descrição <span
                    class="text-danger">*</span></label>
                <textarea
                    id="description"
                    v-model="form.description"
                    rows="3"
                    :class="['form-control', { 'is-invalid': errors.description }]"
                    placeholder="Descreva as características do produto..."></textarea>
                <div v-if="errors.description" class="invalid-feedback">{{ errors.description }}</div>
              </div>

              <div class="d-flex gap-2 justify-content-end">
                <RouterLink to="/" class="btn btn-secondary">
                  Cancelar
                </RouterLink>
                <button type="submit" class="btn btn-primary" :disabled="submitting">
                  <span v-if="submitting" class="spinner-border spinner-border-sm me-1" role="status"></span>
                  {{ submitting ? 'Salvando...' : 'Atualizar Produto' }}
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref, onMounted} from 'vue'
import {RouterLink, useRoute, useRouter} from 'vue-router'
import Swal from 'sweetalert2'
import {productService} from '../services/productService'

const route = useRoute()
const router = useRouter()

const form = ref({
  name: '',
  brand: '',
  price: '',
  stock: '',
  description: '',
})

const errors = ref({})
const loading = ref(true)
const notFound = ref(false)
const submitting = ref(false)

// Validação client-side

function validate() {
  const e = {}
  if (!form.value.name.trim()) e.name = 'O nome é obrigatório.'
  if (!form.value.brand.trim()) e.brand = 'A marca é obrigatória.'
  if (!form.value.description.trim()) e.description = 'A descrição é obrigatória.'
  if (form.value.price === '' || Number(form.value.price) < 0)
    e.price = 'Informe um preço válido (maior ou igual a zero).'
  if (form.value.stock === '' || Number(form.value.stock) < 0)
    e.stock = 'Informe um estoque válido (maior ou igual a zero).'
  errors.value = e
  return Object.keys(e).length === 0
}

// Carregar produto para edição

async function loadProduct() {
  loading.value = true
  try {
    const {data} = await productService.getById(route.params.id)
    form.value = {
      name: data.name,
      brand: data.brand,
      price: data.price,
      stock: data.stock,
      description: data.description,
    }
  } catch (err) {
    if (err.response?.status === 404) {
      notFound.value = true
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Erro ao carregar',
        text: 'Não foi possível carregar os dados do produto.',
        confirmButtonColor: '#0d6efd',
      })
    }
  } finally {
    loading.value = false
  }
}

// Submit

async function handleSubmit() {
  if (!validate()) return

  submitting.value = true
  try {
    await productService.update(route.params.id, form.value)
    router.push({name: 'products', query: {updated: '1'}})
  } catch (err) {
    if (err.response?.status === 422) {
      const apiErrors = err.response.data.errors
      Object.keys(apiErrors).forEach(key => {
        errors.value[key] = apiErrors[key][0]
      })
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Erro ao atualizar',
        text: 'Não foi possível atualizar o produto. Tente novamente.',
        confirmButtonColor: '#0d6efd',
      })
    }
  } finally {
    submitting.value = false
  }
}

// Montagem

onMounted(() => loadProduct())
</script>
