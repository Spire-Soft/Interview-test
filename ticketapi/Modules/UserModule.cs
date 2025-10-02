using Ticketapi.Services;
using Ticketapi.Models;

namespace Ticketapi.Modules;

public class UserModule : IModule
{
    public void RegisterServices(IServiceCollection services)
    {
        services.AddScoped<UserService>();
    }

    public void MapEndpoints(IEndpointRouteBuilder endpoints)
    {

        endpoints.MapGet("/users", async (UserService service) =>
        {
            var users = await service.ListUsersAsync();
            return Results.Ok(users);
        })
        .WithName("GetUsers")
        .WithTags("Users");


        endpoints.MapGet("/users/{userId}", async (UserService service, int userId) =>
        {
            var user = await service.GetUserByIdAsync(userId);
            return user is not null ? Results.Ok(user) : Results.NotFound();
        })
        .WithName("GetUserById")
        .WithTags("Users");
    }
}
