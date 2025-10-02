using Microsoft.EntityFrameworkCore;
using Ticketapi;
using Ticketapi.Data;
using Ticketapi.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngularClient",
        policy => policy
            .WithOrigins("http://localhost:4200")
            .AllowAnyHeader()
            .AllowAnyMethod());
});


builder.Services.AddDbContext<TicketDbContext>(options => 
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddScoped<TicketService>();
builder.Services.AddScoped<TicketTaskService>();
builder.Services.AddScoped<ProjectService>();
builder.Services.AddScoped<UserService>();

var moduleType = typeof(IModule);
var modules = AppDomain.CurrentDomain.GetAssemblies()
    .SelectMany(s => s.GetTypes())
    .Where(p => moduleType.IsAssignableFrom(p) && !p.IsInterface)
    .Select(Activator.CreateInstance)
    .Cast<IModule>()
    .ToList();


foreach (var module in modules)
{
    module.RegisterServices(builder.Services);
}


builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();


app.UseCors("AllowAngularClient");

foreach (var module in modules)
{
    module.MapEndpoints(app);
}


if (app.Environment.IsDevelopment())
{
    app.Use(async (context, next) => 
    {
        if(context.Request.Path == "/")
        {
            context.Response.Redirect("/swagger");
            return;
        }
        await next();
    });

    app.UseSwagger();
    app.UseSwaggerUI();
}


app.Run();
