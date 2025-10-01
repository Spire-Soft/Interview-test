using Microsoft.EntityFrameworkCore;
using Ticketapi.Data;
using Ticketapi.Models;

namespace Ticketapi.Services;

public class TicketTaskService
{
    private readonly TicketDbContext _db;

    public TicketTaskService(TicketDbContext db)
    {
        _db = db;
    }

    // 1. Add a new TicketTask to an existing ticket
    public async Task<TicketTask> AddTicketTaskAsync(int ticketId, string description, int? assignedUserId = null)
    {
        var ticket = await _db.Tickets.FindAsync(ticketId);
        if (ticket == null)
            throw new Exception($"Ticket with Id {ticketId} not found.");

        var task = new TicketTask
        {
            TicketId = ticketId,
            Description = description,
            UserId = assignedUserId
        };

        _db.TicketTasks.Add(task);
        await _db.SaveChangesAsync();
        return task;
    }

    // 2. Assign a TicketTask to a user
    public async Task<TicketTask> AssignTicketTaskToUserAsync(int taskId, int userId)
    {
        var task = await _db.TicketTasks.FindAsync(taskId);
        if (task == null)
            throw new Exception($"TicketTask with Id {taskId} not found.");

        var user = await _db.Users.FindAsync(userId);
        if (user == null)
            throw new Exception($"User with Id {userId} not found.");

        task.UserId = userId;
        await _db.SaveChangesAsync();
        return task;
    }

    // 3. List tasks (optionally filtered by assigned user)
    public async Task<List<TicketTask>> ListTicketTasksAsync(int? assignedUserId = null)
    {
        var query = _db.TicketTasks
            .Include(t => t.Ticket)
            .Include(t => t.User)
            .AsQueryable();

        if (assignedUserId.HasValue)
        {
            query = query.Where(t => t.UserId == assignedUserId.Value);
        }

        return await query.ToListAsync();
    }

    // 4. List all tasks for a specific ticket
    public async Task<List<TicketTask>> ListTasksForTicketAsync(int ticketId)
    {
        return await _db.TicketTasks
            .Where(t => t.TicketId == ticketId)
            .Include(t => t.User)
            .ToListAsync();
    }
}
