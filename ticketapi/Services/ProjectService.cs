using Microsoft.EntityFrameworkCore;
using Ticketapi.Data;
using Ticketapi.DTOs;
using Ticketapi.Models;

namespace Ticketapi.Services;

public class ProjectService
{
    private readonly TicketDbContext _db;

    public ProjectService(TicketDbContext db)
    {
        _db = db;
    }

        // List all projects using DTOs to avoid circular references
    public async Task<List<ProjectDto>> ListProjectsAsync()
    {
        var projects = await _db.Projects
            .Include(p => p.Users)
            .Include(p => p.Tickets)
            .ToListAsync();

        return projects.Select(project => new ProjectDto
        {
            Id = project.Id,
            Name = project.Name,
            UserIds = project.Users.Select(u => u.Id).ToList(),
            TicketIds = project.Tickets.Select(t => t.Id).ToList()
        }).ToList();
    }

    // Get a project by ID using DTO to avoid circular references
    public async Task<ProjectDto?> GetProjectByIdAsync(int projectId)
    {
        var project = await _db.Projects
            .Include(p => p.Users)
            .Include(p => p.Tickets)
            .FirstOrDefaultAsync(p => p.Id == projectId);

        if (project == null) return null;

        return new ProjectDto
        {
            Id = project.Id,
            Name = project.Name,
            UserIds = project.Users.Select(u => u.Id).ToList(),
            TicketIds = project.Tickets.Select(t => t.Id).ToList()
        };
    }

    // Assign a project to a user
    public async Task AssignProjectToUserAsync(int projectId, int userId)
    {
        var project = await _db.Projects
            .Include(p => p.Users)
            .FirstOrDefaultAsync(p => p.Id == projectId);

        if (project == null)
            throw new Exception($"Project with Id {projectId} not found.");

        var user = await _db.Users.FindAsync(userId);
        if (user == null)
            throw new Exception($"User with Id {userId} not found.");

        if (!project.Users.Contains(user))
        {
            project.Users.Add(user);
            await _db.SaveChangesAsync();
        }
    }


}
