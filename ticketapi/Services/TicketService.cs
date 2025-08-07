using Microsoft.EntityFrameworkCore;
using Ticketapi.Data;
using Ticketapi.Models;
using Ticketapi.Models.DTOs;

namespace Ticketapi.Services;

public class TicketService
{
    public async Task<Ticket?> CreateTicket(TicketDbContext db, CreateTicketDto createTicketDto)
    {
        // Verify project exists
        var projectExists = await db.Projects.AnyAsync(p => p.Id == createTicketDto.ProjectId);
        if (!projectExists) return null;

        // Verify user exists if provided
        if (createTicketDto.UserId.HasValue)
        {
            var userExists = await db.Users.AnyAsync(u => u.Id == createTicketDto.UserId.Value);
            if (!userExists) return null;
        }

        var ticket = new Ticket
        {
            Description = createTicketDto.Description,
            ProjectId = createTicketDto.ProjectId,
            UserId = createTicketDto.UserId ?? 0 // Default to 0 if not assigned
        };

        db.Tickets.Add(ticket);
        await db.SaveChangesAsync();
        return ticket;
    }

    public async Task<bool> AssignTicketToUser(TicketDbContext db, AssignTicketDto assignmentDto)
    {
        var ticket = await db.Tickets.FindAsync(assignmentDto.TicketId);
        var userExists = await db.Users.AnyAsync(u => u.Id == assignmentDto.UserId);

        if (ticket == null || !userExists) return false;

        ticket.UserId = assignmentDto.UserId;
        await db.SaveChangesAsync();
        return true;
    }

    public async Task<List<TicketDto>> GetAssignedTickets(TicketDbContext db)
    {
        return await db.Tickets
            .Where(t => t.UserId > 0) // Only assigned tickets
            .Select(t => new TicketDto
            {
                Id = t.Id,
                Description = t.Description,
                ProjectId = t.ProjectId,
                ProjectName = db.Projects.Where(p => p.Id == t.ProjectId).Select(p => p.Name).FirstOrDefault() ?? ""
            })
            .ToListAsync();
    }

    public async Task<List<TicketDto>> GetAllTickets(TicketDbContext db)
    {
        return await db.Tickets
            .Select(t => new TicketDto
            {
                Id = t.Id,
                Description = t.Description,
                ProjectId = t.ProjectId,
                ProjectName = db.Projects.Where(p => p.Id == t.ProjectId).Select(p => p.Name).FirstOrDefault() ?? ""
            })
            .ToListAsync();
    }

    public async Task<List<TicketDto>> GetTicketsByProject(TicketDbContext db, int projectId)
    {
        return await db.Tickets
            .Where(t => t.ProjectId == projectId)
            .Select(t => new TicketDto
            {
                Id = t.Id,
                Description = t.Description,
                ProjectId = t.ProjectId,
                ProjectName = db.Projects.Where(p => p.Id == t.ProjectId).Select(p => p.Name).FirstOrDefault() ?? ""
            })
            .ToListAsync();
    }
}