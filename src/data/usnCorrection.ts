import type { AugustPayment } from './august'
import type { ObCaseData } from './case2'
import { CASE2_NDS, CASE2_EMPLOYEES } from './case2'

/** Демо-кейс: бухгалтер учёл пропущенное поступление маркетплейса за сентябрь. */
export const USN_CORRECTION_CALC = {
  period: '9 месяцев 2026',
  incomeBefore: 1_000_000,
  addedIncome: 100_000,
  rate: 6,
  contributions: 12_000,
  earlierAdvances: 5_400,
  originalPaid: 42_600,
  originalPaidLabel: '24 октября',
  dueLabel: '28 октября',
  /** 29 октября — 5 ноября: восемь дней при ставке ЦБ 14% и 1/300 ставки. */
  overdueDays: 8,
  keyRate: 14,
} as const

/** Поступления за январь–сентябрь после уточнения: всего 1 100 000 ₽. */
export const USN_CORRECTION_CONTRACTORS = [
  { id: 'technosfera', name: 'ТЕХНОСФЕРА, ООО', initials: 'Т', color: 'var(--color-category-indigo)', ops: 2, amount: 400_000 },
  { id: 'vektor', name: 'ГК «Вектор», АО', initials: 'В', color: 'var(--color-category-amethyst)', ops: 2, amount: 300_000 },
  { id: 'digital-pro', name: 'Диджитал Про, ООО', initials: 'Д', color: 'var(--color-category-orchid)', ops: 1, amount: 200_000 },
  { id: 'retail', name: 'Розничные покупатели', initials: 'Р', color: 'var(--color-category-coral)', ops: 3, amount: 200_000 },
] as const

const c = USN_CORRECTION_CALC
export const correctedIncome = c.incomeBefore + c.addedIncome
export const correctedTax = correctedIncome * c.rate / 100 - c.contributions - c.earlierAdvances
export const additionalTax = correctedTax - c.originalPaid
export const estimatedPenalty = Math.round(additionalTax * c.keyRate / 100 / 300 * c.overdueDays * 100) / 100

const original: AugustPayment = {
  id: 'usn-correction-original',
  title: 'Аванс по УСН за 9 месяцев 2026',
  category: 'usn',
  amount: c.originalPaid,
  viaEnp: true,
  state: 'paid',
  paidLabel: c.originalPaidLabel,
}

const correction = (id: string, state: AugustPayment['state'], amount: number): AugustPayment => ({
  id,
  title: 'Доплата по УСН за 9 месяцев',
  category: 'usn',
  amount,
  viaEnp: true,
  state,
  dueLabel: c.dueLabel,
  paidLabel: state === 'paid' ? '25 октября' : undefined,
})

export const USN_CORRECTION_DUE = correction('usn-correction-due', 'due', additionalTax)
export const USN_CORRECTION_OVERDUE = correction('usn-correction-overdue', 'overdue', additionalTax + estimatedPenalty)

/** После уплаты доплаты сразу начинаем расчёт налога за 2026 год. */
const nextUsnPayment: AugustPayment = {
  id: 'usn-next-year-after-correction',
  title: 'Налог по УСН за 2026 год',
  category: 'usn',
  amount: 0,
  viaEnp: true,
  state: 'process',
  payFromLabel: '20 по 28 апреля',
  dueLabel: '28 апреля',
}

function demo(payment: AugustPayment, historyLabel: string): ObCaseData {
  const taxes = [original, payment]
  const nds = CASE2_NDS
  const employees = CASE2_EMPLOYEES
  return { taxes, nds, employees, payables: [...taxes, ...nds, ...employees], taxesUpcoming: nextUsnPayment, historyLabel }
}

export const USN_CORRECTION_DEMOS = {
  usn_correction_due: demo(USN_CORRECTION_DUE, 'Октябрь'),
  usn_correction_overdue: demo(USN_CORRECTION_OVERDUE, 'Ноябрь'),
} as const

export function usnCorrectionTaskTitle(overdue: boolean) {
  return overdue ? 'Уплатите налог как можно быстрее' : 'Уплатите налог, чтобы избежать пени'
}

export function getUsnCorrection(id: string) {
  if (id === original.id) return { payment: original, overdue: false, paid: true }
  if (id === USN_CORRECTION_DUE.id) return { payment: USN_CORRECTION_DUE, overdue: false, paid: false }
  if (id === USN_CORRECTION_OVERDUE.id) return { payment: USN_CORRECTION_OVERDUE, overdue: true, paid: false }
  return null
}
