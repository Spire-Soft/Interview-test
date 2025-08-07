using Ticketapi.Data;
using Ticketapi.Services;

namespace Ticketapi.Modules;

public class DashboardModule : IModule
{
    public void MapEndpoints(IEndpointRouteBuilder endpoints)
    {
        var dashboardGroup = endpoints
            .MapGroup("v1/dashboard")
            .WithTags("Dashboard")
            .RequireCors("AllowAngularClient"); // ✅ Apply CORS here

        dashboardGroup.MapGet("/stats", async (DashboardService service, TicketDbContext db) =>
        {
            var stats = await service.GetDashboardStats(db);
            return Results.Ok(stats);
        })
        .WithName("GetDashboardStats")
        .WithSummary("Get dashboard statistics including project and ticket counts");
    }


    public void RegisterServices(IServiceCollection services)
    {
        services.AddScoped<DashboardService>();
    }
}