import { defineConfig } from 'drizzle-kit'
import { env } from './src/config/env'

export default defineConfig({
    dialect: 'mysql',
    schema: './src/db/schema/index.ts',
    out: './drizzle',
    dbCredentials: {
        host: env.MYSQL_HOST,
        port: env.MYSQL_PORT,
        user: env.MYSQL_USER,
        password: env.MYSQL_PASSWORD,
        database: env.MYSQL_DATABASE,
    }
})