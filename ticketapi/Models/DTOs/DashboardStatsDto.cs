namespace Ticketapi.Models.DTOs;

public class DashboardStatsDto
{
    public int TotalProjects { get; set; }
    public int TotalTickets { get; set; }
    public int TotalUsers { get; set; }
    public int TotalTicketTasks { get; set; }
    public int AssignedTickets { get; set; }
    public int UnassignedTickets { get; set; }
}