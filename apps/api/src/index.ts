import { type TicketStatus, TICKET_STATUS } from "@ticket-system/shared";
import { tenants } from './db/schema/index'
import { db, pool } from "./db/index"
import { eq } from "drizzle-orm";

// await db.insert(tenants).values({
//     name: 'Cliente Zero',
//     legalName: 'Zero Serviços de Informática',
//     cnpj: '01010101010101',
//     email: 'admin@zero.com.br',
//     phone: '5513010101010',
//     domain: 'clientezero'
// })

const [t] = await db.select().from(tenants).where(eq(tenants.domain, 'clientezero'))

const status: TicketStatus = 'aberto'
console.log(status, TICKET_STATUS)
console.log(t)

await pool.end()