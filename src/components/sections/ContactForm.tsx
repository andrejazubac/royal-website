'use client'

import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useLanguage } from '@/components/layout/LanguageProvider'

const field: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
}

const labelStyle: React.CSSProperties = {
  fontFamily: 'var(--font-inter)',
  fontSize: '11px',
  fontWeight: 600,
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: 'var(--accent)',
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  background: 'var(--input-bg)',
  border: '1px solid var(--border-mid)',
  padding: '18px 20px',
  fontSize: '16px',
  color: 'var(--text)',
  outline: 'none',
  borderRadius: 0,
  fontFamily: 'var(--font-inter)',
  transition: 'border-color 0.25s',
}

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [focused, setFocused] = useState<string | null>(null)
  const { copy } = useLanguage()

  const schema = useMemo(
    () =>
      z.object({
        name: z.string().min(2, copy.form.validation.name),
        email: z.string().email(copy.form.validation.email),
        phone: z.string().optional(),
        service: z.string().min(1, copy.form.validation.service),
        message: z.string().min(10, copy.form.validation.message),
      }),
    [copy.form.validation]
  )

  type FormData = z.infer<typeof schema>

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error()
      setStatus('sent')
      reset()
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div style={{ padding: '60px', border: '1px solid var(--border)', textAlign: 'center' }}>
        <p className="display-md" style={{ color: 'var(--accent)', marginBottom: '16px' }}>
          {copy.form.sentTitle}
        </p>
        <p style={{ color: 'var(--text)', fontSize: '18px' }}>{copy.form.sentCopy}</p>
      </div>
    )
  }

  const getInputStyle = (name: string, hasError: boolean): React.CSSProperties => ({
    ...inputStyle,
    borderColor: hasError ? '#ef4444' : focused === name ? 'var(--accent)' : 'var(--border-mid)',
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '20px' }}>
        <div style={field}>
          <label style={labelStyle}>
            {copy.form.name} <span style={{ color: 'var(--accent)' }}>*</span>
          </label>
          <input
            {...register('name')}
            placeholder="John Smith"
            style={getInputStyle('name', !!errors.name)}
            onFocus={() => setFocused('name')}
            onBlur={() => setFocused(null)}
          />
          {errors.name && <span style={{ color: '#ef4444', fontSize: '12px' }}>{errors.name.message}</span>}
        </div>

        <div style={field}>
          <label style={labelStyle}>
            {copy.form.email} <span style={{ color: 'var(--accent)' }}>*</span>
          </label>
          <input
            {...register('email')}
            type="email"
            placeholder="john@example.com"
            style={getInputStyle('email', !!errors.email)}
            onFocus={() => setFocused('email')}
            onBlur={() => setFocused(null)}
          />
          {errors.email && <span style={{ color: '#ef4444', fontSize: '12px' }}>{errors.email.message}</span>}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '20px' }}>
        <div style={field}>
          <label style={labelStyle}>{copy.form.phone}</label>
          <input
            {...register('phone')}
            type="tel"
            placeholder="+381 XX XXX XXXX"
            style={getInputStyle('phone', false)}
            onFocus={() => setFocused('phone')}
            onBlur={() => setFocused(null)}
          />
        </div>

        <div style={field}>
          <label style={labelStyle}>
            {copy.form.service} <span style={{ color: 'var(--accent)' }}>*</span>
          </label>
          <select
            {...register('service')}
            style={{ ...getInputStyle('service', !!errors.service), cursor: 'pointer' }}
            onFocus={() => setFocused('service')}
            onBlur={() => setFocused(null)}
          >
            <option value="" style={{ background: 'var(--input-bg)', color: 'var(--text-dim)' }}>
              {copy.form.selectService}
            </option>
            {copy.form.services.map((service) => (
              <option key={service} value={service} style={{ background: 'var(--input-bg)', color: 'var(--text)' }}>
                {service}
              </option>
            ))}
          </select>
          {errors.service && <span style={{ color: '#ef4444', fontSize: '12px' }}>{errors.service.message}</span>}
        </div>
      </div>

      <div style={field}>
        <label style={labelStyle}>
          {copy.form.message} <span style={{ color: 'var(--accent)' }}>*</span>
        </label>
        <textarea
          {...register('message')}
          placeholder={copy.form.messagePlaceholder}
          rows={7}
          style={{ ...getInputStyle('message', !!errors.message), resize: 'none' }}
          onFocus={() => setFocused('message')}
          onBlur={() => setFocused(null)}
        />
        {errors.message && <span style={{ color: '#ef4444', fontSize: '12px' }}>{errors.message.message}</span>}
      </div>

      {status === 'error' && (
        <div style={{ border: '1px solid #ef444433', background: '#ef44440a', padding: '16px 20px' }}>
          <p style={{ color: '#ef4444', fontSize: '14px' }}>{copy.form.error}</p>
        </div>
      )}

      <div style={{ paddingTop: '8px' }}>
        <button
          type="submit"
          disabled={status === 'sending'}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            maxWidth: '420px',
            background: status === 'sending' ? 'var(--accent-hover)' : 'var(--accent)',
            color: 'var(--bg)',
            padding: '22px 32px',
            fontSize: '13px',
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            border: 'none',
            cursor: status === 'sending' ? 'not-allowed' : 'pointer',
            transition: 'background 0.3s',
            fontFamily: 'var(--font-inter)',
          }}
        >
          <span>{status === 'sending' ? copy.form.sending : copy.form.send}</span>
          <span style={{ fontSize: '20px' }} aria-hidden="true">
            &#8594;
          </span>
        </button>
      </div>
    </form>
  )
}
