using Microsoft.EntityFrameworkCore;
using Ticketapi.Models;

namespace Ticketapi.Data;

public class TicketDbContext(DbContextOptions<TicketDbContext> options) : DbContext(options)
{
    public DbSet<Project> Projects { get; set; }
    public DbSet<User> Users { get; set; }
    public DbSet<Ticket> Tickets { get; set; }
    public DbSet<TicketTask> TicketTasks { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Configure Project relationships
        modelBuilder.Entity<Project>()
            .HasMany(p => p.Tickets)
            .WithOne(t => t.Project)
            .HasForeignKey(t => t.ProjectId)
            .OnDelete(DeleteBehavior.Cascade);

        // Configure User relationships
        modelBuilder.Entity<User>()
            .HasMany(u => u.AssignedTickets)
            .WithOne(t => t.User)
            .HasForeignKey(t => t.UserId)
            .OnDelete(DeleteBehavior.SetNull);

        modelBuilder.Entity<User>()
            .HasMany(u => u.AssignedTicketTasks)
            .WithOne(tt => tt.User)
            .HasForeignKey(tt => tt.UserId)
            .OnDelete(DeleteBehavior.SetNull);

        // Configure Ticket relationships
        modelBuilder.Entity<Ticket>()
            .HasMany(t => t.TicketTasks)
            .WithOne(tt => tt.Ticket)
            .HasForeignKey(tt => tt.TicketId)
            .OnDelete(DeleteBehavior.Cascade);

        // Configure many-to-many relationship between Projects and Users
        modelBuilder.Entity<Project>()
            .HasMany(p => p.Users)
            .WithMany(u => u.Projects)
            .UsingEntity(j =>
            {
                j.ToTable("ProjectsUsers");
                j.HasData(
                    new { ProjectsId = 1, UsersId = 2 },
                    new { ProjectsId = 1, UsersId = 1 },
                    new { ProjectsId = 2, UsersId = 3 }
                );
            });

        modelBuilder.Entity<Project>().HasData(Seeder.SeedProjects());
        modelBuilder.Entity<User>().HasData(Seeder.SeedUsers());
        modelBuilder.Entity<Ticket>().HasData(Seeder.SeedTickets());
        modelBuilder.Entity<TicketTask>().HasData(Seeder.SeedTicketTasks());

    }
}