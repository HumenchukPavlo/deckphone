using System.Runtime.InteropServices;
using System.Text;

var builder = WebApplication.CreateBuilder(args);
builder.WebHost.UseUrls("http://0.0.0.0:5050");

var app = builder.Build();
app.UseDefaultFiles();
app.UseStaticFiles();

var isDiscordMuted = false;
var isScalingOn = false;

app.MapPost("/api/volume/up", () =>
{
	Keys.Press(Keys.VK_VOLUME_UP);
	return Results.Ok();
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

app.MapGet("/api/discord/state", () => new { muted = isDiscordMuted });
app.MapPost("/api/discord/mute", () =>
{
	Keys.Press(Keys.VK_DISCORD_MUTE);
	isDiscordMuted = !isDiscordMuted;
	return Results.Ok(new { muted = isDiscordMuted });
});

app.MapPost("/api/discord/disconnect", () =>
{
	Keys.Press(Keys.VK_DISCORD_DISCONNECT);
	return Results.Ok();
});

app.MapGet("/api/pip", () => new { found = PipWindow.Find() != IntPtr.Zero, on = PipWindow.IsOn() });
app.MapPost("/api/pip/toggle", () =>
{
	IntPtr pip = PipWindow.Find();
	if (pip == IntPtr.Zero)
	{
		return Results.NotFound();
	}

	bool on = !PipWindow.IsOn();
	PipWindow.Switch(pip, on);
	return Results.Ok(new { on });
});

app.MapGet("/api/pin", () => new { on = WindowPin.IsActivePinned() });
app.MapPost("/api/pin/toggle", () =>
{
	if (!WindowPin.Toggle())
	{
		return Results.NotFound();
	}
	else
	{
		return Results.Ok(new { on = WindowPin.IsActivePinned() });
	}
});
app.MapGet("/api/scaling", () => new { on = isScalingOn });
app.MapPost("/api/scaling/toggle", () =>
{
	Keys.Press(Keys.VK_SCALING_TOGGLE);
	isScalingOn = !isScalingOn;
	return Results.Ok(new { on = isScalingOn });
});

app.Run();

static class Keys
{
	public const byte VK_VOLUME_MUTE = 0xAD;
	public const byte VK_VOLUME_DOWN = 0xAE;
	public const byte VK_VOLUME_UP = 0xAF;
	public const byte VK_DISCORD_MUTE = 0x7C; // F13
	public const byte VK_DISCORD_DISCONNECT = 0x7D; // F14
	public const byte VK_SCALING_TOGGLE = 0x7E; // F15 LossLess scaling toggle
	const uint KEYEVENTF_KEYUP = 0x0002;

	[DllImport("user32.dll")]

	static extern void keybd_event(byte bVk, byte bScan, uint dwFlags, UIntPtr dwExtraInfo);

	public static void Press(byte vk)
	{
		keybd_event(vk, 0, 0, UIntPtr.Zero);               // натиснути
		keybd_event(vk, 0, KEYEVENTF_KEYUP, UIntPtr.Zero); // відпустити
	}
}
