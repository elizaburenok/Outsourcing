import { CASE2, type ObCaseData } from './case2'
import { CASE3 } from './case3'
import { IP_CASE } from './ipCase'
import { IP_DECEMBER_CASE } from './ipDecemberCase'
import type { AugustPayment, PayState } from './august'
import { USN_CORRECTION_DEMOS } from './usnCorrection'

/** Три снимка одних и тех же обязательств: расчёт, готовность и просрочка. */
function paymentDemo(state: PayState): ObCaseData {
  const convert = (items: AugustPayment[]) => items.map((p): AugustPayment => ({
    ...p,
    id: `demo-${state}-${p.id}`,
    state,
    amount: state === 'process' ? 0 : p.amount,
    preliminary: false,
    payFromLabel: undefined,
  }))
  const taxes = convert(CASE2.taxes)
  const nds = convert(CASE2.nds)
  // В демо сравниваем текущие платежи октября, без долга за прошлый месяц.
  const employees = convert(CASE2.employees.filter((p) => p.state !== 'overdue'))
  return { taxes, nds, employees, payables: [...taxes, ...nds, ...employees], historyLabel: 'Октябрь' }
}

const futureVat = {
  ...CASE2.nds[0],
  id: 'demo-future-c2-nds-q3',
  title: 'НДС за III квартал',
  amount: 489_297,
  state: 'process',
  preliminary: true,
  payFromLabel: '1 октября',
  dueLabel: '28 ноября',
  quarterlyDraft: true,
} satisfies AugustPayment

const dueDemo = paymentDemo('due')
const futureVatDemo: ObCaseData = {
  ...dueDemo,
  nds: [futureVat],
  payables: [...dueDemo.taxes, futureVat, ...dueDemo.employees],
}

export const PAYMENT_DEMOS = {
  case2_pending: paymentDemo('process'),
  // «Готовые платежи» содержит и просрочку, и будущие доли НДС: конвертация
  // всех состояний в due скрыла бы эти варианты и разрешила бы платить раньше срока.
  case2: {
    ...CASE2,
    employees: [...CASE2.employees].sort((a, b) => (a.dueDate ?? '9999').localeCompare(b.dueDate ?? '9999')),
  },
  case2_vat_future: futureVatDemo,
  case2_overdue: paymentDemo('overdue'),
  ...USN_CORRECTION_DEMOS,
} as const

export const DEMO_PAYABLES = Object.values(PAYMENT_DEMOS).flatMap((data) => data.payables)

export function caseDataFor(scenario: string): ObCaseData {
  if (scenario === 'case3') return CASE3
  if (scenario === 'ip') return IP_CASE
  if (scenario === 'ip_december') return IP_DECEMBER_CASE
  return PAYMENT_DEMOS[scenario as keyof typeof PAYMENT_DEMOS] ?? CASE2
}

export function isCaseScenario(scenario: string): boolean {
  return scenario === 'case3' || scenario === 'ip' || scenario === 'ip_december' || scenario in PAYMENT_DEMOS
}
