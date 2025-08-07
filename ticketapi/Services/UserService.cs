using Microsoft.EntityFrameworkCore;
using Ticketapi.Data;
using Ticketapi.Models;
using Ticketapi.Models.DTOs;

namespace Ticketapi.Services;

public class UserService
{
    public async Task<List<User>> GetUsers(TicketDbContext db)
    {
        return await db.Users.Include(u => u.Projects).ToListAsync();
    }

    public async Task<User?> GetUserById(TicketDbContext db, int userId)
    {
        return await db.Users
            .Include(u => u.Projects)
            .FirstOrDefaultAsync(u => u.Id == userId);
    }

    public async Task<bool> AssignProjectToUser(TicketDbContext db, AssignProjectDto assignmentDto)
    {
        var user = await db.Users.Include(u => u.Projects)
            .FirstOrDefaultAsync(u => u.Id == assignmentDto.UserId);
        
        var project = await db.Projects.FindAsync(assignmentDto.ProjectId);

        if (user == null || project == null)
            return false;

        if (user.Projects.Any(p => p.Id == assignmentDto.ProjectId))
            return true; // Already assigned

        user.Projects.Add(project);
        await db.SaveChangesAsync();
        return true;
    }

    public async Task<UserWithTicketsDto?> GetUserWithAssignedTickets(TicketDbContext db, int userId)
    {
        var user = await db.Users.FindAsync(userId);
        if (user == null) return null;

        var assignedTickets = await db.Tickets
            .Where(t => t.UserId == userId)
            .Include(t => t.Project)
            .Select(t => new TicketDto
            {
                Id = t.Id,
                Description = t.Description,
                ProjectId = t.ProjectId,
                ProjectName = db.Projects.Where(p => p.Id == t.ProjectId).Select(p => p.Name).FirstOrDefault() ?? ""
            })
            .ToListAsync();

        var assignedTicketTasks = await db.TicketTasks
            .Where(tt => tt.UserId == userId)
            .Select(tt => new TicketTaskDto
            {
                Id = tt.Id,
                Description = tt.Description,
                TicketId = tt.TicketId,
                TicketDescription = db.Tickets.Where(t => t.Id == tt.TicketId).Select(t => t.Description).FirstOrDefault() ?? ""
            })
            .ToListAsync();

        return new UserWithTicketsDto
        {
            Id = user.Id,
            Name = user.Name,
            AssignedTickets = assignedTickets,
            AssignedTicketTasks = assignedTicketTasks
        };
    }

    public async Task<List<UserWithTicketsDto>> GetAllUsersWithTickets(TicketDbContext db)
    {
        var users = await db.Users.ToListAsync();
        var result = new List<UserWithTicketsDto>();

        foreach (var user in users)
        {
            var userWithTickets = await GetUserWithAssignedTickets(db, user.Id);
            if (userWithTickets != null)
            {
                result.Add(userWithTickets);
            }
        }

        return result;
    }
}