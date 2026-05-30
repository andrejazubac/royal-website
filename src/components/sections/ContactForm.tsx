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
  background: 'color-mix(in srgb, var(--bg-surface) 78%, transparent)',
  border: '1px solid var(--border)',
  padding: '16px 26px',
  fontSize: '15px',
  color: 'var(--text)',
  outline: 'none',
  borderRadius: '999px',
  fontFamily: 'var(--font-inter)',
  transition: 'all 0.25s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
}

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [focused, setFocused] = useState<string | null>(null)
  const [btnHovered, setBtnHovered] = useState(false)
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
      <div 
        style={{ 
          padding: '60px 40px', 
          border: '1px solid var(--border)', 
          borderRadius: '32px',
          background: 'color-mix(in srgb, var(--bg-surface) 60%, transparent)',
          boxShadow: '0 16px 54px rgba(0,0,0,0.05)',
          textAlign: 'center' 
        }}
      >
        <p className="display-md" style={{ color: 'var(--accent)', marginBottom: '16px' }}>
          {copy.form.sentTitle}
        </p>
        <p style={{ color: 'var(--text)', fontSize: '18px', lineHeight: '1.6' }}>{copy.form.sentCopy}</p>
      </div>
    )
  }

  const getInputStyle = (name: string, hasError: boolean): React.CSSProperties => ({
    ...inputStyle,
    borderColor: hasError ? '#ef4444' : focused === name ? 'var(--accent)' : 'var(--border)',
    boxShadow: focused === name ? '0 0 0 1px var(--accent)' : 'none',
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
            <option value="" style={{ background: 'var(--bg-surface)', color: 'var(--text-dim)' }}>
              {copy.form.selectService}
            </option>
            {copy.form.services.map((service) => (
              <option key={service} value={service} style={{ background: 'var(--bg-surface)', color: 'var(--text)' }}>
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
          style={{ 
            ...getInputStyle('message', !!errors.message), 
            resize: 'none',
            borderRadius: '24px',
            padding: '20px 26px'
          }}
          onFocus={() => setFocused('message')}
          onBlur={() => setFocused(null)}
        />
        {errors.message && <span style={{ color: '#ef4444', fontSize: '12px' }}>{errors.message.message}</span>}
      </div>

      {status === 'error' && (
        <div style={{ border: '1px solid #ef444433', background: '#ef44440a', padding: '16px 20px', borderRadius: '12px' }}>
          <p style={{ color: '#ef4444', fontSize: '14px' }}>{copy.form.error}</p>
        </div>
      )}

      <div style={{ paddingTop: '8px' }}>
        <button
          type="submit"
          disabled={status === 'sending'}
          onMouseEnter={() => setBtnHovered(true)}
          onMouseLeave={() => setBtnHovered(false)}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            maxWidth: '420px',
            background: status === 'sending' 
              ? 'var(--accent-hover)' 
              : btnHovered 
                ? 'transparent' 
                : 'var(--accent)',
            color: btnHovered && status !== 'sending' ? 'var(--accent)' : 'var(--bg)',
            border: '1px solid var(--accent)',
            padding: '18px 32px',
            fontSize: '12px',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            borderRadius: '999px',
            cursor: status === 'sending' ? 'not-allowed' : 'pointer',
            transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            fontFamily: 'var(--font-inter)',
            boxShadow: btnHovered && status !== 'sending'
              ? '0 12px 40px rgba(0,0,0,0.1)'
              : '0 8px 30px rgba(201, 169, 110, 0.2)',
            transform: btnHovered && status !== 'sending' ? 'translateY(-2px)' : 'none',
          }}
        >
          <span>{status === 'sending' ? copy.form.sending : copy.form.send}</span>
          <span 
            style={{ 
              fontSize: '18px', 
              transition: 'transform 0.3s', 
              transform: btnHovered && status !== 'sending' ? 'translateX(4px)' : 'none' 
            }} 
            aria-hidden="true"
          >
            &#8594;
          </span>
        </button>
      </div>
    </form>
  )
}
