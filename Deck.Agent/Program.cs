using System.Runtime.InteropServices;

var builder = WebApplication.CreateBuilder(args);
builder.WebHost.UseUrls("http://0.0.0.0:5050");

var app = builder.Build();
app.UseDefaultFiles();
app.UseStaticFiles();

app.MapGet("/api/ping", () => new { machine = Environment.MachineName, time = DateTime.Now });
app.MapPost("/api/volume/up", () =>
{
	Keys.Press(Keys.VK_VOLUME_UP);
	return Results.NoContent();
});
app.MapPost("/api/volume/down", () =>
{
	Keys.Press(Keys.VK_VOLUME_DOWN);
	return Results.Ok();
});
app.MapPost("/api/volume/mute", () =>
{
	Keys.Press(Keys.VK_VOLUME_MUTE);
	return Results.Ok();
});

app.Run();

static class Keys
{
	public const byte VK_VOLUME_MUTE = 0xAD;
	public const byte VK_VOLUME_DOWN = 0xAE;
	public const byte VK_VOLUME_UP = 0xAF;
	const uint KEYEVENTF_KEYUP = 0x0002;

	[DllImport("user32.dll")]

	static extern void keybd_event(byte bVk, byte bScan, uint dwFlags, UIntPtr dwExtraInfo);

	public static void Press(byte vk)
	{
		keybd_event(vk, 0, 0, UIntPtr.Zero);               // натиснути
		keybd_event(vk, 0, KEYEVENTF_KEYUP, UIntPtr.Zero); // відпустити
	}
}
