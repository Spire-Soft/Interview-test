using Microsoft.EntityFrameworkCore;
using Ticketapi.Data;
using Ticketapi.Models;
using Ticketapi.DTOs;

namespace Ticketapi.Services;

public class TicketService
{
    private readonly TicketDbContext _db;

    public TicketService(TicketDbContext db)
    {
        _db = db;
    }

        // List all tickets (optionally filtered by assigned user) using DTOs to avoid circular references
    public async Task<List<TicketDto>> ListTicketsAsync(int? assignedUserId = null)
    {
        var query = _db.Tickets
            .Include(t => t.Project)
            .Include(t => t.Tasks)
            .Include(t => t.User)
            .AsQueryable();

        if (assignedUserId.HasValue)
        {
            query = query.Where(t => t.UserId == assignedUserId.Value);
        }

        var tickets = await query.ToListAsync();

        return tickets.Select(ticket => new TicketDto
        {
            Id = ticket.Id,
            Description = ticket.Description,
            ProjectId = ticket.ProjectId,
            AssignedUserId = ticket.UserId,
            TicketTaskIds = ticket.Tasks.Select(tt => tt.Id).ToList()
        }).ToList();
    }

    // Get a ticket by ID using DTO to avoid circular references
    public async Task<TicketDto?> GetTicketByIdAsync(int ticketId)
    {
        var ticket = await _db.Tickets
            .Include(t => t.Project)
            .Include(t => t.Tasks)
            .Include(t => t.User)
            .FirstOrDefaultAsync(t => t.Id == ticketId);

        if (ticket == null) return null;

        return new TicketDto
        {
            Id = ticket.Id,
            Description = ticket.Description,
            ProjectId = ticket.ProjectId,
            AssignedUserId = ticket.UserId,
            TicketTaskIds = ticket.Tasks.Select(tt => tt.Id).ToList()
        };
    }

    // Add a new ticket to an existing project using DTO to avoid circular references
    public async Task<TicketDto> AddTicketAsync(int projectId, string description, int? assignedUserId = null)
    {
        var project = await _db.Projects.FindAsync(projectId);
        if (project == null)
            throw new Exception($"Project with Id {projectId} not found.");

        var ticket = new Ticket
        {
            ProjectId = projectId,
            Description = description,
            UserId = assignedUserId
        };

        _db.Tickets.Add(ticket);
        await _db.SaveChangesAsync();

        return new TicketDto
        {
            Id = ticket.Id,
            Description = ticket.Description,
            ProjectId = ticket.ProjectId,
            AssignedUserId = ticket.UserId,
            TicketTaskIds = new List<int>() // New ticket has no tasks yet
        };
    }

    // Assign a ticket to a user using DTO to avoid circular references
    public async Task<TicketDto> AssignTicketToUserAsync(int ticketId, int userId)
    {
        var ticket = await _db.Tickets.FindAsync(ticketId);
        if (ticket == null)
            throw new Exception($"Ticket with Id {ticketId} not found.");

        var user = await _db.Users.FindAsync(userId);
        if (user == null)
            throw new Exception($"User with Id {userId} not found.");

        ticket.UserId = userId;
        await _db.SaveChangesAsync();

        return new TicketDto
        {
            Id = ticket.Id,
            Description = ticket.Description,
            ProjectId = ticket.ProjectId,
            AssignedUserId = ticket.UserId,
            TicketTaskIds = ticket.Tasks.Select(tt => tt.Id).ToList()
        };
    }


}
