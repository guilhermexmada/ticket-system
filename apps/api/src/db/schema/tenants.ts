import { boolean, char, datetime, index, snakeCase, uniqueIndex, varchar } from 'drizzle-orm/mysql-core'
import { id, timestamps } from '../columns'

/*
    Tabela Tenants: os diferentes clientes do sistema, em forma de organização/empresa
*/

export const tenants = snakeCase.table(
    "tenants",
    {
        id: id(),
        name: varchar({ length: 150 }).notNull(),
        legalName: varchar({ length: 200 }).notNull(),
        cnpj: char({ length: 14 }).notNull(),
        email: varchar({ length: 254 }).notNull(),
        phone: varchar({ length: 20 }),
        domain: varchar({ length: 253 }).notNull(),
        isActive: boolean().notNull().default(true),
        ...timestamps,
        deletedAt: datetime({ fsp: 3 })
    },
    (t) => [
        uniqueIndex("uq_tenants_cnpj").on(t.cnpj),
        uniqueIndex("uq_tenants_domain").on(t.domain),
        index("idx_tenants_name").on(t.name)
    ]
)