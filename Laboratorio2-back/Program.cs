using CoreWCF;
using CoreWCF.Configuration;
using CoreWCF.Description;
using Microsoft.EntityFrameworkCore;
using Laboratorio2.Data;
using Laboratorio2.Services;

var builder = WebApplication.CreateBuilder(args);

// Entity Framework
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(
        "Host=localhost;Port=5432;Database=SOA;Username=postgres;Password=admin04"
    )
);

// CoreWCF Services
builder.Services.AddServiceModelServices();
builder.Services.AddServiceModelMetadata();

// Configure ServiceMetadataBehavior for HTTP GET
builder.Services.Configure<ServiceMetadataBehavior>(options =>
{
    options.HttpGetEnabled = true;
});

// Register Services
builder.Services.AddScoped<TipoProductoService>();
builder.Services.AddScoped<ProductoService>();

// CORS (Angular)
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

app.UseCors("AllowAngular");

app.UseServiceModel(serviceBuilder =>
{
    // TipoProductoService
    serviceBuilder.AddService<TipoProductoService>();
    serviceBuilder.AddServiceEndpoint<TipoProductoService, ITipoProductoService>(
        new BasicHttpBinding { MaxReceivedMessageSize = 2147483647 },
        "/TipoProductoService.svc"
    );

    // ProductoService
    serviceBuilder.AddService<ProductoService>();
    serviceBuilder.AddServiceEndpoint<ProductoService, IProductoService>(
        new BasicHttpBinding { MaxReceivedMessageSize = 2147483647 },
        "/ProductoService.svc"
    );
});
var serviceMetadata = app.Services.GetRequiredService<ServiceMetadataBehavior>();
serviceMetadata.HttpGetEnabled = true;s
app.Run();
