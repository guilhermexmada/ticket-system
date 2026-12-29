import { existsSync } from "node:fs";
import { resolve } from 'node:path';
import { z } from 'zod';

/*
    Lê e valida as variáveis de ambiente na raiz do repositório
*/

const arquivo = resolve(import.meta.dirname, "../../../../.env")

if (existsSync(arquivo)) process.loadEnvFile(arquivo)

const envSchema = z.object({
    MYSQL_HOST: z.string().default('127.0.0.1'),
    MYSQL_PORT: z.coerce.number().int().default(3306),
    MYSQL_USER: z.string().min(1),
    MYSQL_PASSWORD: z.string().min(1),
    MYSQL_DATABASE: z.string().min(1)
})

export const env = envSchema.parse(process.env)