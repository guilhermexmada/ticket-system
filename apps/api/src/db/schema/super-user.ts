import { boolean, datetime, snakeCase, varchar } from 'drizzle-orm/mysql-core'
import { id, timestamps } from '../columns'

/*
    Tabela Super Users: usuários administradores da plataforma, gerenciam os tenants
*/

export const superUsers = snakeCase.table(
    "super_users",
    {
        id: id(),
        name: varchar({ length: 150 }).notNull(),
        email: varchar({ length: 254 }).unique().notNull(),
        passwordHash: varchar({ length: 255}).notNull(),
        isActive: boolean().notNull().default(true),
        ...timestamps,
        deletedAt: datetime({ fsp: 3 })
    }
)