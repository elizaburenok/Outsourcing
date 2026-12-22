import { useEffect, useState, type ReactNode } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ClipboardList, ChevronDown, Calculator, Pencil } from 'lucide-react'
import NavigationBar from '@ds/components/NavigationBar'
import { Button } from '@ds/components/Button'
import { HeaderButton } from '@ds/components/HeaderButton'
import { Cell } from '@ds/components/Cell'
import PageShell from '@/components/PageShell/PageShell'
import Card from '@/components/ui/Card'
import { ROUTES } from '@/routes'
import { formatMoney } from '@/lib/format'
import { getCalcBreakdown, getPayableById } from '@/data/payment'
import { getVatCalculation } from '@/data/vat'
import { getUsnCorrection, estimatedPenalty } from '@/data/usnCorrection'
import { useScenario } from '@/state/ScenarioProvider'
import { usePayments } from '@/state/PaymentsProvider'
import TaxCalcDrawer from './TaxCalcDrawer'
import PaymentResultModal from './PaymentResultModal'
import './TaxPaymentPage.css'

/** Строка-навигатор (карточка с заголовком/описанием и правой иконкой). */
function NavTile({
  title,
  description,
  icon,
  onClick,
}: {
  title: string
  description: string
  icon: ReactNode
  onClick: () => void
}) {
  return (
    <Card className="tpp-tile" role="button" tabIndex={0} onClick={onClick}>
      <Cell
        textScale="M"
        verticalSpacing="none"
        edgePadding="off"
        title={<span className="tpp-tile__title">{title}</span>}
        description={<span className="tpp-tile__desc">{description}</span>}
        rightAccessory={<span className="tpp-tile__icon">{icon}</span>}
      />
    </Card>
  )
}

/**
 * Страница уплаты налога (дизайн из «Пульса» / Figma, пересобран на DS). Открывается
 * по клику на налог с Главной. Кнопка «Уплатить» помечает платёж оплаченным и
 * показывает результат флоу; после «Готово» платёж уходит во вкладку «Выполнено».
 * «Расчёт налогов» (дровер) — для всех налогов и взносов, кроме зарплаты директора.
 */
export default function TaxPaymentPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const { markPaid, isPaid } = usePayments()
  const { scenario } = useScenario()
  const payable = getPayableById(id)
  const payoutUnavailable = scenario === 'case2' && payable?.category === 'salary'

  const [showCalc, setShowCalc] = useState(() => new URLSearchParams(window.location.search).has('usnPeriod'))
  const [showResult, setShowResult] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  // Неизвестный платёж — возвращаемся на Главную.
  useEffect(() => {
    if (!payable) navigate(ROUTES.home, { replace: true })
  }, [id, payable, navigate])

  // Автоскрытие тоста.
  useEffect(() => {
    if (!toast) return
    const t = window.setTimeout(() => setToast(null), 1800)
    return () => window.clearTimeout(t)
  }, [toast])

  if (!payable) return null
  const vat = getVatCalculation(payable)
  const correction = getUsnCorrection(payable.id)
  const showCalculation = payable.hasCalc && !!(vat || correction || getCalcBreakdown(payable)) && (!correction || correction.paid)
  const paid = isPaid(payable.id) || !!correction?.paid
  const isEmployeePayment = !!payable.employeePayment
  const overdue = !paid && (payable.state === 'overdue' || !!correction?.overdue || vat?.penalty !== undefined)
  const amount = payable.amount

  function goHome() {
    navigate(correction && paid ? `${ROUTES.home}?usnDone=1` : ROUTES.home)
  }

  function pay() {
    if (!payable || payoutUnavailable || paid || payable.state === 'process') return
    markPaid(payable!.id)
    setShowResult(true)
  }

  function markAlreadyPaid() {
    markPaid(payable!.id)
    navigate(correction ? `${ROUTES.home}?usnDone=1` : ROUTES.home)
  }

  return (
    <PageShell
      aside={
        <NavigationBar
          className={correction && !correction.paid ? 'tpp__correction-nav' : undefined}
          hasBackButton
          onBackClick={goHome}
          hasTextBlock
          hasRootLink
          rootLinkText="Онлайн-бухгалтерия"
          onRootLinkClick={goHome}
          title={correction && !correction.paid ? correction.payment.title : payable.title}
          subtitle={correction && !correction.paid ? undefined : payable.subtitle}
        />
      }
    >
      <div className="tpp">
        <header className="tpp__header">
          <p className="tpp__amount">{formatMoney(amount)}</p>
          {payable.quarterlyDraft ? <p className="tpp__due">Октябрь–ноябрь</p> : payable.dueLabel && <p className={`tpp__due${overdue ? ' tpp__due--overdue' : ''}`}>{paid ? isEmployeePayment ? 'Выплачено' : `Уплачено${correction ? ` ${correction.payment.paidLabel ?? 'сегодня'}` : ''}` : overdue ? `Просрочено ${payable.dueLabel}` : `До ${payable.dueLabel}`}</p>}
        </header>

        {correction?.overdue && !paid && <p className="tpp__overdue-note">Срок уплаты вышел — налоговая может начислить пени</p>}

        {!vat && !correction && !isEmployeePayment && <HeaderButton
          className="tpp__change-amount-btn"
          visualVariant="Secondary"
          icon={<Pencil size={20} strokeWidth={1.75} />}
          onClick={() => setToast('Изменение суммы появится позже')}
        >
          Изменить сумму
        </HeaderButton>}

        {isEmployeePayment && <p className="tpp__overdue-note">
          {payoutUnavailable ? 'Выплата здесь недоступна' : 'Проверьте получателя и сумму. Эта выплата подтверждается отдельно от налогов и взносов.'}
        </p>}

        {correction && <div className="tpp__vat-summary">
          <div className="tpp__vat-copy">
            <p>{paid ? 'После уточнения расчёта УСН понадобилась доплата. Вы её уплатили.' : 'После уточнения расчёта УСН оказалось, что для уплаты налога нужна доплата. Уплатите как можно быстрее, за каждый просроченный день начисляются пени.'}</p>
            {correction.overdue && <div className="tpp__correction-penalty"><span>Начисленные пени</span><strong>{formatMoney(estimatedPenalty)}</strong></div>}
          </div>
        </div>}

        {vat && (
          <div className="tpp__vat-summary">
            <div className="tpp__vat-copy">
              {payable.quarterlyDraft ? (
                <p>Бухгалтер ещё уточняет НДС за {vat.quarter} квартал. Пока показываем общую предварительную сумму платежа за квартал.</p>
              ) : vat.penalty !== undefined ? (
                <>
                  <p>При сверке мы нашли продажи и покупку за III квартал, которые пропустили в расчёте. Мы учли документы и пересчитали НДС.</p>
                  <p>К доплате {formatMoney(vat.tax)}. За просрочку начислены пени {formatMoney(vat.penalty)}.</p>
                </>
              ) : vat.tax === 0 ? (
                <>
                  <p>В этом квартале исчисленный НДС отсутствует: налог к уплате — 0 ₽, платёж формироваться не будет.</p>
                  <p>Входной НДС {formatMoney(vat.deductionsVat)} по покупкам принят к вычету и переносится на следующий квартал (ст. 171 НК РФ).</p>
                </>
              ) : (
                <>
                  <p>Вы можете изменить сумму и уплатить весь НДС сразу — налоговая будет ежемесячно списывать с ЕНС по 1/3 от общей суммы налога.</p>
                  <p>Предлагаем распределить налоговую нагрузку и платить частями строго в нужные сроки: {formatMoney(vat.installments[0])} до 28 {vat.months[0]}, {formatMoney(vat.installments[1])} до 28 {vat.months[1]} и {formatMoney(vat.installments[2])} до 28 {vat.months[2]}.</p>
                </>
              )}
            </div>
            <div className="tpp__vat-total">
              <span>{payable.quarterlyDraft ? `Предварительно за ${vat.quarter} квартал` : vat.penalty !== undefined ? 'Всего с пенями' : `Всего НДС за ${vat.quarter} квартал`}</span>
              <strong>{formatMoney(payable.quarterlyDraft ? amount : vat.tax + (vat.penalty ?? 0))}</strong>
            </div>
          </div>
        )}

        <div className="tpp__navigators">
          {showCalculation && (
            <NavTile
              title={vat || correction ? 'Расчёт налога' : 'Расчёт налогов'}
              description="Почему такая сумма?"
              icon={<Calculator size={22} strokeWidth={1.75} />}
              onClick={() => setShowCalc(true)}
            />
          )}
          <NavTile
            title={isEmployeePayment ? 'Получатель выплаты' : 'Реквизиты получателя'}
            description={payable.requisites}
            icon={<ClipboardList size={22} strokeWidth={1.75} />}
            onClick={() => setToast('Реквизиты скопированы')}
          />
        </div>

        {!payable.quarterlyDraft && !paid && !payoutUnavailable && <button
          type="button"
          className="tpp__account"
          onClick={() => setToast('Выбор счёта недоступен в прототипе')}
        >
          <span className="tpp__account-text">
            <span className="tpp__account-label">Со счёта</span>
            <span className="tpp__account-value">{payable.account}</span>
          </span>
          <ChevronDown size={18} strokeWidth={2} className="tpp__account-chevron" />
        </button>}
      </div>

      <div className="tpp__footer">
        {!payable.quarterlyDraft && !paid && !payoutUnavailable && <>
        <Button
          className="tpp__footer-btn"
          visualVariant="Secondary"
          onClick={markAlreadyPaid}
        >
          {isEmployeePayment ? 'Уже выплачено' : 'Уже уплачено'}
        </Button>
        <Button className="tpp__footer-btn" visualVariant="Primary" onClick={pay} disabled={paid || payable.state === 'process'}>
          {payable.state === 'process' ? 'Пока рано платить' : isEmployeePayment ? 'Выплатить' : 'Уплатить'}
        </Button>
        </>}
        {payable.quarterlyDraft && <Button className="tpp__footer-btn" visualVariant="Primary" disabled>Платёж ещё формируется</Button>}
      </div>

      {showCalculation && (
        <TaxCalcDrawer
          payable={payable}
          open={showCalc}
          onClose={() => setShowCalc(false)}
        />
      )}

      {showResult && (
        <PaymentResultModal title={correction ? 'Доплата по УСН уплачена!' : payable.paidTitle} onDone={goHome}>
          <p>{isEmployeePayment ? `Отправили выплату ${formatMoney(amount)}. Получатель — ${payable.requisites}` : `Отправили платёж ${formatMoney(amount)}.`}</p>
          <p>Информация по платежу появится в ленте событий в течение 5 минут.</p>
        </PaymentResultModal>
      )}

      {toast && <div className="tpp__toast">{toast}</div>}
    </PageShell>
  )
}
