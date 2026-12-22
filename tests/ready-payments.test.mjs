import assert from 'node:assert/strict'
import test from 'node:test'
import { CASE2 } from '../src/data/case2.ts'
import { canPayTogether, isCurrentPayment } from '../src/features/payments/paymentPolicy.ts'
import { getVatCalculation } from '../src/data/vat.ts'

test('НДФЛ, страховые взносы и травматизм входят в сотрудников без потерь и повторов', () => {
  const grouped = [...CASE2.taxes, ...CASE2.nds, ...CASE2.employees]
  assert.equal(new Set(grouped.map(({ id }) => id)).size, grouped.length)
  assert.deepEqual(new Set(grouped.map(({ id }) => id)), new Set(CASE2.payables.map(({ id }) => id)))
  assert.ok(CASE2.taxes.every(({ category }) => category !== 'salary' && category !== 'nds'))
  assert.ok(CASE2.taxes.every(({ category }) => category !== 'property' && category !== 'transport'))
  assert.ok(CASE2.nds.every(({ category }) => category === 'nds'))
  assert.ok(CASE2.employees.every(({ category }) => ['salary', 'ndfl', 'vznos', 'travma'].includes(category)))
  assert.ok(CASE2.employees.filter(({ category }) => category === 'salary').every(({ viaEnp, employeePayment }) =>
    !viaEnp && employeePayment?.recipient,
  ))
  for (const category of ['ndfl', 'vznos', 'travma']) {
    assert.ok(!CASE2.taxes.some((payment) => payment.category === category))
    assert.ok(CASE2.employees.some((payment) => payment.category === category))
  }
  assert.equal(CASE2.taxes.reduce((sum, p) => sum + p.amount, 0), 61000)
  assert.equal(CASE2.employees.reduce((sum, p) => sum + p.amount, 0), 163928)
})

test('в сотрудниках представлены шесть поддерживаемых видов выплат', () => {
  assert.deepEqual(new Set(CASE2.employees.filter(({ category }) => category === 'salary').map(({ employeePayment }) => employeePayment.kind)),
    new Set(['salary', 'advance', 'one-off', 'vacation', 'sick-leave', 'termination']))
})

test('в каждой группе есть просроченные и текущие платежи', () => {
  for (const group of [CASE2.taxes, CASE2.nds, CASE2.employees]) {
    assert.ok(group.some(({ state }) => state === 'overdue'))
    assert.ok(group.some(({ state }) => state === 'due'))
  }
})

test('будущие доли НДС остаются в модели, но скрыты из текущего списка и недоступны для уплаты', () => {
  const quarter = CASE2.nds.filter(({ id }) => id.startsWith('c2-nds-q3-'))
  assert.equal(quarter.length, 3)
  assert.deepEqual(quarter.map(({ state }) => state), ['due', 'process', 'process'])
  assert.deepEqual(CASE2.nds.filter(isCurrentPayment).map(({ id }) => id), ['c2-nds-q2-3', 'c2-nds-q3-1'])
  assert.ok(!canPayTogether(quarter))
  assert.ok(canPayTogether(CASE2.nds.filter(({ state }) => state !== 'process')))
})

test('формирующийся единый НДС доступен в отдельном сценарии', () => {
  assert.ok(isCurrentPayment({ state: 'process', quarterlyDraft: true }))
  assert.ok(!isCurrentPayment({ state: 'process' }))
  assert.ok(!isCurrentPayment({ state: 'paid' }))
})

test('налоги за сотрудников можно уплатить отдельно от зарплатных выплат', () => {
  assert.ok(canPayTogether(CASE2.taxes))
  assert.ok(!canPayTogether(CASE2.employees))
  for (const payment of CASE2.employees.filter(({ category }) => category === 'salary')) {
    assert.ok(!canPayTogether([payment]))
    assert.ok(!canPayTogether([...CASE2.taxes, payment]))
  }
  for (const category of ['ndfl', 'vznos', 'travma']) {
    assert.ok(canPayTogether(CASE2.employees.filter((payment) => payment.category === category)))
  }
  assert.ok(!canPayTogether([]))
  assert.ok(!canPayTogether([{ category: 'usn', state: 'paid' }]))
})

test('суммы долей НДС соответствуют расчёту своего квартала', () => {
  for (const payment of CASE2.nds) {
    const calculation = getVatCalculation(payment)
    assert.ok(calculation)
    const installment = Number(payment.id.match(/-(\d)$/)[1])
    assert.equal(payment.amount, calculation.installments[installment - 1])
  }
})
