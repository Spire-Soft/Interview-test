using Ticketapi.Data;
using Ticketapi.Models.DTOs;
using Ticketapi.Services;

namespace Ticketapi.Modules;

public class TicketModule : IModule
{
    public void MapEndpoints(IEndpointRouteBuilder endpoints)
    {
        var ticketGroup = endpoints.MapGroup("v1/tickets").WithTags("Tickets").RequireCors("AllowAngularClient");

        ticketGroup.MapPost("/", async (CreateTicketDto createTicketDto, TicketService service, TicketDbContext db) =>
        {
            var ticket = await service.CreateTicket(db, createTicketDto);
            return ticket != null ? Results.Created($"/v1/tickets/{ticket.Id}", ticket)
                                 : Results.BadRequest(new { Message = "Failed to create ticket" });
        })
        .WithName("CreateTicket")
        .WithSummary("Create a new ticket for a project");

        ticketGroup.MapPost("/assign", async (AssignTicketDto assignmentDto, TicketService service, TicketDbContext db) =>
        {
            var result = await service.AssignTicketToUser(db, assignmentDto);
            return result ? Results.Ok(new { Message = "Ticket assigned successfully" })
                         : Results.BadRequest(new { Message = "Failed to assign ticket" });
        })
        .WithName("AssignTicketToUser")
        .WithSummary("Assign a ticket to a user");

        ticketGroup.MapGet("/assigned", async (TicketService service, TicketDbContext db) =>
        {
            var assignedTickets = await service.GetAssignedTickets(db);
            return Results.Ok(assignedTickets);
        })
        .WithName("GetAssignedTickets")
        .WithSummary("Get all assigned tickets");
    }

    public void RegisterServices(IServiceCollection services)
    {
        services.AddScoped<TicketService>();
    }
}