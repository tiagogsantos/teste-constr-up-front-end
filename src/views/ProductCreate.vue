<template>
  <div>
    <!-- Breadcrumb de Navegação -->
    <nav aria-label="breadcrumb" class="mb-3">
      <ol class="breadcrumb">
        <li class="breadcrumb-item">
          <RouterLink to="/">Produtos</RouterLink>
        </li>
        <li class="breadcrumb-item active">Novo Produto</li>
      </ol>
    </nav>

    <div class="row justify-content-center">
      <div class="col-lg-7 col-md-9">
        <div class="card">
          <div class="card-header bg-white py-3">
            <h5 class="mb-0 fw-bold">Cadastrar Novo Produto</h5>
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
                    placeholder="Descreva as características do produto...">
                </textarea>
                <div v-if="errors.description" class="invalid-feedback">{{ errors.description }}</div>
              </div>

              <div class="d-flex gap-2 justify-content-end">
                <RouterLink to="/" class="btn btn-secondary">
                  Cancelar
                </RouterLink>
                <button type="submit" class="btn btn-primary" :disabled="submitting">
                  <span v-if="submitting" class="spinner-border spinner-border-sm me-1" role="status"></span>
                  {{ submitting ? 'Salvando...' : 'Salvar Produto' }}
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
import {ref} from 'vue'
import {RouterLink, useRouter} from 'vue-router'
import Swal from 'sweetalert2'
import {productService} from '../services/productService'

const router = useRouter()

const form = ref({
  name: '',
  brand: '',
  price: '',
  stock: '',
  description: '',
})

const errors = ref({})
const submitting = ref(false)

// Validação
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

// Submit do formulário
async function handleSubmit() {
  if (!validate()) return

  submitting.value = true
  try {
    await productService.create(form.value)
    router.push({name: 'products', query: {created: '1'}})
  } catch (err) {
    if (err.response?.status === 422) {
      const apiErrors = err.response.data.errors
      Object.keys(apiErrors).forEach(key => {
        errors.value[key] = apiErrors[key][0]
      })
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Erro ao salvar',
        text: 'Não foi possível salvar o produto. Verifique se a API está rodando.',
        confirmButtonColor: '#0d6efd',
      })
    }
  } finally {
    submitting.value = false
  }
}
</script>
