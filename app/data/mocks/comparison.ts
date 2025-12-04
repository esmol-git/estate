import type { ComparisonRow } from '~/types'

export const comparisonRows: ComparisonRow[] = [
  {
    label: 'Сроки продаж',
    icon: 'heroicons:calendar',
    leftValue: 'от 1 дня до 3 мес',
    rightValue: 'от 180 до 365 дней и более'
  },
  {
    label: 'Число показов',
    icon: 'heroicons:eye',
    leftValue: 'до 25',
    rightValue: 'от 0 до 5'
  },
  {
    label: 'Потеря стоимости за время продажи',
    icon: 'heroicons:chart-bar',
    leftValue: '0 руб.',
    rightValue: 'от 2-3%, от 64 500 руб.'
  },
  {
    label: 'Получение денег',
    icon: 'heroicons:banknotes',
    leftValue: 'В день сделки',
    rightValue: 'от 5 дней после регистрации'
  },
  {
    label: 'Торг',
    icon: 'heroicons:tag',
    leftValue: 'от 0 до 4%',
    rightValue: 'от 7%, от 150 000 руб.'
  },
  {
    label: 'Квартплата',
    icon: 'heroicons:building-office',
    leftValue: 'от 0 до 5400 руб.',
    rightValue: '24 600 руб. и более'
  },
  {
    label: 'Гарантии',
    icon: 'heroicons:check-circle',
    leftValue: 'Застрахованы на 5 000 000 руб.',
    rightValue: 'нет'
  }
]




