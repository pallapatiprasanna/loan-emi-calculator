import React, { useState } from 'react'
import { calculateEMI, validateLoan } from '../utils/emiCalculator.js'
import './EMICalculator.css'

const emptyFields = { amount: '', rate: '', tenure: '' }
const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})
const number = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 })

function LoanField({ id, label, symbol, placeholder, value, error, onChange }) {
  return (
    <div className="field">
      <label htmlFor={id}>
        {label} <span className="required" aria-hidden="true">*</span>
      </label>
      <div className={`input-wrap ${error ? 'invalid' : ''}`}>
        <span className="input-symbol" aria-hidden="true">{symbol}</span>
        <input
          id={id}
          name={id}
          type="number"
          inputMode="decimal"
          min={id === 'rate' ? '0' : '0.0000001'}
          step={id === 'tenure' ? '1' : 'any'}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          aria-required="true"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
        />
      </div>
      {error && (
        <p className="field-error" id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export default function EMICalculator() {
  const [fields, setFields] = useState(emptyFields)
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)
  const [calculationError, setCalculationError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setFields((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
    setResult(null)
    setCalculationError('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateLoan(fields)
    setErrors(nextErrors)
    setResult(null)
    setCalculationError('')
    if (Object.keys(nextErrors).length > 0) {
      return
    }

    try {
      const calculation = calculateEMI(
        Number(fields.amount),
        Number(fields.rate),
        Number(fields.tenure),
      )
      setResult(calculation)
    } catch (error) {
      setCalculationError(error.message)
    }
  }

  function handleReset() {
    setFields(emptyFields)
    setErrors({})
    setResult(null)
    setCalculationError('')
  }

  const years = result && result.months % 12 === 0
    ? ` (${number.format(result.months / 12)} ${result.months === 12 ? 'year' : 'years'})`
    : ''

  return (
    <section className="calculator" aria-labelledby="page-title">
      <header className="calculator-header">
        <h1 id="page-title">
          <span className="title-icon" aria-hidden="true">▦</span>
          Loan EMI Calculator
        </h1>
        <p>Calculate your monthly EMI and total interest for a loan</p>
      </header>

      <div className="calculator-body">
        <form className="loan-form" onSubmit={handleSubmit} noValidate>
          <h2>
            <span className="section-icon" aria-hidden="true">▤</span>
            Loan Details
          </h2>

          <LoanField
            id="amount"
            label="Loan Amount (₹)"
            symbol="₹"
            placeholder="e.g. 500000"
            value={fields.amount}
            error={errors.amount}
            onChange={handleChange}
          />
          <LoanField
            id="rate"
            label="Annual Interest Rate (%)"
            symbol="%"
            placeholder="e.g. 10.5"
            value={fields.rate}
            error={errors.rate}
            onChange={handleChange}
          />
          <LoanField
            id="tenure"
            label="Loan Tenure (Months)"
            symbol="▦"
            placeholder="e.g. 60"
            value={fields.tenure}
            error={errors.tenure}
            onChange={handleChange}
          />

          <div className="actions">
            <button className="calculate" type="submit">
              ▦ &nbsp;Calculate EMI
            </button>
            <button className="reset" type="button" onClick={handleReset}>
              ↻ &nbsp;Reset
            </button>
          </div>

          {calculationError && (
            <p className="calculation-error" role="alert">
              {calculationError}
            </p>
          )}
        </form>

        <section className="summary" aria-labelledby="summary-title">
          <h2
            id="summary-title"
            className={`summary-heading ${result ? 'success' : ''}`}
          >
            <span aria-hidden="true">{result ? '✓' : '○'}</span>
            Loan Summary
          </h2>

          {result ? (
            <div className="results" aria-live="polite">
              <div className="emi-card">
                <span className="result-icon" aria-hidden="true">▦</span>
                <div>
                  <span>Monthly EMI</span>
                  <strong>{currency.format(result.monthlyEMI)}</strong>
                </div>
              </div>

              <div className="totals">
                <div className="total-card interest">
                  <span aria-hidden="true">●</span>
                  <div>
                    <span>Total Interest</span>
                    <strong>{currency.format(result.totalInterest)}</strong>
                  </div>
                </div>
                <div className="total-card payment">
                  <span aria-hidden="true">₹</span>
                  <div>
                    <span>Total Payment</span>
                    <strong>{currency.format(result.totalPayment)}</strong>
                  </div>
                </div>
              </div>

              <div className="details">
                <h3>
                  <span aria-hidden="true">ⓘ</span>
                  Calculation Details
                </h3>
                <dl>
                  <div>
                    <dt>Loan Amount</dt>
                    <dd>{currency.format(result.principal)}</dd>
                  </div>
                  <div>
                    <dt>Interest Rate (Annual)</dt>
                    <dd>{number.format(result.annualRate)}%</dd>
                  </div>
                  <div>
                    <dt>Tenure</dt>
                    <dd>{number.format(result.months)} months{years}</dd>
                  </div>
                </dl>
              </div>
            </div>
          ) : (
            <p className="empty-state">
              Enter your loan details and select Calculate EMI to see the summary.
            </p>
          )}
        </section>
      </div>
    </section>
  )
}
