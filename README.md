# Project Reina — WMMT6RR Fan-Made Port (Install & Resource Import Guide)

> **Project Reina** is a fan-made WMMT6RR game built with the Godot engine, playable on Android and iOS (a PC version is in the works). This repository hosts its bilingual (English / 中文) installation guides — installing the game and importing the resource ZIP.
>
> **Project Reina** 是一款用 Godot 引擎制作的 WMMT6RR 饭制游戏，支持安卓与 iOS（PC 版也在制作中）。本仓库为其双语安装指南，涵盖游戏安装与资源 ZIP 导入流程。

**Platforms / 平台**

- Android — <https://xraynet.github.io/project-reina-wmmt6rr-godot/android.html>
- iOS — <https://xraynet.github.io/project-reina-wmmt6rr-godot/ios.html>

**Markdown versions / Markdown 版**

- Android — [android-guide.md](android-guide.md)
- iOS — [ios-guide.md](ios-guide.md)

![Visitor counter](https://count.getloli.com/get/@project-reina-wmmt6rr?theme=rule34)

## Disclaimer / 免责说明

These guides cover a **fan-made, unofficial mobile port**. It is not affiliated with, endorsed by, or sponsored by the original game's publishers or rights holders. All game names, assets, and trademarks belong to their respective owners.

本指南对应一款**饭制非官方移动端移植版**，与原作发行方 / 权利方无关联，亦未获得其授权或背书；游戏名称、素材及商标均归各自权利人所有。

## Online preview / 在线预览

- GitHub Pages: <https://xraynet.github.io/project-reina-wmmt6rr-godot/>
- Repository: <https://github.com/xraynet/project-reina-wmmt6rr-godot>

The page includes an **EN / 中文** toggle in the top-right corner.
页面右上角可切换英文 / 中文。

## What the guides cover / 指南内容

**Android**

1. **Install the game** — Locate the installer (APK) in your file manager and tap it to install.
2. **Prepare the files** — Resource pack (required) and Story Mode DLC (optional); keep both as ZIP.
3. **Import the resources** — Either tap `Choose Resource ZIP` in-game, or put the ZIP into `Project Reina/input/` without extracting. Reopen the game and it unpacks automatically.
4. **Enter the game** — The car-select screen loads.

**iOS**

Same flow, with one extra prerequisite: the iOS build is not on the App Store, so it has to be sideloaded with your own signing method. **Reina does not provide or recommend a specific signing method — you need to find one yourself.** Screenshots on the iOS page currently reuse the Android ones as illustrations.

## Screenshots / 截图

| File manager | Resource import | Car select |
| --- | --- | --- |
| ![File manager](assets/file-manager.jpg) | ![Resource import](assets/import-progress.jpg) | ![Car select](assets/car-select.jpg) |

## Repository structure / 仓库结构

```
.
├── index.html       # Platform picker / 平台入口
├── android.html     # Android guide / 安卓指南
├── ios.html         # iOS guide / iOS 指南
└── assets/          # Screenshots used by the guides / 截图素材
```

## Run locally / 本地预览

The page is fully static with no build step. Open `index.html` directly in a browser, or serve the folder locally:

页面为纯静态页面，无需构建。可直接用浏览器打开 `index.html`，或在目录下起本地服务：

```bash
# Python
python -m http.server 8000

# Then open http://localhost:8000
```

## Credits / 制作署名

- Web guide: **[Sonic](https://github.com/xraynet)**
- Tutorial: **Saku**
- Game development: **Maplegoat**

网页指南：[Sonic](https://github.com/xraynet) · 教程：Saku · 游戏开发：Maplegoat

## Notes / 注意事项

- Keep the ZIPs compressed — the game reads the ZIP directly and unpacks it itself.
- The resource pack is required; the Story Mode DLC is optional.
- Leave enough free storage space for the unpacked resources.
- 保持 ZIP 压缩状态，游戏会自行解包；资源包必装，故事模式 DLC 可选，并预留足够剩余空间。
