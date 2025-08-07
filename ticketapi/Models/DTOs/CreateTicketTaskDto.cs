namespace Ticketapi.Models.DTOs;

public class CreateTicketTaskDto
{
    public required string Description { get; set; }
    public required int TicketId { get; set; }
    public int? UserId { get; set; }
}