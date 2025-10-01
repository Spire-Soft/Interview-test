namespace Ticketapi.DTOs;

public class ProjectDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;

    // Only store IDs of related entities to avoid cycles
    public List<int> UserIds { get; set; } = new List<int>();
    public List<int> TicketIds { get; set; } = new List<int>();
}