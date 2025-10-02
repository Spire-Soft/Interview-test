using Ticketapi.Services;
using Ticketapi.Models;

namespace Ticketapi.Modules;

public record CreateTicketTaskRequest(string Description, int? AssignedUserId);

public class TicketTaskModule : IModule
{
    public void RegisterServices(IServiceCollection services)
    {
        services.AddScoped<TicketTaskService>();
    }

    public void MapEndpoints(IEndpointRouteBuilder endpoints)
    {


        endpoints.MapGet("/tasks", async (TicketTaskService service, int? assignedUserId) =>
        {
            var tasks = await service.ListTicketTasksAsync(assignedUserId);
            return Results.Ok(tasks);
        })
        .WithName("ListTicketTasks")
        .WithTags("TicketTasks");


        endpoints.MapGet("/tasks/{taskId}", async (TicketTaskService service, int taskId) =>
        {
            var task = await service.GetTicketTaskByIdAsync(taskId);
            return task != null ? Results.Ok(task) : Results.NotFound();
        })
        .WithName("GetTicketTaskById")
        .WithTags("TicketTasks");


        endpoints.MapPost("/tickets/{ticketId}/tasks", async (TicketTaskService service, int ticketId, CreateTicketTaskRequest request) =>
        {
            var task = await service.AddTicketTaskAsync(ticketId, request.Description, request.AssignedUserId);
            return Results.Created($"/tickets/{ticketId}/tasks/{task.Id}", task);
        })
        .WithName("AddTicketTask")
        .WithTags("TicketTasks");


        endpoints.MapPost("/tasks/{taskId}/assign/{userId}", async (TicketTaskService service, int taskId, int userId) =>
        {
            var task = await service.AssignTicketTaskToUserAsync(taskId, userId);
            return Results.Ok(task);
        })
        .WithName("AssignTicketTaskToUser")
        .WithTags("TicketTasks");


        endpoints.MapGet("/tickets/{ticketId}/tasks", async (TicketTaskService service, int ticketId) =>
        {
            var tasks = await service.ListTasksForTicketAsync(ticketId);
            return Results.Ok(tasks);
        })
        .WithName("ListTicketTasksForTicket")
        .WithTags("TicketTasks");
    }
}
