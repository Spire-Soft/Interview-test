export interface UserDto {
    id: number;
    name: string;
    projectIds?: number[];
    ticketIds?: number[];
    ticketTaskIds?: number[];
}