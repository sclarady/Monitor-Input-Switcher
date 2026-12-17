# Monitor Input Switcher

Switch your monitor between HDMI, DisplayPort and other inputs from your Linux desktop, without reaching for the buttons on the monitor.

![Monitor Input Switcher with an example monitor](docs/assets/app.png)

Made for KDE (KDE Neon). It uses [ddcutil](https://www.ddcutil.com/) and works on both Wayland and X11.

## Install

1. If your monitor's own menu has a **DDC/CI** setting, turn it on.
2. Install what it needs:

   ```sh
   sudo apt update
   sudo apt install ddcutil python3-pyqt6
   ```

3. Download [monitor-input-switcher.zip](docs/downloads/monitor-input-switcher.zip), extract it, open a terminal in the extracted folder and run:

   ```sh
   bash install.sh
   ```

4. Open **Monitor Input Switcher** from the application menu.

## Use

Pick the monitor, pick the input, and click **Switch input**. Have the other source plugged in and turned on the first time.

Some monitors stop answering this computer once they leave its input. To come back, use the monitor's button or similar software on the other computer.

If your monitor does not list its inputs, the app offers common HDMI and DisplayPort codes. **Enter input code** lets you type one yourself, such as a USB-C code.

## Troubleshooting

**No monitors found.** Run `ddcutil detect` and `ddcutil environment`. If they say i2c-dev is missing, run `sudo modprobe i2c-dev` and try again. Some docks, KVM switches and adapters block DDC/CI, so try a direct cable.

**The app will not open.** Give it its own copy of PyQt6:

```sh
sudo apt install python3-venv
app="$HOME/.local/share/monitor-input-switcher"
/usr/bin/python3 -m venv "$app/venv"
"$app/venv/bin/python" -m pip install --only-binary=:all: PyQt6
sed -i.bak "s|^Exec=/usr/bin/python3 |Exec=$app/venv/bin/python |" \
  "$HOME/.local/share/applications/monitor-input-switcher.desktop"
```

## Remove

Delete `monitor-input-switcher/` and `applications/monitor-input-switcher.desktop` from `~/.local/share`.

## License

Copyright (C) 2026 Shawn M. Clarady. GPL-3.0; see [LICENSE](LICENSE). No warranty.
