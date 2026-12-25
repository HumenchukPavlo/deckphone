using System.Runtime.InteropServices;

static class PipWindow
{
	const int GWL_EXSTYLE = -20;      // where Windows keeps the window's extended style flags
	const int WS_EX_TOPMOST = 0x8;    // flag: always on top
	const int WS_EX_TRANSPARENT = 0x20; // flag: mous doesn`t see the pip
	const int WS_EX_layered = 0x80000; // can be semi transparent

	[DllImport("user32.dll", CharSet = CharSet.Unicode)]
	static extern IntPtr FindWindowEx(IntPtr parent, IntPtr after, string className, string? title);
	[DllImport("user32.dll")]
	static extern bool IsWindowVisible(IntPtr window);
	[DllImport("user32.dll")]
	static extern int GetWindowTextLength(IntPtr window);
	[DllImport("user32.dll")]
	static extern int GetWindowLong(IntPtr window, int index);
	[DllImport("user32.dll")]
	static extern int SetWindowLong(IntPtr window, int index, int flags);
	[DllImport("user32.dll")]
	static extern bool SetLayeredWindowAttributes(IntPtr window, uint color, byte opacity, uint mode);

	public static IntPtr Find()
	{
		IntPtr window = IntPtr.Zero;
		while (true)
		{
			window = FindWindowEx(IntPtr.Zero, window, "Chrome_WidgetWin_1", null);
			if (window == IntPtr.Zero) return IntPtr.Zero;    // no more windows, PiP not found

			bool isReal = IsWindowVisible(window) && GetWindowTextLength(window) > 0;
			if (isReal && IsTopmost(window) && !WindowPin.IsPinned(window)) return window;    // this is the PiP window
		}
	}

	public static bool IsTopmost(IntPtr window)
	{
		return Has(window, WS_EX_TOPMOST);
	}

	static bool Has(IntPtr window, int flag)
	{
		return (GetWindowLong(window, GWL_EXSTYLE) & flag) != 0;
	}

	public static bool IsOn()
	{
		return Has(Find(), WS_EX_TRANSPARENT);
	}
	public static void Switch(IntPtr window, bool on)
	{
		int flags = GetWindowLong(window, GWL_EXSTYLE);
		if (on)
		{
			flags = flags | WS_EX_TRANSPARENT | WS_EX_layered;
		}
		else
		{
			flags = flags & ~WS_EX_TRANSPARENT;
		}
		SetWindowLong(window, GWL_EXSTYLE, flags);

		byte opacity = on ? (byte)200 : (byte)255;
		SetLayeredWindowAttributes(window, 0, opacity, 2);
	}
}