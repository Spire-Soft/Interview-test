using Ticketapi.Services;
using Ticketapi.Models;

namespace Ticketapi.Modules;

// DTO for creating a ticket task
public record CreateTicketTaskRequest(string Description, int? AssignedUserId);

public class TicketTaskModule : IModule
{
    public void RegisterServices(IServiceCollection services)
    {
        services.AddScoped<TicketTaskService>();
    }

    public void MapEndpoints(IEndpointRouteBuilder endpoints)
    {
        // Add a ticket task
        endpoints.MapPost("/tickets/{ticketId}/tasks", async (TicketTaskService service, int ticketId, CreateTicketTaskRequest request) =>
        {
            var task = await service.AddTicketTaskAsync(ticketId, request.Description, request.AssignedUserId);
            return Results.Created($"/tickets/{ticketId}/tasks/{task.Id}", task);
        })
        .WithName("AddTicketTask")
        .WithTags("TicketTasks");

        // Assign a ticket task to a user
        endpoints.MapPost("/tasks/{taskId}/assign/{userId}", async (TicketTaskService service, int taskId, int userId) =>
        {
            var task = await service.AssignTicketTaskToUserAsync(taskId, userId);
            return Results.Ok(task);
        })
        .WithName("AssignTicketTaskToUser")
        .WithTags("TicketTasks");

        // List all tasks for a ticket
        endpoints.MapGet("/tickets/{ticketId}/tasks", async (TicketTaskService service, int ticketId) =>
        {
            var tasks = await service.ListTasksForTicketAsync(ticketId);
            return Results.Ok(tasks);
        })
        .WithName("ListTicketTasks")
        .WithTags("TicketTasks");
    }
}
