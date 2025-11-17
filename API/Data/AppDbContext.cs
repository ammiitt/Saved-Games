using System;
using API.Entity;
using Microsoft.EntityFrameworkCore;

namespace API.Data;

public class AppDbContext(DbContextOptions options):DbContext(options)
{
    public DbSet<AppUser> Users { get; set; }
};


// Another way of writing
/*public class AppDbContext: DbContext
{
    public AppDbContext(DbContextOptions options) : base(options);
};*/
