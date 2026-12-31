import { boolean, datetime, snakeCase, varchar, char } from 'drizzle-orm/mysql-core'
import { id, timestamps, uuid } from '../columns'
import { foreignKey } from 'drizzle-orm/cockroach-core'
import { tenants } from './tenants'

/*
    Tabela Addresses: endereços dos tenants
*/

export const addresses = snakeCase.table(
    "addresses",
    {
        id: id(),
        tenantId: uuid().references(() => tenants.id).notNull(),
        street: varchar({ length: 200 }).notNull(),
        number: varchar({ length: 20 }).notNull(),
        complement: varchar({ length: 100 }),
        neighborhood: varchar({ length: 100 }).notNull(),
        city: varchar({ length: 100 }).notNull(),
        state: char({ length: 2 }).notNull(),
        zipCode: char({ length: 8 }).notNull(),
        ...timestamps,
    },
)