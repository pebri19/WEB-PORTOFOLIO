export interface EnrollmentFormData {
  fullName: string
  email: string
  schoolOrigin: string
  majorChoice: string
}

export type EnrollmentFormErrors = Partial<
  Record<keyof EnrollmentFormData, string>
>
