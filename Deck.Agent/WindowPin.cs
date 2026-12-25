using System.Runtime.InteropServices;

static class WindowPin
{
	const string MARK = "DeckPhonePinned";    // invisible label on the window

	static readonly IntPtr HWND_TOPMOST = -1;      // place above all windows
	static readonly IntPtr HWND_NOTOPMOST = -2;    // back to normal
	const uint KEEP_SIZE_AND_PLACE = 0x1 | 0x2 | 0x10;    // no resize, no move, no focus change

	const int DWMWA_BORDER_COLOR = 34;
	const uint RED = 0x0006E1;              // Windows wants blue-green-red order
	const uint DEFAULT_COLOR = 0xFFFFFFFF;

	[DllImport("user32.dll")]
	static extern IntPtr GetForegroundWindow();
	[DllImport("user32.dll")]
	static extern IntPtr GetShellWindow();
	[DllImport("user32.dll")]
	static extern int GetWindowTextLength(IntPtr window);
	[DllImport("user32.dll")]
	static extern bool SetWindowPos(IntPtr window, IntPtr place, int x, int y, int width, int height, uint flags);
	[DllImport("user32.dll", CharSet = CharSet.Unicode)]
	static extern bool SetProp(IntPtr window, string name, IntPtr value);
	[DllImport("user32.dll", CharSet = CharSet.Unicode)]
	static extern IntPtr GetProp(IntPtr window, string name);
	[DllImport("user32.dll", CharSet = CharSet.Unicode)]
	static extern IntPtr RemoveProp(IntPtr window, string name);
	[DllImport("dwmapi.dll")]
	static extern int DwmSetWindowAttribute(IntPtr window, int attribute, ref uint value, int size);

	public static bool IsPinned(IntPtr window)
	{
		return GetProp(window, MARK) != IntPtr.Zero;
	}

	public static bool IsActivePinned()
	{
		return IsPinned(GetForegroundWindow());
	}

	// returns false when the active window can't be pinned
	public static bool Toggle()
	{
		IntPtr window = GetForegroundWindow();
		bool on = !IsPinned(window);
		if (on && !CanPin(window)) return false;

		IntPtr place = on ? HWND_TOPMOST : HWND_NOTOPMOST;
		if (!SetWindowPos(window, place, 0, 0, 0, 0, KEEP_SIZE_AND_PLACE)) return false;

		if (on) SetProp(window, MARK, 1);
		else RemoveProp(window, MARK);

		uint color = on ? RED : DEFAULT_COLOR;
		DwmSetWindowAttribute(window, DWMWA_BORDER_COLOR, ref color, sizeof(uint));
		return true;
	}

	static bool CanPin(IntPtr window)
	{
		bool isDesktop = window == GetShellWindow() || GetWindowTextLength(window) == 0;
		return !isDesktop && !PipWindow.IsTopmost(window);    // PiP and taskbar are already on top
	}
}