import { useState, type FormEvent } from 'react'
import { Reveal } from '@/components/Reveal'
import { cn } from '@/lib/cn'
import { budgetNote } from '@/lib/content'

type Values = {
  name: string
  contact: string
  objectType: string
  message: string
}

type Errors = Partial<Record<keyof Values, string>>

const initialValues: Values = { name: '', contact: '', objectType: 'Частный дом', message: '' }

const objectTypes = ['Частный дом', 'Общественное здание', 'Интерьер', 'Другое']

const fieldClass =
  'w-full border border-line bg-bg px-4 py-3.5 text-base text-ink transition-colors duration-200 placeholder:text-muted/60 focus:border-ink focus:outline-none'

function validate(values: Values): Errors {
  const errors: Errors = {}
  if (values.name.trim().length < 2) errors.name = 'Напишите имя — минимум 2 символа'
  if (values.contact.trim().length < 5) errors.contact = 'Оставьте телефон или почту для связи'
  if (values.message.trim().length < 10) errors.message = 'Расскажите чуть подробнее — от 10 символов'
  return errors
}

function Success() {
  return (
    <div className="flex flex-col items-start gap-5 border border-line bg-surface p-10">
      <span className="flex size-12 items-center justify-center rounded-full bg-accent/15 text-accent">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <h2 className="font-display text-2xl font-medium">Заявка отправлена</h2>
      <p className="max-w-md leading-relaxed text-muted">
        Спасибо! Ответим в течение рабочего дня и предложим время для первой встречи.
      </p>
    </div>
  )
}

export function Contact() {
  const [values, setValues] = useState<Values>(initialValues)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

  const update = (field: keyof Values) => (event: { target: { value: string } }) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.values(nextErrors).some(Boolean)) return
    setStatus('sending')
    // Демонстрационный сайт: отправка имитируется на клиенте
    setTimeout(() => setStatus('sent'), 900)
  }

  return (
    <section className="mx-auto grid w-full max-w-[1280px] gap-14 px-5 py-16 md:grid-cols-12 md:px-10 md:py-24">
      <Reveal className="md:col-span-5">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">Контакт</p>
        <h1 className="mt-6 font-display text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl">
          Расскажите о вашем проекте
        </h1>
        <p className="mt-6 max-w-md leading-relaxed text-muted">
          Участок, дом, интерьер — начнём с разговора. Отвечаем в течение рабочего дня.
        </p>
        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-8 text-sm">
          <a href="mailto:hello@form-atelier.ru" className="w-fit text-muted transition-colors duration-200 hover:text-ink">
            hello@form-atelier.ru
          </a>
          <a href="tel:+78120000000" className="w-fit text-muted transition-colors duration-200 hover:text-ink">
            +7 (812) 000-00-00
          </a>
          <p className="text-muted">Санкт-Петербург, наб. реки Мойки, 42</p>
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted">{budgetNote}</p>
        </div>
      </Reveal>

      <Reveal className="md:col-span-6 md:col-start-7">
        {status === 'sent' ? (
          <Success />
        ) : (
          <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="font-mono text-xs uppercase tracking-[0.15em] text-muted">
                Имя
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Как к вам обращаться"
                value={values.name}
                onChange={update('name')}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'name-error' : undefined}
                className={cn(fieldClass, errors.name && 'border-red-400')}
              />
              {errors.name && (
                <p id="name-error" className="text-sm text-red-500">
                  {errors.name}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-field" className="font-mono text-xs uppercase tracking-[0.15em] text-muted">
                Телефон или почта
              </label>
              <input
                id="contact-field"
                name="contact"
                type="text"
                placeholder="+7 … или you@mail.ru"
                value={values.contact}
                onChange={update('contact')}
                aria-invalid={Boolean(errors.contact)}
                aria-describedby={errors.contact ? 'contact-error' : undefined}
                className={cn(fieldClass, errors.contact && 'border-red-400')}
              />
              {errors.contact && (
                <p id="contact-error" className="text-sm text-red-500">
                  {errors.contact}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="object-type" className="font-mono text-xs uppercase tracking-[0.15em] text-muted">
                Тип объекта
              </label>
              <select
                id="object-type"
                name="objectType"
                value={values.objectType}
                onChange={update('objectType')}
                className={cn(fieldClass, 'appearance-none')}
              >
                {objectTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="message" className="font-mono text-xs uppercase tracking-[0.15em] text-muted">
                О задаче
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Участок, площадь, пожелания, сроки"
                value={values.message}
                onChange={update('message')}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
                className={cn(fieldClass, 'resize-y', errors.message && 'border-red-400')}
              />
              {errors.message && (
                <p id="message-error" className="text-sm text-red-500">
                  {errors.message}
                </p>
              )}
            </div>
            <button
              type="submit"
              disabled={status === 'sending'}
              className="mt-2 inline-flex w-fit items-center gap-3 border border-ink px-10 py-4 text-sm uppercase tracking-[0.2em] transition-colors duration-200 hover:bg-ink hover:text-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-40"
            >
              {status === 'sending' && (
                <svg className="size-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.25" />
                  <path d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              )}
              {status === 'sending' ? 'Отправляем…' : 'Отправить заявку'}
            </button>
          </form>
        )}
      </Reveal>
    </section>
  )
}
