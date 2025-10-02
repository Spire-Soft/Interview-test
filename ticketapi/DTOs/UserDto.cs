namespace Ticketapi.DTOs;

public class UserDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;

    // Only store IDs of related entities to avoid cycles
    public List<int> ProjectIds { get; set; } = new List<int>();
    public List<int> TicketIds { get; set; } = new List<int>();
    public List<int> TicketTaskIds { get; set; } = new List<int>();
}
