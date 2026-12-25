using System.Runtime.InteropServices;

static class PipWindow
{
	const int GWL_EXSTYLE = -20;      // where Windows keeps the window's extended style flags
	const int WS_EX_TOPMOST = 0x8;    // flag: always on top

	[DllImport("user32.dll", CharSet = CharSet.Unicode)]
	static extern IntPtr FindWindowEx(IntPtr parent, IntPtr after, string className, string? title);
	[DllImport("user32.dll")]
	static extern bool IsWindowVisible(IntPtr window);
	[DllImport("user32.dll")]
	static extern int GetWindowTextLength(IntPtr window);
	[DllImport("user32.dll")]
	static extern int GetWindowLong(IntPtr window, int index);

	public static IntPtr Find()
	{
		IntPtr window = IntPtr.Zero;
		while (true)
		{
			window = FindWindowEx(IntPtr.Zero, window, "Chrome_WidgetWin_1", null);
			if (window == IntPtr.Zero) return IntPtr.Zero;    // no more windows, PiP not found

			bool isReal = IsWindowVisible(window) && GetWindowTextLength(window) > 0;
			if (isReal && Has(window, WS_EX_TOPMOST)) return window;    // this is the PiP window
		}
	}

	static bool Has(IntPtr window, int flag)
	{
		return (GetWindowLong(window, GWL_EXSTYLE) & flag) != 0;
	}
}