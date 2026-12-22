import { useEffect, useState, type ComponentType, type ReactNode, type SVGProps } from 'react'
import { FormCell, IconButton, Radio } from '@pluginwoman/t-ds'
import { Cross } from '@pluginwoman/t-ds/icons/24/Stroked'
import { Button } from '@ds/components/Button'
import { ACCOUNTS, type Account, type AccountKind } from '@/data/accounts'
import cardIcon from './assets/account-card.svg'
import './AccountSelectModal.css'

// Вендорные декларации t-ds используют React 19, прототип собран на React 18.
const CloseButton = IconButton as ComponentType<
  Omit<Parameters<typeof IconButton>[0], 'icon'> & { icon: ReactNode }
>
const CloseIcon = Cross as ComponentType<SVGProps<SVGSVGElement>>
type FormCellSlots = 'children' | 'left' | 'right'
const AccountCell = FormCell as ComponentType<
  Omit<Parameters<typeof FormCell>[0], FormCellSlots> & Partial<Record<FormCellSlots, ReactNode>>
>
const AccountRadio = Radio as ComponentType<Parameters<typeof Radio>[0]>

/**
 * Аватар счёта из макета выбора способа оплаты.
 */
function AccountAvatar({ kind }: { kind: AccountKind }) {
  return (
    <span className={`asm-avatar asm-avatar--${kind}`} aria-hidden>
      {kind === 'card' && <img src={cardIcon} alt="" />}
    </span>
  )
}

/**
 * Модалка выбора счёта списания — шаг между «Уплатить» в дровере и результатом (макет
 * 1178-16236, фрейм «Выберите счёт»). Список счетов радиокнопками: первый предвыбран,
 * можно перевыбрать другой. По «Выбрать» отдаёт выбранный счёт наверх. Собрана на DS
 * `FormCell` + `Radio` + `Button`; шелл модалки — по образцу
 * `PaymentResultModal`.
 */
export default function AccountSelectModal({
  title = 'Выберите счёт',
  accounts = ACCOUNTS,
  submitLabel = 'Выбрать',
  notice,
  onSelect,
  onClose,
}: {
  title?: string
  accounts?: Account[]
  notice?: { title: string; text: string; continueLabel: string }
  submitLabel?: string
  /** Вызывается по «Выбрать» с id выбранного счёта. */
  onSelect: (accountId: string) => void
  onClose: () => void
}) {
  const [selected, setSelected] = useState(() => accounts[0]?.id ?? '')

  const [noticeAccepted, setNoticeAccepted] = useState(false)
  const showNotice = notice && !noticeAccepted
  const heading = showNotice ? notice.title : title

  // Esc закрывает; блокируем прокрутку фона (как в PaymentResultModal).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  return (
    <div className="asm-overlay" onClick={onClose}>
      <div
        className={showNotice ? 'asm asm--notice' : 'asm'}
        role="dialog"
        aria-modal="true"
        aria-label={heading}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="asm__header">
          <h2 className="asm__title">{heading}</h2>
          <CloseButton
            className="asm__close"
            variant="transparent"
            size="s"
            icon={<CloseIcon aria-hidden="true" />}
            ariaLabel="Закрыть"
            onClick={onClose}
          />
        </div>

        {showNotice ? <p className="asm__notice">{notice.text}</p> : <div className="asm__list" role="radiogroup" aria-label={title}>
          {accounts.map((a, index) => (
            <div key={a.id} onClick={() => setSelected(a.id)}>
              <AccountCell
                className="asm__row"
                variant={accounts.length === 1 ? 'single' : index === 0 ? 'stack-top' : index === accounts.length - 1 ? 'stack-bottom' : 'stack-middle'}
                title={a.title}
                description={a.subtitle}
                left={<AccountAvatar kind={a.kind} />}
                right={
                  <AccountRadio
                    label={`${a.title}, ${a.subtitle}`}
                    isSelected={selected === a.id}
                    onChange={() => setSelected(a.id)}
                  />
                }
              />
            </div>
          ))}
        </div>}

        <div className="asm__footer">
          <Button
            className="asm__btn"
            visualVariant="Primary"
            onClick={() => {
              if (showNotice) setNoticeAccepted(true)
              else if (selected) onSelect(selected)
            }}
          >
            {showNotice ? notice.continueLabel : submitLabel}
          </Button>
        </div>
      </div>
    </div>
  )
}
