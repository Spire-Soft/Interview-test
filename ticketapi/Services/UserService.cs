using Microsoft.EntityFrameworkCore;
using Ticketapi.Data;
using Ticketapi.DTOs;

namespace Ticketapi.Services;

public class UserService
{
    private readonly TicketDbContext _db;

    public UserService(TicketDbContext db)
    {
        _db = db;
    }

    // Get user by ID
    public async Task<UserDto?> GetUserByIdAsync(int userId)
    {
        var user = await _db.Users
            .Include(u => u.Projects)
            .Include(u => u.Tickets)
            .Include(u => u.TicketTasks)
            .FirstOrDefaultAsync(u => u.Id == userId);

        if (user == null) return null;

        return new UserDto
        {
            Id = user.Id,
            Name = user.Name,
            ProjectIds = user.Projects.Select(p => p.Id).ToList(),
            TicketIds = user.Tickets.Select(t => t.Id).ToList(),
            TicketTaskIds = user.TicketTasks.Select(tt => tt.Id).ToList()
        };
    }

    // Get all users
    public async Task<List<UserDto>> ListUsersAsync()
    {
        var users = await _db.Users
            .Include(u => u.Projects)
            .Include(u => u.Tickets)
            .Include(u => u.TicketTasks)
            .ToListAsync();

        return users.Select(user => new UserDto
        {
            Id = user.Id,
            Name = user.Name,
            ProjectIds = user.Projects.Select(p => p.Id).ToList(),
            TicketIds = user.Tickets.Select(t => t.Id).ToList(),
            TicketTaskIds = user.TicketTasks.Select(tt => tt.Id).ToList()
        }).ToList();
    }

}
