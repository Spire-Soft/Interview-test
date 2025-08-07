namespace Ticketapi.Models.DTOs;

public class CreateTicketDto
{
    public required string Description { get; set; }
    public required int ProjectId { get; set; }
    public int? UserId { get; set; }
}