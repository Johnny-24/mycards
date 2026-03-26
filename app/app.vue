<!-- <template>
  <div class="max-w-md md:max-w-2xl lg:max-w-4xl mx-auto bg-gradient-to-br from-slate-900 to-slate-800 min-h-screen">

    <header class="bg-slate-900/50 backdrop-blur-sm border-b border-white/10 sticky top-0 z-10">
      <div class="px-4 py-4 flex justify-between items-center">
        <h1 class="text-xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
          CardKeeper
        </h1>
        <button class="bg-amber-500 hover:bg-amber-600 px-4 py-2 rounded-lg font-semibold transition text-sm">
          + Добавить
        </button>
      </div>
    </header>

    <div class="p-4">
      <div class="grid grid-cols-2 gap-3">
        <div class="bg-white/10 backdrop-blur-lg rounded-xl p-3 border border-white/10 hover:border-amber-500/50 transition-all hover:scale-[1.02]">
          <div class="flex justify-between items-start mb-2">
            <div class="flex-1">
              <h3 class="text-sm font-semibold text-slate-100 truncate">Магнит</h3>
              <p class="text-xs text-slate-400">**** 1234</p>
            </div>
            <div class="bg-amber-500/20 px-2 py-0.5 rounded-full ml-2">
              <span class="text-amber-400 text-xs font-bold">-15%</span>
            </div>
          </div>

          <div class="mt-3 pt-2 border-t border-white/10">
            <button class="w-full bg-slate-800/50 hover:bg-slate-700/50 py-1.5 rounded-lg text-slate-200 text-xs transition">
              Показать штрихкод
            </button>
          </div>
        </div>

        <div class="bg-white/10 backdrop-blur-lg rounded-xl p-3 border border-white/10 hover:border-amber-500/50 transition-all hover:scale-[1.02]">
          <div class="flex justify-between items-start mb-2">
            <div class="flex-1">
              <h3 class="text-sm font-semibold text-slate-100 truncate">Пятёрочка</h3>
              <p class="text-xs text-slate-400">**** 5678</p>
            </div>
            <div class="bg-emerald-500/20 px-2 py-0.5 rounded-full ml-2">
              <span class="text-emerald-400 text-xs font-bold">-20%</span>
            </div>
          </div>

          <div class="mt-3 pt-2 border-t border-white/10">
            <button class="w-full bg-slate-800/50 hover:bg-slate-700/50 py-1.5 rounded-lg text-slate-200 text-xs transition">
              Показать штрихкод
            </button>
          </div>
        </div>

        <div class="bg-white/10 backdrop-blur-lg rounded-xl p-3 border border-white/10 hover:border-amber-500/50 transition-all hover:scale-[1.02]">
          <div class="flex justify-between items-start mb-2">
            <div class="flex-1">
              <h3 class="text-sm font-semibold text-slate-100 truncate">Перекрёсток</h3>
              <p class="text-xs text-slate-400">**** 9012</p>
            </div>
            <div class="bg-amber-500/20 px-2 py-0.5 rounded-full ml-2">
              <span class="text-amber-400 text-xs font-bold">-10%</span>
            </div>
          </div>

          <div class="mt-3 pt-2 border-t border-white/10">
            <button class="w-full bg-slate-800/50 hover:bg-slate-700/50 py-1.5 rounded-lg text-slate-200 text-xs transition">
              Показать штрихкод
            </button>
          </div>
        </div>

        <div class="bg-white/10 backdrop-blur-lg rounded-xl p-3 border border-white/10 hover:border-amber-500/50 transition-all hover:scale-[1.02]">
          <div class="flex justify-between items-start mb-2">
            <div class="flex-1">
              <h3 class="text-sm font-semibold text-slate-100 truncate">Лента</h3>
              <p class="text-xs text-slate-400">**** 3456</p>
            </div>
            <div class="bg-amber-500/20 px-2 py-0.5 rounded-full ml-2">
              <span class="text-amber-400 text-xs font-bold">-25%</span>
            </div>
          </div>

          <div class="mt-3 pt-2 border-t border-white/10">
            <button class="w-full bg-slate-800/50 hover:bg-slate-700/50 py-1.5 rounded-lg text-slate-200 text-xs transition">
              Показать штрихкод
            </button>
          </div>
        </div>
      </div>
    </div>

    <nav class="bg-slate-900/80 backdrop-blur-sm border-t border-white/10 fixed bottom-0 left-0 right-0 max-w-md md:max-w-2xl lg:max-w-4xl mx-auto">
      <div class="flex justify-around py-2">
        <button class="flex flex-col items-center p-2 text-amber-400">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span class="text-xs mt-1">Главная</span>
        </button>
        <button class="flex flex-col items-center p-2 text-slate-400 hover:text-amber-400">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          <span class="text-xs mt-1">Добавить</span>
        </button>
        <button class="flex flex-col items-center p-2 text-slate-400 hover:text-amber-400">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span class="text-xs mt-1">Профиль</span>
        </button>
      </div>
    </nav>

    <div class="h-16"></div>
  </div>
</template> -->



<!--

<template>
  <div class="max-w-md md:max-w-2xl lg:max-w-4xl mx-auto bg-gradient-to-br from-slate-900 to-slate-800 min-h-screen">

    <div class="px-4 pt-6 pb-2">
      <button class="flex items-center gap-2 text-slate-400 hover:text-amber-400 transition">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
        <span class="text-sm">Назад</span>
      </button>
    </div>


    <div class="px-4 py-4">

      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl mb-4">
          <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 class="text-2xl font-bold text-slate-100 mb-2">Создайте аккаунт</h1>
        <p class="text-sm text-slate-400">Начните хранить свои скидочные карты</p>
      </div>


      <form @submit.prevent="handleRegister" class="space-y-4">

        <div>
          <label class="block text-sm font-medium text-slate-300 mb-1">Имя</label>
          <div class="relative">
            <input
              type="text"
              v-model="form.name"
              class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition"
              placeholder="Введите ваше имя"
            />
            <svg class="absolute right-3 top-3.5 w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
        </div>


        <div>
          <label class="block text-sm font-medium text-slate-300 mb-1">Email</label>
          <div class="relative">
            <input
              type="email"
              v-model="form.email"
              class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition"
              placeholder="example@mail.com"
            />
            <svg class="absolute right-3 top-3.5 w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
        </div>


        <div>
          <label class="block text-sm font-medium text-slate-300 mb-1">Пароль</label>
          <div class="relative">
            <input
              :type="showPassword ? 'text' : 'password'"
              v-model="form.password"
              class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition"
              placeholder="Введите пароль"
            />
            <button
              type="button"
              @click="showPassword = !showPassword"
              class="absolute right-3 top-3.5 text-slate-500 hover:text-amber-400 transition"
            >
              <svg v-if="!showPassword" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
              </svg>
            </button>
          </div>
          <p class="text-xs text-slate-500 mt-1">Пароль должен содержать минимум 6 символов</p>
        </div>


        <div>
          <label class="block text-sm font-medium text-slate-300 mb-1">Подтвердите пароль</label>
          <div class="relative">
            <input
              :type="showConfirmPassword ? 'text' : 'password'"
              v-model="form.confirmPassword"
              class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition"
              placeholder="Повторите пароль"
            />
            <button
              type="button"
              @click="showConfirmPassword = !showConfirmPassword"
              class="absolute right-3 top-3.5 text-slate-500 hover:text-amber-400 transition"
            >
              <svg v-if="!showConfirmPassword" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
              </svg>
            </button>
          </div>
        </div>


        <div class="flex items-start gap-2">
          <input
            type="checkbox"
            v-model="form.agree"
            class="mt-1 w-4 h-4 bg-white/5 border-white/10 rounded text-amber-500 focus:ring-amber-500 focus:ring-offset-0"
          />
          <label class="text-xs text-slate-400">
            Я соглашаюсь с
            <a href="#" class="text-amber-400 hover:text-amber-300">условиями использования</a>
            и
            <a href="#" class="text-amber-400 hover:text-amber-300">политикой конфиденциальности</a>
          </label>
        </div>


        <button
          type="submit"
          :disabled="!isFormValid"
          class="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 py-3 rounded-lg font-semibold text-white transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Зарегистрироваться
        </button>


        <div class="relative my-6">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-white/10"></div>
          </div>
          <div class="relative flex justify-center text-xs">
            <span class="px-2 bg-slate-900/50 text-slate-500">или</span>
          </div>
        </div>


        <div class="grid grid-cols-2 gap-3">
          <button class="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 py-2.5 rounded-lg transition">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path fill="#EA4335" d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/>
            </svg>
            <span class="text-sm">Google</span>
          </button>
          <button class="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 py-2.5 rounded-lg transition">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
            <span class="text-sm">Facebook</span>
          </button>
        </div>


        <p class="text-center text-sm text-slate-400 mt-6">
          Уже есть аккаунт?
          <a href="#" class="text-amber-400 hover:text-amber-300 font-medium">Войти</a>
        </p>
      </form>
    </div>


    <div class="h-4"></div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const form = ref({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  agree: false
})

const showPassword = ref(false)
const showConfirmPassword = ref(false)

// Валидация формы
const isFormValid = computed(() => {
  return form.value.name.trim() !== '' &&
         form.value.email.trim() !== '' &&
         /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email) &&
         form.value.password.length >= 6 &&
         form.value.password === form.value.confirmPassword &&
         form.value.agree === true
})

const handleRegister = () => {
  if (!isFormValid.value) return

  console.log('Регистрация:', form.value)

}
</script> -->


<template>
  <div class="max-w-md md:max-w-2xl lg:max-w-4xl mx-auto bg-gradient-to-br from-slate-900 to-slate-800 min-h-screen">
    <div class="p-4">
      <div class="grid grid-cols-2 gap-3">
        <!-- Карточка скидочной карты -->
        <div
          v-for="card in cards"
          :key="card.id"
          class="bg-white/10 backdrop-blur-lg rounded-xl p-3 border border-white/10 hover:border-amber-500/50 transition-all hover:scale-[1.02] cursor-pointer"
          @click="openModal(card)"
        >
          <div class="flex justify-between items-start mb-2">
            <div class="flex-1">
              <h3 class="text-sm font-semibold text-slate-100 truncate">{{ card.name }}</h3>
              <p class="text-xs text-slate-400">{{ formatCardNumber(card.number) }}</p>
            </div>
            <div class="bg-amber-500/20 px-2 py-0.5 rounded-full ml-2">
              <span class="text-amber-400 text-xs font-bold">{{ card.discount }}</span>
            </div>
          </div>

          <div class="mt-3 pt-2 border-t border-white/10">
            <button
              class="w-full bg-slate-800/50 hover:bg-slate-700/50 py-1.5 rounded-lg text-slate-200 text-xs transition"
              @click.stop="openModal(card)"
            >
              Показать штрихкод
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Модальное окно -->
    <BarcodeModal
      :is-open="modalOpen"
      :card="selectedCard"
      @close="modalOpen = false"
      @saved="handleSaved"
      @shared="handleShared"
    />
  </div>
</template>

<script setup>

const modalOpen = ref(false)
const selectedCard = ref({
  name: 'Магнит',
  number: '123456789012',
  discount: '-15%'
})

const cards = ref([
  { id: 1, name: 'Магнит', number: '123456789012', discount: '-15%' },
  { id: 2, name: 'Пятёрочка', number: '234567890123', discount: '-20%' },
  { id: 3, name: 'Перекрёсток', number: '345678901234', discount: '-10%' },
  { id: 4, name: 'Лента', number: '456789012345', discount: '-25%' }
])

const openModal = (card) => {
  selectedCard.value = card
  modalOpen.value = true
}

const formatCardNumber = (number) => {
  const clean = number.replace(/\D/g, '')
  return clean.replace(/(\d{4})(?=\d)/g, '$1 ')
}

const handleSaved = (card) => {
  console.log('Сохранён штрихкод для', card.name)
}

const handleShared = (card) => {
  console.log('Поделились картой', card.name)
}
</script>