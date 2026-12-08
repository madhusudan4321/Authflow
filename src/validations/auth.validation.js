import { z } from "zod"

export const registeSchema = z.object({
    name:z.string().min(3),
    email:z.string().email(),
    password:z.string().min(8,"Password must contain atleast 8 characters!")
});