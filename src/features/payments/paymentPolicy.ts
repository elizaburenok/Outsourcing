import type { AugustPayment } from '../../data/august'

/** Будущие доли не входят в текущий список. Единый формирующийся НДС — отдельный сценарий. */
export function isCurrentPayment(payment: Pick<AugustPayment, 'state' | 'quarterlyDraft'>): boolean {
  return payment.state === 'due' || payment.state === 'overdue' ||
    (payment.state === 'process' && payment.quarterlyDraft === true)
}

/** Выплаты людям не входят в пакет налоговых платежей. Будущие платежи не подписываем. */
export function canPayTogether(payments: readonly Pick<AugustPayment, 'category' | 'state'>[]): boolean {
  return payments.length > 0 && payments.every((payment) =>
    payment.category !== 'salary' && (payment.state === 'due' || payment.state === 'overdue'),
  )
}
