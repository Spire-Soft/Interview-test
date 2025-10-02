using Microsoft.EntityFrameworkCore;
using Ticketapi.Data;
using Ticketapi.DTOs;
using Ticketapi.Models;

namespace Ticketapi.Services;

public class TicketTaskService
{
    private readonly TicketDbContext _db;

    public TicketTaskService(TicketDbContext db)
    {
        _db = db;
    }


    public async Task<TicketTaskDto> AddTicketTaskAsync(int ticketId, string description, int? assignedUserId = null)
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
        return new TicketTaskDto
        {
            Id = task.Id,
            Description = task.Description,
            TicketId = task.TicketId,
            UserId = task.UserId
        };
    }

    public async Task<TicketTaskDto> AssignTicketTaskToUserAsync(int taskId, int userId)
    {
        var task = await _db.TicketTasks
            .Include(t => t.User) 
            .FirstOrDefaultAsync(t => t.Id == taskId);

        if (task == null)
            throw new Exception($"TicketTask with Id {taskId} not found.");

        var user = await _db.Users.FindAsync(userId);
        if (user == null)
            throw new Exception($"User with Id {userId} not found.");

        task.UserId = userId;
        await _db.SaveChangesAsync();

        return new TicketTaskDto
        {
            Id = task.Id,
            Description = task.Description,
            UserId = task.UserId,
        };
    }


    public async Task<List<TicketTaskDto>> ListTicketTasksAsync(int? assignedUserId = null)
    {
        var query = _db.TicketTasks.AsQueryable();

        if (assignedUserId.HasValue)
        {
            query = query.Where(t => t.UserId == assignedUserId.Value);
        }

        var tasks = await query
            .Include(t => t.User)
            .Include(t => t.Ticket)
            .ToListAsync();

        return tasks.Select(t => new TicketTaskDto
        {
            Id = t.Id,
            Description = t.Description,
            TicketId = t.TicketId,
            UserId = t.UserId,
        }).ToList();
    }


    public async Task<List<TicketTask>> ListTasksForTicketAsync(int ticketId)
    {
        return await _db.TicketTasks
            .Where(t => t.TicketId == ticketId)
            .Include(t => t.User)
            .ToListAsync();
    }
    
    public async Task<TicketTaskDto?> GetTicketTaskByIdAsync(int taskId)
    {
        var task = await _db.TicketTasks
            .Include(t => t.User)
            .Include(t => t.Ticket)
            .FirstOrDefaultAsync(t => t.Id == taskId);

        if (task == null) return null;

        return new TicketTaskDto
        {
            Id = task.Id,
            Description = task.Description,
            TicketId = task.TicketId,
            UserId = task.UserId,
        };
    }
}
