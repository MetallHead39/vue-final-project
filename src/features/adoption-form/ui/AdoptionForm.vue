<script setup lang="ts">
import { computed, watch } from 'vue'
import { useForm } from 'vee-validate'
import type { AdoptionFormValues } from '@/entities/adoption'
import type { Breed } from '@/entities/breed'
import { BaseButton, BaseInput, BaseSelect, type SelectOption } from '@/shared/ui'
import { adoptionSchema } from '../model/adoptionSchema'

interface Props {
  breeds: Breed[]
  initialValues?: Partial<AdoptionFormValues>
  isEditing?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  initialValues: undefined,
  isEditing: false,
})

const emit = defineEmits<{
  submit: [values: AdoptionFormValues]
  cancel: []
}>()

function buildInitialValues(source?: Partial<AdoptionFormValues>): AdoptionFormValues {
  return {
    breedId: source?.breedId ?? '',
    applicantName: source?.applicantName ?? '',
    email: source?.email ?? '',
    phone: source?.phone ?? '',
    city: source?.city ?? '',
    housingType: source?.housingType ?? 'apartment',
    hasOtherPets: source?.hasOtherPets ?? false,
    motivation: source?.motivation ?? '',
  }
}

const housingOptions: SelectOption[] = [
  { value: 'apartment', label: 'Квартира' },
  { value: 'house', label: 'Приватний будинок' },
  { value: 'farm', label: 'Ферма / заміський дім' },
]

const breedOptions = computed<SelectOption[]>(() =>
  props.breeds.map((b) => ({
    value: b.id,
    label: b.name,
  })),
)

const { handleSubmit, errors, isSubmitting, defineField, resetForm } = useForm<AdoptionFormValues>({
  validationSchema: adoptionSchema,
  initialValues: buildInitialValues(props.initialValues),
})

const [breedId, breedIdAttrs] = defineField('breedId')
const [applicantName, applicantNameAttrs] = defineField('applicantName')
const [email, emailAttrs] = defineField('email')
const [phone, phoneAttrs] = defineField('phone')
const [city, cityAttrs] = defineField('city')
const [housingType, housingTypeAttrs] = defineField('housingType')
const [hasOtherPets] = defineField('hasOtherPets')
const [motivation, motivationAttrs] = defineField('motivation')

watch(
  () => props.initialValues,
  (nextValues) => {
    resetForm({
      values: buildInitialValues(nextValues),
    })
  },
  { deep: true },
)

const onSubmit = handleSubmit((values) => {
  emit('submit', values)
})
</script>

<template>
  <form class="adoption-form" novalidate @submit.prevent="onSubmit">
    <BaseSelect
      id="adoption-breed"
      v-model="breedId"
      v-bind="breedIdAttrs"
      label="Порода собаки"
      placeholder="Оберіть породу зі списку"
      :options="breedOptions"
      :error="errors.breedId"
    />

    <BaseInput
      id="adoption-name"
      v-model="applicantName"
      v-bind="applicantNameAttrs"
      label="Ім'я та прізвище"
      placeholder="Олександр Сапіга"
      :error="errors.applicantName"
    />

    <div class="adoption-form__row">
      <BaseInput
        id="adoption-email"
        v-model="email"
        v-bind="emailAttrs"
        type="email"
        label="Email"
        placeholder="name@example.com"
        :error="errors.email"
      />

      <BaseInput
        id="adoption-phone"
        v-model="phone"
        v-bind="phoneAttrs"
        type="tel"
        label="Контактний телефон"
        placeholder="+380 99 123 45 67"
        :error="errors.phone"
      />
    </div>

    <div class="adoption-form__row">
      <BaseInput
        id="adoption-city"
        v-model="city"
        v-bind="cityAttrs"
        label="Місто"
        placeholder="Львів"
        :error="errors.city"
      />

      <BaseSelect
        id="adoption-housing"
        v-model="housingType"
        v-bind="housingTypeAttrs"
        label="Тип житла"
        :options="housingOptions"
        :error="errors.housingType"
      />
    </div>

    <div class="adoption-form__field">
      <label class="adoption-form__checkbox">
        <input v-model="hasOtherPets" type="checkbox" />
        <span>У мене вже є інші домашні тварини</span>
      </label>
      <p v-if="errors.hasOtherPets" class="adoption-form__error" role="alert">
        {{ errors.hasOtherPets }}
      </p>
    </div>

    <div class="adoption-form__field">
      <label for="adoption-motivation" class="adoption-form__label">
        Мотивація та умови утримання
      </label>
      <textarea
        id="adoption-motivation"
        v-model="motivation"
        v-bind="motivationAttrs"
        rows="3"
        placeholder="Розкажіть про ваш досвід догляду за собаками та умови проживання..."
        class="adoption-form__textarea"
        :class="{ 'adoption-form__textarea--error': Boolean(errors.motivation) }"
      />
      <p v-if="errors.motivation" class="adoption-form__error" role="alert">
        {{ errors.motivation }}
      </p>
    </div>

    <div class="adoption-form__actions">
      <BaseButton type="button" variant="ghost" @click="emit('cancel')">
        Скасувати
      </BaseButton>
      <BaseButton type="submit" variant="primary" :loading="isSubmitting">
        {{ isEditing ? 'Зберегти зміни' : 'Подати заявку' }}
      </BaseButton>
    </div>
  </form>
</template>

<style scoped lang="scss">
.adoption-form {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;

  &__row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.75rem;

    @media (max-width: 540px) {
      grid-template-columns: 1fr;
    }
  }

  &__field {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }

  &__label {
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--color-text);
  }

  &__checkbox {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.9rem;
    color: var(--color-text);
    cursor: pointer;

    input {
      width: 16px;
      height: 16px;
      accent-color: var(--color-primary);
      cursor: pointer;
    }
  }

  &__textarea {
    width: 100%;
    padding: 0.6rem 0.85rem;
    border: 1px solid var(--color-border);
    border-radius: $radius-md;
    background: var(--color-surface);
    color: var(--color-text);
    font-family: inherit;
    font-size: 0.95rem;
    resize: vertical;
    transition: border-color 0.15s ease;

    &:focus {
      outline: none;
      border-color: var(--color-primary);
    }

    &--error {
      border-color: #dc2626;
    }
  }

  &__error {
    margin: 0;
    font-size: 0.8rem;
    color: #dc2626;
  }

  &__actions {
    display: flex;
    justify-content: flex-end;
    gap: 0.65rem;
    margin-top: 0.35rem;
  }
}
</style>
