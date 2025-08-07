namespace Ticketapi.Models.DTOs;

public class UserWithTicketsDto
{
    public int Id { get; set; }
    public required string Name { get; set; }
    public List<TicketDto> AssignedTickets { get; set; } = [];
    public List<TicketTaskDto> AssignedTicketTasks { get; set; } = [];
}

public class TicketDto
{
    public int Id { get; set; }
    public required string Description { get; set; }
    public int ProjectId { get; set; }
    public string ProjectName { get; set; } = string.Empty;
}

public class TicketTaskDto
{
    public int Id { get; set; }
    public required string Description { get; set; }
    public int TicketId { get; set; }
    public string TicketDescription { get; set; } = string.Empty;
}