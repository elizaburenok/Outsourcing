import type { ReactNode } from 'react'
import { AlertTriangle, Check } from 'lucide-react'
import { Cell } from '@ds/components/Cell'
import { formatMoney } from '@/lib/format'
import { overduePaymentsLabel, pluralPayments } from '@/data/august'
import { PayIcon } from '@/features/august/PaymentRow'
import type { AugustPayment } from '@/data/august'
import { nearestDue, type PayGroup } from './groups'

/**
 * Подпись с числом просроченных платежей и датой — когда среди платежей группы
 * есть просроченные, но не все (примешаны к предстоящим/ещё не готовым). Общий паттерн
 * для НДС и УСН (макет 894-96775): красным, счётчик — по просроченным, дата — по первому
 * из них (отсортированы overdue → due/process).
 */
function overdueMixNote(items: AugustPayment[]): ReactNode | undefined {
  if (items.length < 2) return undefined
  const overdueItems = items.filter((p) => p.state === 'overdue')
  if (overdueItems.length === 0) return undefined
  const date = overdueItems[0].dueLabel
  return (
    <span className="pay-note pay-note--overdue">
      {overduePaymentsLabel(overdueItems.length)}{date ? ` ${date}` : ''}
    </span>
  )
}

/** Иконка группы: просрочка — треугольник-ошибка; УСН/НДС — лого налога; сотрудники — аватар. */
function GroupIcon({ group }: { group: PayGroup }) {
  if (group.key === 'overdue')
    return (
      <span className="pay-icon pay-icon--error">
        <AlertTriangle size={20} strokeWidth={2} />
      </span>
    )
  if (group.key === 'usn' || group.key === 'taxes') return <PayIcon category="usn" />
  if (group.key === 'nds') return <PayIcon category="nds" />
  // Сотрудники — единый аватар вне зависимости от состава.
  return <PayIcon category="salary" />
}

/** Подпись группы. */
function groupNote(group: PayGroup): ReactNode {
  if (group.done)
    return <span className="pay-note pay-note--done">Всё уплачено, ничего делать не нужно</span>
  const allProcessing = group.items.length > 0 && group.items.every((p) => p.state === 'process' && !p.preliminary && !p.payFromLabel)
  if (allProcessing) return <span className="pay-note">Бухгалтер рассчитывает платежи</span>
  const overdue = group.items.filter((p) => p.state === 'overdue')
  if ((group.key === 'employees' || group.key === 'taxes') && overdue.length > 0) {
    const date = nearestDue(overdue)
    return (
      <span className="pay-note pay-note--overdue">
        {overduePaymentsLabel(overdue.length)}{date ? ` ${date}` : ''}
      </span>
    )
  }
  if (group.key === 'taxes') {
    const nextTax = group.items[0]
    if (group.items.length === 1 && nextTax.state === 'process' && nextTax.payFromLabel)
      return <span className="pay-note">С {nextTax.payFromLabel}</span>
    const nearest = nearestDue(group.items.filter((p) => p.state === 'due'))
    return <span className="pay-note">{nearest ? `До ${nearest}` : ''}</span>
  }
  if (overdue.length === group.items.length && overdue.length > 0)
    return <span className="pay-note pay-note--overdue">Просрочено {nearestDue(overdue)}</span>
  if (group.key === 'overdue')
    return <span className="pay-note pay-note--overdue">Уплатите как можно скорее</span>
  if (group.key === 'usn') {
    const mix = overdueMixNote(group.items)
    if (mix) return mix
    const usn = group.items[0]
    if (usn.preliminary) return <span className="pay-note">Пока платить не нужно</span>
    // Ещё не готов, но известна дата начала окна оплаты — «С 20 октября» (макет 407-47908).
    if (usn.state === 'process' && usn.payFromLabel)
      return <span className="pay-note">С {usn.payFromLabel}</span>
    if (usn.state === 'process') return <span className="pay-note">Рассчитаем до {usn.dueLabel}</span>
    return <span className="pay-note">До {usn.dueLabel}</span>
  }
  if (group.key === 'nds') {
    if (group.items[0]?.quarterlyDraft) {
      const { payFromLabel, dueLabel } = group.items[0]
      return <span className="pay-note">С {payFromLabel} по {dueLabel}</span>
    }
    // Несколько платежей, среди них есть просроченный — называем сколько и с какого
    // срока просрочка (макет 894-96775), красным. Остальные случаи — один платёж или
    // все в срок — просто ближайшая дата.
    const mix = overdueMixNote(group.items)
    if (mix) return mix
    // Номер платежа — в заголовке группы; во второй строке — только срок.
    const due = nearestDue(group.items)
    return <span className="pay-note">{due ? `До ${due}` : ''}</span>
  }
  // «Сотрудники» — единый блок зарплатных начислений. Счётчик платежей ушёл вправо
  // (под сумму, см. GroupRow), в подписи оставляем только ближайший срок.
  const ready = group.items.filter((p) => p.state !== 'process')
  const due = nearestDue(ready)
  return <span className="pay-note">{due ? `До ${due}` : ''}</span>
}

/**
 * Строка-сводка группы для варианта «Блоки». Кликабельна, если задан `onClick`
 * (родитель решает: одна строка → уплата, несколько → дровер, УСН в процессе → без клика).
 */
export default function GroupRow({
  group,
  onClick,
}: {
  group: PayGroup
  onClick?: () => void
}) {
  // Сумму не показываем, если группа полностью уплачена (done) или УСН ещё считается (process) —
  // кроме кейса 2, где даже в `process` показываем предварительную сумму с подписью снизу.
  // Группа с пустым списком (всё уплачено, `done`) тоже может иметь key='usn' — читаем
  // первый платёж через optional chaining, иначе разбор состояния роняет строку.
  const usnProcessing = (group.key === 'usn' || group.key === 'taxes') &&
    group.items.length === 1 && group.items[0].category === 'usn' && group.items[0].state === 'process'
  const ndsDraft = group.key === 'nds' && group.items[0]?.quarterlyDraft
  // Ещё не готов, но окно оплаты известно (`payFromLabel`): показываем окно и сумму.
  const usnEarly = usnProcessing && !group.items[0]?.preliminary && !!group.items[0]?.payFromLabel
  // Несколько платежей в группе → счётчик уезжает под сумму справа. НДС кодирует номер
  // платежа в заголовке, поэтому его исключаем.
  const readyItems = group.items.filter((p) => p.state !== 'process')
  const multiPayments = group.key !== 'nds' && readyItems.length > 1
  const uncalculated = group.items.length > 0 && group.items.every((p) => p.state === 'process' && !p.preliminary && !p.payFromLabel)
  const rightAccessory = uncalculated ? (
    <span className="pay-amount pay-amount--done">В расчёте</span>
  ) : group.done ? (
    <Check size={20} strokeWidth={2.25} className="pay-check" />
  ) : ndsDraft ? (
    <span className="pay-amount-col">
      <span className="pay-amount">{formatMoney(group.total)}</span>
      <span className="pay-amount-caption">В процессе</span>
    </span>
  ) : usnProcessing && group.items[0].preliminary ? (
    <span className="pay-amount-col">
      <span className="pay-amount">{formatMoney(group.total)}</span>
      <span className="pay-amount-caption">Предварительно</span>
    </span>
  ) : usnEarly ? (
    <span className="pay-amount-col">
      <span className="pay-amount">{formatMoney(group.total)}</span>
      <span className="pay-amount-caption">{group.total === 0 ? 'В процессе' : 'Пока рано'}</span>
    </span>
  ) : usnProcessing ? (
    <span className="pay-amount pay-amount--done">В процессе</span>
  ) : multiPayments ? (
    <span className="pay-amount-col">
      <span className="pay-amount">{formatMoney(group.total)}</span>
      <span className="pay-amount-caption">{pluralPayments(readyItems.length)}</span>
    </span>
  ) : (
    <span className="pay-amount">{formatMoney(group.total)}</span>
  )
  const cell = (
    <Cell
      textScale="M"
      verticalSpacing="compact"
      title={<span className="pay-title">{group.title}</span>}
      description={groupNote(group)}
      leftAccessory={<GroupIcon group={group} />}
      rightAccessory={rightAccessory}
    />
  )

  if (!onClick) return cell
  return (
    <button type="button" className="pay-row-btn" onClick={onClick}>
      {cell}
    </button>
  )
}
