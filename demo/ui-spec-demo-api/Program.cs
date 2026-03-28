using System.Text.Json;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.WithOrigins("http://localhost:4105", "http://localhost:4106")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

app.UseCors();

app.MapGet("/api/demo/suppliers-list-spec", (IWebHostEnvironment env) => ReadUiSpecJson(env, "suppliers-list-spec.json"));

app.MapGet("/api/demo/suppliers-create-form-spec", (IWebHostEnvironment env) => ReadUiSpecJson(env, "suppliers-create-form-spec.json"));

app.Run();

static IResult ReadUiSpecJson(IWebHostEnvironment env, string fileName)
{
    var path = Path.Combine(env.ContentRootPath, "Specs", fileName);

    if (!File.Exists(path))
    {
        return Results.Problem(detail: $"Missing spec file at {path}.", statusCode: 500);
    }

    var json = File.ReadAllText(path);

    try
    {
        JsonDocument.Parse(json);
    }
    catch (JsonException exception)
    {
        return Results.Problem(detail: exception.Message, statusCode: 500);
    }

    return Results.Text(json, "application/json; charset=utf-8");
}
