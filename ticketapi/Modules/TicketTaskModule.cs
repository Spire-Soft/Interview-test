using Ticketapi.Data;
using Ticketapi.Models.DTOs;
using Ticketapi.Services;

namespace Ticketapi.Modules;

public class TicketTaskModule : IModule
{
    public void MapEndpoints(IEndpointRouteBuilder endpoints)
    {
        var taskGroup = endpoints.MapGroup("v1/ticket-tasks").WithTags("Ticket Tasks").RequireCors("AllowAngularClient");

        taskGroup.MapPost("/", async (CreateTicketTaskDto createTaskDto, TicketTaskService service, TicketDbContext db) =>
        {
            var ticketTask = await service.CreateTicketTask(db, createTaskDto);
            return ticketTask != null ? Results.Created($"/v1/ticket-tasks/{ticketTask.Id}", ticketTask)
                                     : Results.BadRequest(new { Message = "Failed to create ticket task" });
        })
        .WithName("CreateTicketTask")
        .WithSummary("Create a new subtask for a ticket");

        taskGroup.MapPost("/assign", async (AssignTicketTaskDto assignmentDto, TicketTaskService service, TicketDbContext db) =>
        {
            var result = await service.AssignTicketTaskToUser(db, assignmentDto);
            return result ? Results.Ok(new { Message = "Ticket task assigned successfully" })
                         : Results.BadRequest(new { Message = "Failed to assign ticket task" });
        })
        .WithName("AssignTicketTaskToUser")
        .WithSummary("Assign a ticket task to a user");
    }

    public void RegisterServices(IServiceCollection services)
    {
        services.AddScoped<TicketTaskService>();
    }
}