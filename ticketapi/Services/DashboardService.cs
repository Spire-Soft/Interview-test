using Microsoft.EntityFrameworkCore;
using Ticketapi.Data;
using Ticketapi.Models.DTOs;

namespace Ticketapi.Services;

public class DashboardService
{
    public async Task<DashboardStatsDto> GetDashboardStats(TicketDbContext db)
    {
        var totalProjects = await db.Projects.CountAsync();
        var totalTickets = await db.Tickets.CountAsync();
        var totalUsers = await db.Users.CountAsync();
        var totalTicketTasks = await db.TicketTasks.CountAsync();
        var assignedTickets = await db.Tickets.CountAsync(t => t.UserId > 0);
        var unassignedTickets = totalTickets - assignedTickets;

        return new DashboardStatsDto
        {
            TotalProjects = totalProjects,
            TotalTickets = totalTickets,
            TotalUsers = totalUsers,
            TotalTicketTasks = totalTicketTasks,
            AssignedTickets = assignedTickets,
            UnassignedTickets = unassignedTickets
        };
    }
}