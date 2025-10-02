using Ticketapi.Services;
using Ticketapi.Models;

namespace Ticketapi.Modules;

public class ProjectModule : IModule
{
    public void RegisterServices(IServiceCollection services)
    {
        services.AddScoped<ProjectService>();
    }

    public void MapEndpoints(IEndpointRouteBuilder endpoints)
    {
    
        endpoints.MapGet("/projects", async (ProjectService service) =>
        {
            var projects = await service.ListProjectsAsync();
            return Results.Ok(projects);
        })
        .WithName("GetProjects")
        .WithTags("Projects");


        endpoints.MapGet("/projects/{projectId}", async (ProjectService service, int projectId) =>
        {
            var project = await service.GetProjectByIdAsync(projectId);
            return project is not null ? Results.Ok(project) : Results.NotFound();
        })
        .WithName("GetProjectById")
        .WithTags("Projects");

        endpoints.MapPost("/projects/{projectId}/assign/{userId}", async (ProjectService service, int projectId, int userId) =>
        {
            await service.AssignProjectToUserAsync(projectId, userId);
            return Results.NoContent();
        })
        .WithName("AssignProjectToUser")
        .WithTags("Projects");
    }
}
