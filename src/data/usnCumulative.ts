import { USN_CALC, type CalcContractor } from './payment'

export type UsnPeriod = 3 | 6 | 9 | 12

type PeriodIncome = { ops: number; amount: number }
type IncomeByContractor = Record<CalcContractor['id'], PeriodIncome>

// Демонстрационные поступления по месяцам: каждый следующий срез включает предыдущий.
// Январь–сентябрь в сумме совпадает с действующим расчётом платежа на 104 900 ₽.
const INCREMENTS: Record<UsnPeriod, IncomeByContractor> = {
  3: {
    technosfera: { ops: 1, amount: 200_000 },
    vektor: { ops: 1, amount: 160_000 },
    'digital-pro': { ops: 0, amount: 0 },
    retail: { ops: 2, amount: 140_000 },
  },
  6: {
    technosfera: { ops: 1, amount: 300_000 },
    vektor: { ops: 1, amount: 200_000 },
    'digital-pro': { ops: 1, amount: 200_000 },
    retail: { ops: 1, amount: 100_000 },
  },
  9: {
    technosfera: { ops: 2, amount: 740_000 },
    vektor: { ops: 1, amount: 460_000 },
    'digital-pro': { ops: 1, amount: 410_000 },
    retail: { ops: 2, amount: 240_000 },
  },
  12: {
    technosfera: { ops: 1, amount: 310_000 },
    vektor: { ops: 1, amount: 370_000 },
    'digital-pro': { ops: 1, amount: 260_000 },
    retail: { ops: 1, amount: 190_000 },
  },
}

const PERIODS: UsnPeriod[] = [3, 6, 9, 12]

const PERIOD_META: Record<UsnPeriod, { end: string; contributions: number; paidAdvances: number }> = {
  3: { end: '31.03.2026', contributions: 10_000, paidAdvances: 0 },
  6: { end: '30.06.2026', contributions: 26_000, paidAdvances: 20_000 },
  9: { end: '30.09.2026', contributions: 32_100, paidAdvances: 52_000 },
  12: { end: '31.12.2026', contributions: 40_100, paidAdvances: 156_900 },
}

export function getUsnCumulative(period: UsnPeriod) {
  const included = PERIODS.filter((months) => months <= period)
  const contractors = USN_CALC.contractors.flatMap((contractor) => {
    const total = included.reduce<PeriodIncome>((sum, months) => ({
      ops: sum.ops + INCREMENTS[months][contractor.id].ops,
      amount: sum.amount + INCREMENTS[months][contractor.id].amount,
    }), { ops: 0, amount: 0 })
    return total.ops ? [{ ...contractor, ...total }] : []
  })
  const income = contractors.reduce((sum, contractor) => sum + contractor.amount, 0)
  const taxBeforeDeduction = income * USN_CALC.rate / 100
  const { end, contributions, paidAdvances } = PERIOD_META[period]
  return {
    period,
    periodLabel: `с 01.01.2026 по ${end}`,
    rate: USN_CALC.rate,
    contractors,
    income,
    taxBeforeDeduction,
    contributions,
    paidAdvances,
    toPay: Math.max(0, taxBeforeDeduction - contributions - paidAdvances),
    illustrative: period === 12,
  }
}
