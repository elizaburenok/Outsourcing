/**
 * Данные сценария «Кейс 2» Главной ОБ для аутсорса — под макет Figma 210-28862.
 * Самодостаточный модуль, отдельный от `august.ts`: сценарии «Есть просрочка»/«Всё
 * хорошо» живут своим «сегодня» (24 августа) и данные `AUGUST_PAYMENTS` трогать нельзя.
 *
 * «Сегодня» этого сценария — октябрь 2026 (условно середина месяца). Клиент — ООО на
 * УСН «Доходы» 6% + НДС (доход прошлого года превысил порог освобождения 20 млн ₽,
 * для квартального примера выбрана ставка НДС 5%),
 * есть сотрудники. У клиента одновременно
 * есть готовые к уплате платежи и накопившаяся задолженность.
 *
 * Три группы с полным набором примеров и разными статусами:
 *  - «Налог по УСН»: задолженность за полугодие и готовый платёж за III квартал.
 *  - «НДС»: задолженность за прошлый квартал и готовая доля текущего квартала.
 *  - «Сотрудники»: выплаты людям, НДФЛ, страховые взносы и травматизм в отдельных табах.
 * Суммы и сроки номинальные, для демонстрации интерфейса.
 */

import type { AugustPayment } from '@/data/august'

/**
 * Платежи по УСН. НДФЛ, страховые взносы и травматизм — в группе сотрудников.
 */
export const CASE2_TAXES: AugustPayment[] = [
  {
    id: 'c2-usn-q2',
    title: 'Налог по УСН за полугодие',
    category: 'usn',
    amount: 18400,
    viaEnp: true,
    state: 'overdue',
    dueLabel: '28 июля',
  },
  {
    id: 'c2-usn-q3',
    title: 'Налог по УСН за III квартал',
    category: 'usn',
    amount: 42600,
    viaEnp: true,
    state: 'due',
    dueLabel: '28 октября',
  },
]

/**
 * Долг за прошлый квартал и все три платежа текущего: ближайший готов к уплате,
 * следующие два храним в модели, но не показываем в списке текущих платежей.
 */
export const CASE2_NDS: AugustPayment[] = [
  {
    id: 'c2-nds-q2-3',
    title: '3-й платёж за II квартал',
    category: 'nds',
    amount: 32000,
    vatRate: 5,
    viaEnp: true,
    state: 'overdue',
    dueLabel: '28 сентября',
  },
  {
    id: 'c2-nds-q3-1',
    title: '1-й платёж за III квартал',
    category: 'nds',
    amount: 163099,
    vatRate: 5,
    viaEnp: true,
    state: 'due',
    dueLabel: '28 октября',
  },
  {
    id: 'c2-nds-q3-2',
    title: '2-й платёж за III квартал',
    category: 'nds',
    amount: 163099,
    vatRate: 5,
    viaEnp: true,
    state: 'process',
    payFromLabel: '1 ноября',
    dueLabel: '30 ноября',
  },
  {
    id: 'c2-nds-q3-3',
    title: '3-й платёж за III квартал',
    category: 'nds',
    amount: 163099,
    vatRate: 5,
    viaEnp: true,
    state: 'process',
    payFromLabel: '1 декабря',
    dueLabel: '28 декабря',
  },
]

const dayMonth = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', timeZone: 'UTC' })
function deadline(dueDate: string) {
  return { dueDate, dueLabel: dayMonth.format(new Date(dueDate)) }
}

/**
 * Выплаты сотрудникам, НДФЛ, страховые взносы и травматизм.
 */
export const CASE2_EMPLOYEES: AugustPayment[] = [
  {
    id: 'c2-vznos-aug',
    title: 'Страховые взносы за сотрудников за август',
    category: 'vznos',
    amount: 6000,
    viaEnp: true,
    state: 'overdue',
    ...deadline('2026-09-28'),
  },
  {
    id: 'c2-vznos-sep',
    title: 'Страховые взносы за сотрудников за сентябрь',
    category: 'vznos',
    amount: 6000,
    viaEnp: true,
    state: 'due',
    ...deadline('2026-10-28'),
  },
  {
    id: 'c2-ndfl-sep',
    title: 'НДФЛ за 23–30 сентября',
    category: 'ndfl',
    amount: 3900,
    viaEnp: true,
    state: 'overdue',
    ...deadline('2026-10-05'),
  },
  {
    id: 'c2-salary-sep',
    title: 'Зарплата за сентябрь',
    category: 'salary',
    amount: 42000,
    employeePayment: { kind: 'salary', recipient: 'Носковец О.Н.' },
    viaEnp: false,
    state: 'overdue',
    ...deadline('2026-10-10'),
  },
  {
    id: 'c2-termination-oct',
    title: 'Расчёт при увольнении',
    category: 'salary',
    amount: 35400,
    employeePayment: { kind: 'termination', recipient: 'Смирнов Д.О.' },
    viaEnp: false,
    state: 'overdue',
    ...deadline('2026-10-15'),
  },
  {
    id: 'c2-salary-oct-advance',
    title: 'Аванс за октябрь',
    category: 'salary',
    amount: 20000,
    employeePayment: { kind: 'advance', recipient: 'Носковец О.Н.' },
    viaEnp: false,
    state: 'due',
    ...deadline('2026-10-25'),
  },
  {
    id: 'c2-one-off-oct',
    title: 'Разовая выплата',
    category: 'salary',
    amount: 10000,
    employeePayment: { kind: 'one-off', recipient: 'Петрова А.А.' },
    viaEnp: false,
    state: 'due',
    ...deadline('2026-10-26'),
  },
  {
    id: 'c2-vacation-oct',
    title: 'Отпускные',
    category: 'salary',
    amount: 28000,
    employeePayment: { kind: 'vacation', recipient: 'Петрова А.А.' },
    viaEnp: false,
    state: 'due',
    ...deadline('2026-10-23'),
  },
  {
    id: 'c2-sick-leave-oct',
    title: 'Больничные',
    category: 'salary',
    amount: 5600,
    employeePayment: { kind: 'sick-leave', recipient: 'Сергеев А.И.' },
    viaEnp: false,
    state: 'due',
    ...deadline('2026-10-25'),
  },
  {
    id: 'c2-ndfl-oct',
    title: 'НДФЛ за 1–22 октября',
    category: 'ndfl',
    amount: 6828,
    viaEnp: true,
    state: 'due',
    ...deadline('2026-10-28'),
  },
  {
    id: 'c2-travma-sep',
    title: 'Взносы на травматизм за сентябрь',
    category: 'travma',
    amount: 200,
    viaEnp: false,
    state: 'overdue',
    ...deadline('2026-10-15'),
  },
]

/**
 * Следующий налог по УСН (IV квартал) — предварительный расчёт, который встаёт на место
 * уплаченного платежа III квартала (макет 1178-16236, экран «По УСН всё уплачено»). Пока
 * квартал не закрыт, сумма не посчитана (0 ₽) и окно оплаты впереди — строка показывает
 * «Пока рано» с датами окна, а виджет суммы подписывает, что общая сумма примерная.
 */
export const CASE2_TAXES_UPCOMING: AugustPayment = {
  id: 'c2-usn-q4',
  title: 'Налог по УСН за IV квартал',
  category: 'usn',
  amount: 0,
  viaEnp: true,
  state: 'process',
  payFromLabel: '20 по 28 апреля',
  dueLabel: '28 апреля',
}

/** Платежи Кейса 2, которые можно уплатить (для страницы уплаты и вкладки «Выполнено»). */
export const CASE2_PAYABLES: AugustPayment[] = [...CASE2_TAXES, ...CASE2_NDS, ...CASE2_EMPLOYEES]

/**
 * Набор данных одного кейса Главной ОБ (одинаковая раскладка «три группы», разные месяцы
 * налогового календаря). `Case2View` и виджет суммы работают с любым таким набором —
 * это позволяет держать несколько кейсов (октябрь, декабрь…) на одном экране-макете.
 */
export type ObCaseData = {
  taxpayer?: 'ip'
  taxes: AugustPayment[]
  nds: AugustPayment[]
  employees: AugustPayment[]
  /** Всё, что можно уплатить (для страницы уплаты и вкладки «Выполнено»). */
  payables: AugustPayment[]
  /** Следующий налог домена «Налоги и взносы», который показывается после уплаты текущего
   *  (предварительный расчёт, «Пока рано»). Нет — строка просто становится «Оплачено». */
  taxesUpcoming?: AugustPayment
  /** Метка текущего периода для таба «Выполнено» (напр. «Октябрь»). */
  historyLabel: string
}

/** Кейс 2 — октябрь: ООО на УСН + НДС, готовые платежи и задолженность. */
export const CASE2: ObCaseData = {
  taxes: CASE2_TAXES,
  nds: CASE2_NDS,
  employees: CASE2_EMPLOYEES,
  payables: CASE2_PAYABLES,
  historyLabel: 'Октябрь',
}

/**
 * Сколько задач у бухгалтера «в работе» — для блока «Задачи» на Главной. Плейсхолдер из
 * макета; при необходимости подменяется на реальный счётчик `countPreparing(REPORTS)`
 * из `@/data/reports`.
 */
export const TASKS_IN_PROGRESS = 5
