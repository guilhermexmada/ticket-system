export const TICKET_STATUS = ['aberto', 'em_atendimento', 'pendente', 'resolvido', 'fechado'] as const;

export type TicketStatus = (typeof TICKET_STATUS)[number]