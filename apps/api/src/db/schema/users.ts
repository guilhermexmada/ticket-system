import { sql } from 'drizzle-orm'
import { boolean, check, foreignKey, index, mysqlEnum, snakeCase, uniqueIndex, varchar } from 'drizzle-orm/mysql-core'
import { id, uuid, timestamps } from '../columns'
import { tenants } from './tenants'

/*
    Tabela Users: usuários de um tenant (funcionários e público)
*/

export const users = snakeCase.table(
    'users',
    {
        id: id(),
        tenantId: uuid().notNull(),
        type: mysqlEnum(['funcionario', 'publico']).notNull(),
        registrationNumber: varchar({ length: 50 }), // nula para usuário público
        name: varchar({ length: 150 }).notNull(),
        email: varchar({ length: 254 }).notNull(),
        passwordHash: varchar({ length: 255 }).notNull(),
        isTenantAdmin: boolean().notNull().default(false),
        isActive: boolean().notNull().default(true),
        ...timestamps,
    },
    (t) => [
        // alvo das FKs compostas das outras tabelas
        uniqueIndex('uq_users_tenant_id').on(t.tenantId, t.id),

        // únicos dentro de cada tenant
        uniqueIndex('uq_users_email').on(t.tenantId, t.email),
        uniqueIndex('uq_users_registration_number').on(t.tenantId, t.registrationNumber),

        // acelera a busca por nome
        index('idx_users_name').on(t.tenantId, t.name),

        foreignKey({
            name: 'fk_users_tenant',
            columns: [t.tenantId],
            foreignColumns: [tenants.id],
        }),

        // exige matrícula para funcionário, bloqueia matrícula e tenantAdmin para público
        check(
            'ck_users_type',
            sql`(${t.type} = 'funcionario' AND ${t.registrationNumber} IS NOT NULL)
                OR (${t.type} = 'publico' AND ${t.registrationNumber} IS NULL AND ${t.isTenantAdmin} = FALSE)`,
        ),
    ],
)