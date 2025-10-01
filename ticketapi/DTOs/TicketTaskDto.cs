namespace Ticketapi.DTOs;

public class TicketTaskDto
{
    public int Id { get; set; }
    public string Description { get; set; } = string.Empty;

    public int TicketId { get; set; }
    public int? UserId { get; set; }
}