export interface TicketDto {
    id: number;
    title: string;
    description: string;
    projectId: number;
    assignedUserId?: number;
    ticketTaskIds?: number[];
}