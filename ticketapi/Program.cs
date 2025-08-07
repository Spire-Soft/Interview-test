using Microsoft.EntityFrameworkCore;
using Ticketapi;
using Ticketapi.Data;

var builder = WebApplication.CreateBuilder(args);

// Connect SQLite database
builder.Services.AddDbContext<TicketDbContext>(options => options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngularClient",
        policy =>
        {
            policy.WithOrigins("http://localhost:4200")
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

//Extract all the modules
var moduleType = typeof(IModule);
var modules = AppDomain.CurrentDomain.GetAssemblies()
    .SelectMany(s => s.GetTypes())
    .Where(p => moduleType.IsAssignableFrom(p) && !p.IsInterface)
    .Select(Activator.CreateInstance)
    .Cast<IModule>()
    .ToList();

// Register all the services
foreach (var module in modules)
{
    module.RegisterServices(builder.Services);
}

// Add services to the container.
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

app.UseRouting(); // Optional but recommended for endpoint resolution
app.UseCors("AllowAngularClient"); // Always before endpoints

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();

    app.Use(async (context, next) =>
    {
        if (context.Request.Path == "/")
        {
            context.Response.Redirect("/swagger");
            return;
        }

        await next();
    });
}

foreach (var module in modules)
{
    module.MapEndpoints(app);
}

app.Run();


