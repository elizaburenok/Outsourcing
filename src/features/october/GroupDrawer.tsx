import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Drawer, DrawerHeader, DrawerFooter } from '@ds/components/Drawer'
import { Tabs } from '@ds/components/Tabs'
import { Chip } from '@ds/components/Chip'
import { ContextualNotification } from '@ds/components/ContextualNotification'
import { formatMoney } from '@/lib/format'
import { payTo, ROUTES } from '@/routes'
import { usePayments } from '@/state/PaymentsProvider'
import type { AugustPayment, PayCategory } from '@/data/august'
import PaymentRow from '@/features/august/PaymentRow'
import { canPayTogether, isCurrentPayment } from '@/features/payments/paymentPolicy'
import PaymentResultModal from '@/features/payment/PaymentResultModal'
import AccountSelectModal from '@/features/payment/AccountSelectModal'
import './GroupDrawer.css'

type DrawerTab = 'topay' | 'done'

type BatchResult = { title: string; amount: number; hasCorrection: boolean }

const EMPLOYEE_FILTERS: { id: string; label: string; categories: PayCategory[] }[] = [
  { id: 'salary', label: 'Зарплата', categories: ['salary'] },
  { id: 'ndfl', label: 'НДФЛ', categories: ['ndfl'] },
  { id: 'vznos', label: 'Взносы', categories: ['vznos', 'travma'] },
]

/** Короткое имя раздела для шапки дровера — вместо полного названия платежа. */
const DOMAIN_LABEL: Record<PayCategory, string> = {
  usn: 'Налог по УСН',
  nds: 'НДС',
  ndfl: 'Налоги и взносы',
  travma: 'Налоги и взносы',
  salary: 'Сотрудники',
  vznos: 'Налоги и взносы',
  property: 'Налоги',
  transport: 'Налоги',
  ipfixed: 'Налоги',
  ipextra: 'Налоги',
}

/** Если все платежи из одного раздела — его короткое имя, иначе (смешанная группа,
 *  напр. «N просрочено») undefined и в шапке остаётся переданный `title`. */
function singleDomainLabel(items: AugustPayment[]): string | undefined {
  if (items.length === 0) return undefined
  const first = DOMAIN_LABEL[items[0].category]
  return items.every((p) => DOMAIN_LABEL[p.category] === first) ? first : undefined
}

/**
 * Дровер раздела справа — обобщение OverdueDrawer. Открывается по клику на доменную
 * карточку (Налоги и взносы, НДС, Сотрудники) и всегда содержит два таба (макет
 * 1112-12994): «К уплате» — открытые платежи домена (сумма под заголовком, кликабельные
 * строки ведут на уплату, в футере «Уплатить»), и «Выполнено» — уже закрытые платежи
 * этого раздела за текущий период (некликабельные, со статусом «Оплачено»). Собран на DS
 * `Drawer`/`Tabs`/`DrawerFooter`.
 *
 * Будущие доли платежей скрыты. Сумма раздела и действие «Уплатить» зависят от текущих
 * платежам с учётом выбранного фильтра. Выплаты людям подтверждаются по одной.
 */
export default function GroupDrawer({
  open,
  title,
  items,
  doneItems = [],
  employeeList = false,
  onClose,
}: {
  open: boolean
  title: string
  items: AugustPayment[]
  /** Закрытые платежи раздела для таба «Выполнено» (пусто → таб показывает заглушку). */
  doneItems?: AugustPayment[]
  employeeList?: boolean
  onClose: () => void
}) {
  const navigate = useNavigate()
  const { markPaid, isPaid } = usePayments()
  const [showAccounts, setShowAccounts] = useState(false)
  const [result, setResult] = useState<BatchResult | null>(null)
  const [tab, setTab] = useState<DrawerTab>(() => items.length === 0 && doneItems.length > 0 ? 'done' : 'topay')
  const [selectedFilter, setSelectedFilter] = useState(() => title === 'Сотрудники' ? 'salary' : 'all')
  const isEmployeeGroup = title === 'Сотрудники'
  const filters = isEmployeeGroup && !employeeList ? EMPLOYEE_FILTERS : []
  const activeEmployeeFilter = filters.find(({ id }) => id === selectedFilter) ?? filters[0]
  const activeFilter = activeEmployeeFilter?.id ?? 'all'
  const currentItems = items.filter((p) => isCurrentPayment(p) && (!employeeList || !isPaid(p.id)))
  const visibleItems = activeEmployeeFilter
    ? currentItems.filter((payment) => activeEmployeeFilter.categories.includes(payment.category))
    : currentItems

  // `hasEstimate` — есть ли у платежа известная сумма (предварительная либо твёрдая).
  const hasEstimate = (p: AugustPayment) =>
    p.state !== 'process' || p.preliminary || !!p.payFromLabel
  // Что можно платить сейчас, а что ещё нет («в расчёте» / «по графику»).
  const readyItems = visibleItems.filter((p) => p.state === 'due' || p.state === 'overdue')
  const payable = employeeList
    ? readyItems.filter((p) => p.category === 'ndfl' || p.category === 'vznos' || p.category === 'travma')
    : readyItems
  const canPayAll = canPayTogether(payable)
  const correctionItem = items.find((p) => p.id.startsWith('usn-correction-') && p.id !== 'usn-correction-original')
  const payableTotal = payable.reduce((sum, p) => sum + p.amount, 0)

  // В шапке — короткое имя раздела (Налог по УСН / НДС / Сотрудники), а не полное
  // название платежа. Для смешанных групп («N просрочено») остаётся переданный title.
  const header = title === 'Налоги' || title === 'Налоги и взносы' || isEmployeeGroup ? title : singleDomainLabel(items) ?? title
  // Платить ещё нечего (всё в расчёте, суммы предварительные) — вместо «Осталось
  // уплатить» подписываем, что это прикидка и время платить не пришло.
  const notReady = visibleItems.length > 0 && readyItems.length === 0
  // «Осталось уплатить» — только то, что реально пора платить. Если платить нечего
  // вовсе, показываем прикидку по известным суммам (сценарии «Всё хорошо» на Главной).
  const uncalculated = notReady && !visibleItems.some(hasEstimate)
  const total = notReady
    ? visibleItems.filter(hasEstimate).reduce((sum, p) => sum + p.amount, 0)
    : readyItems.reduce((sum, p) => sum + p.amount, 0)

  if (!open) return null

  // «Уплатить» из дровера ведёт не сразу к результату, а к выбору счёта списания
  // (макет 1178-16236): сперва модалка со счётами, и только по «Выбрать» платёж уходит
  // и показывается результат.
  function payAll() {
    if (!canPayAll) return
    setShowAccounts(true)
  }

  // Счёт выбран в модалке — списываем и показываем результат. `_accountId` пока не
  // влияет на данные прототипа (счёт условный), но флоу проходит через выбор.
  function confirmAccount(_accountId: string) {
    if (!canPayAll) return
    setResult({
      title: employeeList ? 'Платежи отправлены!' : activeFilter === 'all' ? 'Всё уплачено!' : payable.length === 1 ? 'Платёж уплачен!' : 'Платежи уплачены!',
      amount: payableTotal,
      hasCorrection: payable.some((p) => p.id.startsWith('usn-correction-')),
    })
    payable.forEach((p) => markPaid(p.id))
    setShowAccounts(false)
  }

  function finishResult() {
    setResult(null)
    if (employeeList) return
    onClose()
    if (result?.hasCorrection)
      navigate(`${ROUTES.home}?usnDone=1`)
  }

  /**
   * Строка текущего платежа. Формирующийся единый НДС можно открыть для просмотра.
   */
  const row = (p: AugustPayment) => (
    <div key={p.id} className="gd__row">
      <PaymentRow
        payment={p}
        edgePadding="off"
        verticalSpacing="none"
        amountCaption={p.quarterlyDraft ? 'В процессе' : undefined}
        onClick={
          p.state === 'process' && !p.quarterlyDraft
            ? undefined
            : () => {
                onClose()
                navigate(payTo(p.id))
              }
        }
      />
    </div>
  )

  /** Только текущие платежи; будущие доли не участвуют ни в списке, ни в уплате. */
  function toPayList() {
    if (visibleItems.length === 0)
      return <p className="gd__empty">Пока нет платежей к уплате.</p>
    return <div className="gd__list">{visibleItems.map(row)}</div>
  }

  /** Содержимое «Выполнено» — закрытые платежи раздела (некликабельные, статус «Оплачено»). */
  function doneList() {
    if (doneItems.length === 0)
      return <p className="gd__empty">Пока нет выполненных платежей.</p>
    return (
      <div className="gd__list">
        {doneItems.map((p) => (
          <div key={p.id} className="gd__row">
            <PaymentRow payment={p} edgePadding="off" verticalSpacing="none" completedLayout />
          </div>
        ))}
      </div>
    )
  }

  return (
    <>
      <Drawer open={open} onClose={showAccounts || result ? undefined : onClose} side="right" aria-label={title} className="gd__panel">
        <DrawerHeader onClose={onClose}>{header}</DrawerHeader>

        <div className="gd__total">
          <span className="gd__total-amount">{uncalculated ? 'В расчёте' : formatMoney(total)}</span>
          {!correctionItem && <span className="gd__total-label">
            Осталось уплатить
          </span>}
        </div>

        <div className="gd__tabs">
          <Tabs
            items={[
              { id: 'topay', label: <><span className="gd__tab-desktop">К уплате</span><span className="gd__tab-mobile">В процессе</span></> },
              { id: 'done', label: 'Выполнено' },
            ]}
            value={tab}
            onChange={(id) => setTab(id as DrawerTab)}
          />
        </div>

        {tab === 'topay' && filters.length > 0 && currentItems.length > 0 && (
          <div className="gd__filters" role="group" aria-label="Вид платежа за сотрудников">
            {filters.map((filter) => (
              <Chip
                key={filter.id}
                chipType="Tab"
                size="xs"
                color="dark"
                isSelected={activeFilter === filter.id}
                aria-pressed={activeFilter === filter.id}
                onClick={() => setSelectedFilter(filter.id)}
              >
                {filter.label}
              </Chip>
            ))}
          </div>
        )}

        <div className="gd__body">{tab === 'topay' ? <>
          {toPayList()}
          {correctionItem && <ContextualNotification
            className="gd__correction-notice"
            tone="brand"
            compact
            icon={<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8.25 3.5a2 2 0 0 1 3.5 0l6.3 11.4a2 2 0 0 1-1.75 3H3.7a2 2 0 0 1-1.75-3L8.25 3.5Z" fill="currentColor" /><path d="M10 7v4.6" stroke="white" strokeWidth="1.8" strokeLinecap="round" /><circle cx="10" cy="14.4" r="1" fill="white" /></svg>}
            title={correctionItem.state === 'overdue'
              ? 'Уплатите налог и пени как можно быстрее'
              : 'Важно уплатить налог вовремя, чтобы избежать пени'}
          />}
        </> : doneList()}</div>

        {tab === 'topay' && canPayAll && (
          <DrawerFooter className="gd__footer" description={employeeList ? 'Сможем уплатить только НДФЛ и взносы' : undefined} type="1 Button" primaryAction={{ label: 'Уплатить', onClick: payAll }} />
        )}
      </Drawer>

      {showAccounts && (
        <AccountSelectModal
          title={employeeList ? 'Выберите счёт или карту' : undefined}
          notice={employeeList ? {
            title: 'Уплатим только НДФЛ и\u00a0взносы',
            text: `Сумма к уплате — ${formatMoney(payableTotal)}. Выплаты сотрудникам останутся в списке.`,
            continueLabel: 'Выбрать способ оплаты',
          } : undefined}
          onSelect={confirmAccount}
          onClose={() => setShowAccounts(false)}
        />
      )}

      {result && (
        <PaymentResultModal title={result.title} onDone={finishResult}>
          <p>Отправили платёж {formatMoney(result.amount)}.</p>
          <p>Информация по платежу появится в ленте событий в течение 5 минут.</p>
        </PaymentResultModal>
      )}
    </>
  )
}
