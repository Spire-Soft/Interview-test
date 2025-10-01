namespace Ticketapi.DTOs;

public class TicketDto
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;

    public int ProjectId { get; set; }
    public int? AssignedUserId { get; set; }

    // Only store IDs of related entities to avoid cycles
    public List<int> TicketTaskIds { get; set; } = new List<int>();
}