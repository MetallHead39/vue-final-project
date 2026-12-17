import { toTypedSchema } from '@vee-validate/zod'
import { z } from 'zod'

export const adoptionZodSchema = z.object({
  breedId: z
    .string({ required_error: 'Оберіть породу собаки' })
    .min(1, 'Оберіть породу собаки'),
  applicantName: z
    .string({ required_error: "Вкажіть ваше ім'я" })
    .trim()
    .min(2, "Ім'я має містити щонайменше 2 символи"),
  email: z
    .string({ required_error: 'Вкажіть електронну пошту' })
    .trim()
    .email('Введіть коректну email-адресу'),
  phone: z
    .string({ required_error: 'Вкажіть номер телефону' })
    .trim()
    .regex(/^\+?[0-9\s\-()]{10,16}$/, 'Введіть коректний номер телефону (+380...)'),
  city: z
    .string({ required_error: 'Вкажіть ваше місто' })
    .trim()
    .min(2, 'Назва міста має містити щонайменше 2 символи'),
  housingType: z.enum(['apartment', 'house', 'farm'], {
    required_error: 'Оберіть тип житла',
  }),
  hasOtherPets: z.boolean(),
  motivation: z
    .string({ required_error: 'Опишіть вашу мотивацію' })
    .trim()
    .min(15, 'Опишіть умови утримання та мотивацію (мінімум 15 символів)'),
})

export const adoptionSchema = toTypedSchema(adoptionZodSchema)
