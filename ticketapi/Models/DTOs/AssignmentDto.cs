namespace Ticketapi.Models.DTOs;

public class AssignProjectDto
{
    public required int ProjectId { get; set; }
    public required int UserId { get; set; }
}

public class AssignTicketDto
{
    public required int TicketId { get; set; }
    public required int UserId { get; set; }
}

public class AssignTicketTaskDto
{
    public required int TicketTaskId { get; set; }
    public required int UserId { get; set; }
}