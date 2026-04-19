import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import type { EnrollmentFormData, EnrollmentFormErrors } from '../types/registration'

const availableMajors = [
  'Informatika',
  'Sistem Informasi',
  'Manajemen',
  'Akuntansi',
] as const

const initialFormData: EnrollmentFormData = {
  fullName: '',
  email: '',
  schoolOrigin: '',
  majorChoice: '',
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i
const schoolRegex = /^(SMA|SMK|MA|MAN)\s?[A-Za-z0-9 .,'/-]{2,}$/i

function validateFormData(data: EnrollmentFormData): EnrollmentFormErrors {
  const errors: EnrollmentFormErrors = {}

  const fullName = data.fullName.trim()
  if (fullName.length < 3) {
    errors.fullName = 'Nama minimal 3 karakter.'
  } else if (!/^[A-Za-z\s'.-]+$/.test(fullName)) {
    errors.fullName = 'Nama hanya boleh huruf, spasi, titik, petik, atau tanda hubung.'
  }

  const email = data.email.trim()
  if (!emailRegex.test(email)) {
    errors.email = 'Format email tidak valid.'
  }

  const schoolOrigin = data.schoolOrigin.trim()
  if (!schoolRegex.test(schoolOrigin)) {
    errors.schoolOrigin =
      'Asal sekolah harus diawali SMA/SMK/MA/MAN, contoh: SMA Negeri 1 Bandung.'
  }

  if (!availableMajors.includes(data.majorChoice as (typeof availableMajors)[number])) {
    errors.majorChoice = 'Silakan pilih jurusan dari daftar yang tersedia.'
  }

  return errors
}

function RegistrationForm() {
  const [formData, setFormData] = useState<EnrollmentFormData>(initialFormData)
  const [errors, setErrors] = useState<EnrollmentFormErrors>({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  const formIsValid = useMemo(
    () => Object.keys(validateFormData(formData)).length === 0,
    [formData],
  )

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validateFormData(formData)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setIsSubmitted(false)
      return
    }

    setIsSubmitted(true)
    setFormData(initialFormData)
    setErrors({})
  }

  return (
    <section className="form-section reveal-up" style={{ animationDelay: '220ms' }}>
      <h2>Formulir Pendaftaran Online</h2>
      <form className="registration-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="fullName">Nama Lengkap</label>
        <input
          id="fullName"
          type="text"
          value={formData.fullName}
          onChange={(event) => {
            const value = event.target.value
            setFormData((prev) => ({ ...prev, fullName: value }))
            if (errors.fullName) {
              setErrors((prev) => ({ ...prev, fullName: undefined }))
            }
          }}
          placeholder="Contoh: Andi Pratama"
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? 'fullName-error' : undefined}
          required
        />
        {errors.fullName && (
          <p id="fullName-error" className="field-error">
            {errors.fullName}
          </p>
        )}

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={formData.email}
          onChange={(event) => {
            const value = event.target.value
            setFormData((prev) => ({ ...prev, email: value }))
            if (errors.email) {
              setErrors((prev) => ({ ...prev, email: undefined }))
            }
          }}
          placeholder="nama@email.com"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-error' : undefined}
          required
        />
        {errors.email && (
          <p id="email-error" className="field-error">
            {errors.email}
          </p>
        )}

        <label htmlFor="schoolOrigin">Asal Sekolah</label>
        <input
          id="schoolOrigin"
          type="text"
          value={formData.schoolOrigin}
          onChange={(event) => {
            const value = event.target.value
            setFormData((prev) => ({ ...prev, schoolOrigin: value }))
            if (errors.schoolOrigin) {
              setErrors((prev) => ({ ...prev, schoolOrigin: undefined }))
            }
          }}
          placeholder="Contoh: SMA Negeri 1 Bandung"
          aria-invalid={Boolean(errors.schoolOrigin)}
          aria-describedby={errors.schoolOrigin ? 'schoolOrigin-error' : undefined}
          required
        />
        {errors.schoolOrigin && (
          <p id="schoolOrigin-error" className="field-error">
            {errors.schoolOrigin}
          </p>
        )}

        <label htmlFor="majorChoice">Pilihan Jurusan</label>
        <select
          id="majorChoice"
          value={formData.majorChoice}
          onChange={(event) => {
            const value = event.target.value
            setFormData((prev) => ({ ...prev, majorChoice: value }))
            if (errors.majorChoice) {
              setErrors((prev) => ({ ...prev, majorChoice: undefined }))
            }
          }}
          aria-invalid={Boolean(errors.majorChoice)}
          aria-describedby={errors.majorChoice ? 'majorChoice-error' : undefined}
          required
        >
          <option value="">Pilih jurusan</option>
          {availableMajors.map((major) => (
            <option key={major} value={major}>
              {major}
            </option>
          ))}
        </select>
        {errors.majorChoice && (
          <p id="majorChoice-error" className="field-error">
            {errors.majorChoice}
          </p>
        )}

        <button type="submit" disabled={!formIsValid}>
          Kirim Pendaftaran
        </button>
      </form>

      {isSubmitted && (
        <p className="success-message">
          Pendaftaran berhasil dikirim. Tim admisi akan menghubungi Anda segera.
        </p>
      )}
    </section>
  )
}

export default RegistrationForm
