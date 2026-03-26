<template>
  <!-- Затемнённый фон -->
  <div
    v-if="isOpen"
    class="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    @click.self="closeModal"
  >
    <!-- Модальное окно -->
    <div class="max-w-md w-full bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl border border-white/10 shadow-2xl animate-slideUp">

      <!-- Заголовок -->
      <div class="flex justify-between items-center p-5 border-b border-white/10">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-amber-500/20 rounded-full flex items-center justify-center">
            <svg class="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
            </svg>
          </div>
          <div>
            <h3 class="text-lg font-semibold text-slate-100">{{ card.name }}</h3>
            <p class="text-xs text-slate-400">Номер: {{ formatCardNumber(card.number) }}</p>
          </div>
        </div>
        <button
          @click="closeModal"
          class="text-slate-400 hover:text-slate-200 transition p-1"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Контент модалки -->
      <div class="p-6">
        <!-- Информация о скидке -->
        <div class="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 mb-6">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <svg class="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span class="text-sm text-slate-300">Ваша скидка</span>
            </div>
            <span class="text-2xl font-bold text-amber-400">{{ card.discount }}</span>
          </div>
        </div>

        <!-- Штрихкод -->
        <div class="bg-white rounded-xl p-6 mb-6 flex justify-center">
          <div class="text-center">
            <!-- SVG штрихкода (динамическая генерация) -->
            <svg
              :viewBox="`0 0 ${barcodeWidth} 100`"
              class="w-full max-w-[280px] h-auto mx-auto"
              :class="{ 'animate-pulse': isAnimating }"
            >
              <!-- Генерация линий штрихкода -->
              <rect
                v-for="(bar, index) in barcodeBars"
                :key="index"
                :x="bar.x"
                y="0"
                :width="bar.width"
                height="80"
                :fill="bar.color"
              />
              <!-- Цифры под штрихкодом -->
              <text
                x="50%"
                y="95"
                text-anchor="middle"
                class="text-[10px] font-mono fill-black"
              >
                {{ card.number }}
              </text>
            </svg>

            <!-- Альтернатива: Canvas штрихкод -->
            <canvas
              ref="barcodeCanvas"
              class="w-full max-w-[280px] h-auto mx-auto bg-white rounded-lg"
              :width="280"
              :height="100"
            ></canvas>
          </div>
        </div>

        <!-- Инструкция для кассира -->
        <div class="bg-slate-800/50 rounded-xl p-4 mb-6">
          <div class="flex items-start gap-2">
            <svg class="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div class="text-xs text-slate-400">
              <p class="font-medium text-slate-300 mb-1">Как использовать:</p>
              <p>Попросите кассира отсканировать этот штрихкод для применения скидки</p>
            </div>
          </div>
        </div>

        <!-- Кнопки действий -->
        <div class="grid grid-cols-2 gap-3">
          <button
            @click="saveToGallery"
            class="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 py-2.5 rounded-lg transition"
          >
            <svg class="w-4 h-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
            <span class="text-sm">Сохранить</span>
          </button>
          <button
            @click="shareCard"
            class="flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 py-2.5 rounded-lg transition"
          >
            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
            <span class="text-sm">Поделиться</span>
          </button>
        </div>

        <!-- Кнопка закрытия (дублер) -->
        <button
          @click="closeModal"
          class="w-full mt-3 text-sm text-slate-500 hover:text-slate-400 py-2 transition"
        >
          Закрыть
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  },
  card: {
    type: Object,
    default: () => ({
      name: 'Магнит',
      number: '123456789012',
      discount: '-15%'
    })
  }
})

const emit = defineEmits(['close', 'saved', 'shared'])

const barcodeCanvas = ref(null)
const isAnimating = ref(false)

// Параметры для штрихкода (Code 128 или EAN-13)
const barcodeWidth = 280

// Генерация штрихкода (простая имитация)
const barcodeBars = computed(() => {
  const bars = []
  const numBars = 50
  const barWidth = barcodeWidth.value / numBars

  // Преобразуем номер карты в массив цифр для генерации паттерна
  const numbers = props.card.number.replace(/\D/g, '').split('')

  for (let i = 0; i < numBars; i++) {
    // Создаём паттерн на основе номера карты
    const digitIndex = i % numbers.length
    const digit = parseInt(numbers[digitIndex] || 0)
    const isWide = digit > 5
    const isBlack = (digit % 2 === 0) || (i % 7 === 0)

    bars.push({
      x: i * barWidth,
      width: isWide ? barWidth * 1.5 : barWidth,
      color: isBlack ? '#000000' : '#FFFFFF'
    })
  }

  return bars
})

// Функция генерации реального штрихкода (EAN-13)
const generateBarcode = (code) => {
  if (!barcodeCanvas.value) return

  const canvas = barcodeCanvas.value
  const ctx = canvas.getContext('2d')

  // Очищаем canvas
  ctx.fillStyle = '#FFFFFF'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  // Очищаем номер от лишних символов
  const cleanCode = code.replace(/\D/g, '').slice(0, 13)

  if (cleanCode.length === 0) return

  // Параметры штрихкода
  const width = canvas.width
  const height = canvas.height
  const barHeight = height - 20
  const barWidth = width / (cleanCode.length * 7 + 11) // Примерное количество линий

  let x = 10

  // Рисуем линии штрихкода (упрощённая версия)
  for (let i = 0; i < cleanCode.length; i++) {
    const digit = parseInt(cleanCode[i])
    // Простой паттерн: ширина линии зависит от цифры
    const lineWidth = barWidth * (digit % 5 + 1)

    ctx.fillStyle = '#000000'
    ctx.fillRect(x, 0, lineWidth, barHeight)

    x += lineWidth + barWidth
  }

  // Рисуем цифры под штрихкодом
  ctx.fillStyle = '#000000'
  ctx.font = '12px monospace'
  ctx.textAlign = 'center'

  let textX = 10
  for (let i = 0; i < cleanCode.length; i++) {
    ctx.fillText(cleanCode[i], textX + 5, height - 5)
    textX += barWidth * (parseInt(cleanCode[i]) % 5 + 2)
  }
}

// Функция для имитации анимации сканирования
const animateScan = () => {
  isAnimating.value = true
  setTimeout(() => {
    isAnimating.value = false
  }, 1000)
}

// Сохранение в галерею
const saveToGallery = () => {
  // Эмуляция сохранения
  emit('saved', props.card)

  // Показываем уведомление (можно добавить тост)
  alert('Штрихкод сохранён в галерею')
}

// Поделиться
const shareCard = async () => {
  try {
    // Эмуляция шеринга
    await navigator.share?.({
      title: `Скидочная карта ${props.card.name}`,
      text: `Моя скидочная карта ${props.card.name} - ${props.card.discount}`,
      url: window.location.href
    })
    emit('shared', props.card)
  } catch (error) {
    // Fallback для браузеров без Web Share API
    alert('Скопируйте номер карты: ' + props.card.number)
  }
}

// Форматирование номера карты
const formatCardNumber = (number) => {
  const clean = number.replace(/\D/g, '')
  return clean.replace(/(\d{4})(?=\d)/g, '$1 ')
}

// Закрытие модалки
const closeModal = () => {
  emit('close')
}

// Закрытие по Escape
const handleEscape = (e) => {
  if (e.key === 'Escape' && props.isOpen) {
    closeModal()
  }
}

// Генерируем штрихкод при открытии
watch(() => props.isOpen, (newVal) => {
  if (newVal) {
    setTimeout(() => {
      if (barcodeCanvas.value) {
        generateBarcode(props.card.number)
      }
    }, 100)
  }
})

onMounted(() => {
  document.addEventListener('keydown', handleEscape)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleEscape)
})
</script>

<style scoped>
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-slideUp {
  animation: slideUp 0.3s ease-out;
}

/* Для имитации сканирования */
@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
}

.animate-pulse {
  animation: pulse 0.5s ease-in-out;
}
</style>