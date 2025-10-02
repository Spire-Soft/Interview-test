using Ticketapi.Services;
using Ticketapi.Models;

namespace Ticketapi.Modules;

// DTO for creating a ticket
public record CreateTicketRequest(int ProjectId, string Description, int? AssignedUserId);

public class TicketModule : IModule
{
    public void RegisterServices(IServiceCollection services)
    {
        services.AddScoped<TicketService>();
    }

    public void MapEndpoints(IEndpointRouteBuilder endpoints)
    {

        // List all tickets, optionally filtered by assigned user
        endpoints.MapGet("/tickets", async (TicketService service, int? assignedUserId) =>
        {
            var tickets = await service.ListTicketsAsync(assignedUserId);
            return Results.Ok(tickets);
        })
        .WithName("ListTickets")
        .WithTags("Tickets");

        // Get a single ticket by ID
        endpoints.MapGet("/tickets/{ticketId}", async (TicketService service, int ticketId) =>
        {
            var ticket = await service.GetTicketByIdAsync(ticketId);
            return ticket is not null ? Results.Ok(ticket) : Results.NotFound();
        })
        .WithName("GetTicketById")
        .WithTags("Tickets");

        // Create a new ticket
        endpoints.MapPost("/tickets", async (TicketService service, CreateTicketRequest request) =>
        {
            var ticket = await service.AddTicketAsync(
                request.ProjectId,
                request.Description,
                request.AssignedUserId
            );

            return Results.Created($"/tickets/{ticket.Id}", ticket); // 201 Created with location
        })
        .WithName("CreateTicket")
        .WithTags("Tickets");

        // Assign a user to a ticket
        endpoints.MapPost("/tickets/{ticketId}/assign/{userId}", async (TicketService service, int ticketId, int userId) =>
        {
            var ticket = await service.AssignTicketToUserAsync(ticketId, userId);
            return Results.Ok(ticket); // 200 OK with updated ticket
        })
        .WithName("AssignTicketToUser")
        .WithTags("Tickets");



    }
}
