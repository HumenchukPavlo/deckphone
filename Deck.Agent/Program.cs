var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/", () => "Hello World!");

app.MapGet("/api/ping", () => new { machine = Environment.MachineName, time = DateTime.Now });

app.Run();
