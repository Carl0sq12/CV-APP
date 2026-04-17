import { z } from "zod";

// Esquema de validación para Información Personal
export const PersonalInfoSchema = z.object({
  fullName: z
    .string()
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(100, "El nombre no puede exceder 100 caracteres")
    .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, "El nombre solo puede contener letras y espacios"),
  
  email: z
    .string()
    .email("Ingresa un email válido")
    .min(1, "El email es requerido"),
  
  phone: z
    .string()
    .refine(
      (val) => !val || /^[\d\s+\-().]+$/.test(val),
      "El teléfono contiene caracteres inválidos"
    )
    .refine(
      (val) => !val || val.replace(/\D/g, "").length >= 7 || val === "",
      "El teléfono debe tener al menos 7 dígitos"
    ),
  
  location: z
    .string()
    .refine(
      (val) => !val || val.length <= 100,
      "La ubicación no puede exceder 100 caracteres"
    ),
  
  summary: z
    .string()
    .refine(
      (val) => !val || val.length <= 500,
      "El resumen no puede exceder 500 caracteres"
    ),
});

// Esquema de validación para Experiencia
export const ExperienceSchema = z.object({
  company: z
    .string()
    .min(2, "El nombre de la empresa debe tener al menos 2 caracteres")
    .max(100, "El nombre de la empresa no puede exceder 100 caracteres")
    .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, "El nombre de la empresa solo puede contener letras y espacios"),
  
  position: z
    .string()
    .min(2, "El cargo debe tener al menos 2 caracteres")
    .max(100, "El cargo no puede exceder 100 caracteres")
    .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, "El cargo solo puede contener letras y espacios"),
  
  startDate: z
    .instanceof(Date, { message: "La fecha de inicio es requerida" })
    .refine(
      (date) => date instanceof Date && !isNaN(date.getTime()),
      "Fecha inválida"
    ),
  
  endDate: z
    .instanceof(Date)
    .optional()
    .refine(
      (date) => !date || (date instanceof Date && !isNaN(date.getTime())),
      "Fecha inválida"
    ),
  
  description: z
    .string()
    .refine(
      (val) => !val || val.length <= 1000,
      "La descripción no puede exceder 1000 caracteres"
    ),
}).superRefine((data, ctx) => {
  // Validación cruzada: startDate no puede ser mayor a endDate
  if (data.endDate && data.startDate > data.endDate) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["endDate"],
      message: "La fecha de fin debe ser igual o posterior a la fecha de inicio",
    });
  }
});

// Esquema de validación para Educación
export const EducationSchema = z.object({
  institution: z
    .string()
    .min(3, "El nombre de la institución debe tener al menos 3 caracteres")
    .max(150, "El nombre de la institución no puede exceder 150 caracteres")
    .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, "El nombre de la institución solo puede contener letras y espacios"),
  
  degree: z
    .string()
    .min(3, "El título debe tener al menos 3 caracteres")
    .max(100, "El título no puede exceder 100 caracteres")
    .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, "El título solo puede contener letras y espacios"),
  
  field: z
    .string()
    .refine(
      (val) => !val || val.length >= 3,
      "El área de estudio debe tener al menos 3 caracteres"
    )
    .refine(
      (val) => !val || val.length <= 100,
      "El área de estudio no puede exceder 100 caracteres"
    )
    .refine(
      (val) => !val || /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(val),
      "El área de estudio solo puede contener letras y espacios"
    ),
  
  graduationYear: z
    .string()
    .refine(
      (val) => !val || /^\d{4}$/.test(val),
      "Año debe ser en formato YYYY (ej: 2023)"
    )
    .refine(
      (val) => !val || (parseInt(val) >= 1900 && parseInt(val) <= new Date().getFullYear()),
      `Año debe estar entre 1900 y ${new Date().getFullYear()}`
    ),
});

// Tipos TypeScript inferidos de los esquemas
export type PersonalInfoFormData = z.infer<typeof PersonalInfoSchema>;
export type ExperienceFormData = z.infer<typeof ExperienceSchema>;
export type EducationFormData = z.infer<typeof EducationSchema>;
