import { z } from "zod";

const rfcRegex =
/^([A-ZÑ&]{3,4})\d{6}([A-Z\d]{3})$/i;

export const clienteSchema = z.object({

    nombre: z.string().min(3),

    rfc: z
        .string()
        .min(12)
        .max(13)
        .regex(rfcRegex, "RFC inválido"),

    correo: z
        .string()
        .email(),

    cp: z
        .string()
        .length(5)
});