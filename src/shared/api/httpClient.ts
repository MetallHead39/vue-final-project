import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { ENV } from '@/shared/config'

export interface NormalizedApiError {
  status: number
  message: string
}

export const httpClient = axios.create({
  baseURL: ENV.API_BASE_URL,
  timeout: 12000,
  headers: {
    Accept: 'application/vnd.api+json',
    'Content-Type': 'application/json',
  },
})

httpClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  return config
})

httpClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ errors?: Array<{ detail?: string; title?: string }> }>) => {
    const status = error.response?.status ?? 500
    const apiDetail = error.response?.data?.errors?.[0]?.detail
    const message =
      apiDetail ||
      (status === 404
        ? 'Запитаний ресурс не знайдено на сервері.'
        : 'Помилка мережі або сервера. Перевірте з’єднання та спробуйте ще раз.')

    const normalized: NormalizedApiError = { status, message }
    return Promise.reject(normalized)
  },
)
