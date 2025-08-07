using Ticketapi.Data;
using Ticketapi.Models.DTOs;
using Ticketapi.Services;

namespace Ticketapi.Modules;

public class UserModule : IModule
{
    public void MapEndpoints(IEndpointRouteBuilder endpoints)
    {
        var userGroup = endpoints.MapGroup("v1/users").WithTags("Users").RequireCors("AllowAngularClient");

        userGroup.MapPost("/assign-project", async (AssignProjectDto assignmentDto, UserService service, TicketDbContext db) =>
        {
            var result = await service.AssignProjectToUser(db, assignmentDto);
            return result ? Results.Ok(new { Message = "Project assigned successfully" }) 
                         : Results.BadRequest(new { Message = "Failed to assign project" });
        })
        .WithName("AssignProjectToUser")
        .WithSummary("Assign a project to a user");

        userGroup.MapGet("/with-tickets", async (UserService service, TicketDbContext db) =>
        {
            var usersWithTickets = await service.GetAllUsersWithTickets(db);
            return Results.Ok(usersWithTickets);
        })
        .WithName("GetAllUsersWithTickets")
        .WithSummary("Get all users with their assigned tickets and tasks");

    }

    public void RegisterServices(IServiceCollection services)
    {
        services.AddScoped<UserService>();
    }
}