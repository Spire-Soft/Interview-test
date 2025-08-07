using Microsoft.EntityFrameworkCore;
using Ticketapi.Data;
using Ticketapi.Models;
using Ticketapi.Models.DTOs;

namespace Ticketapi.Services;

public class TicketTaskService
{
    public async Task<TicketTask?> CreateTicketTask(TicketDbContext db, CreateTicketTaskDto createTaskDto)
    {
        // Verify ticket exists
        var ticketExists = await db.Tickets.AnyAsync(t => t.Id == createTaskDto.TicketId);
        if (!ticketExists) return null;

        // Verify user exists if provided
        if (createTaskDto.UserId.HasValue)
        {
            var userExists = await db.Users.AnyAsync(u => u.Id == createTaskDto.UserId.Value);
            if (!userExists) return null;
        }

        var ticketTask = new TicketTask
        {
            Description = createTaskDto.Description,
            TicketId = createTaskDto.TicketId,
            UserId = createTaskDto.UserId ?? 0 // Default to 0 if not assigned
        };

        db.TicketTasks.Add(ticketTask);
        await db.SaveChangesAsync();
        return ticketTask;
    }

    public async Task<bool> AssignTicketTaskToUser(TicketDbContext db, AssignTicketTaskDto assignmentDto)
    {
        var ticketTask = await db.TicketTasks.FindAsync(assignmentDto.TicketTaskId);
        var userExists = await db.Users.AnyAsync(u => u.Id == assignmentDto.UserId);

        if (ticketTask == null || !userExists) return false;

        ticketTask.UserId = assignmentDto.UserId;
        await db.SaveChangesAsync();
        return true;
    }

    public async Task<List<TicketTaskDto>> GetTicketTasksByTicket(TicketDbContext db, int ticketId)
    {
        return await db.TicketTasks
            .Where(tt => tt.TicketId == ticketId)
            .Select(tt => new TicketTaskDto
            {
                Id = tt.Id,
                Description = tt.Description,
                TicketId = tt.TicketId,
                TicketDescription = db.Tickets.Where(t => t.Id == tt.TicketId).Select(t => t.Description).FirstOrDefault() ?? ""
            })
            .ToListAsync();
    }

    public async Task<List<TicketTaskDto>> GetAssignedTicketTasks(TicketDbContext db)
    {
        return await db.TicketTasks
            .Where(tt => tt.UserId > 0) // Only assigned tasks
            .Select(tt => new TicketTaskDto
            {
                Id = tt.Id,
                Description = tt.Description,
                TicketId = tt.TicketId,
                TicketDescription = db.Tickets.Where(t => t.Id == tt.TicketId).Select(t => t.Description).FirstOrDefault() ?? ""
            })
            .ToListAsync();
    }
}