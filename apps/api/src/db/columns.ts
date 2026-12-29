import { sql } from 'drizzle-orm'
import { customType, datetime } from 'drizzle-orm/mysql-core'
import { parse, stringify, v7 } from 'uuid'

/*
    Reúne as colunas comuns para a maioria das tabelas
*/

const uuidBinary = customType<{ data: string, driverData: Buffer }>({
    dataType: () => "binary(16)",
    toDriver: (value) => Buffer.from(parse(value)),
    fromDriver: (value) => stringify(value)
})

export const uuid = () => uuidBinary()
export const id = () => uuidBinary().primaryKey().$defaultFn(() => v7())

const agora = sql`CURRENT_TIMESTAMP(3)`

export const timestamps = {
    createdAt: datetime({ fsp: 3 }).notNull().default(agora),
    updatedAt: datetime({ fsp: 3 }).notNull().default(agora).onUpdateNow({ fsp: 3 })
}