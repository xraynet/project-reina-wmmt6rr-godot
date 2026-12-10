# Project Reina — iOS Install & Resource Import Guide

[English](#english) · [中文](#中文)

> Fan-made, unofficial port of WMMT6RR built with the Godot engine. Not affiliated with or endorsed by the original game's publishers.
>
> Web guide: <https://xraynet.github.io/project-reina-wmmt6rr-godot/ios.html>

---

## English

### Use the latest files

Make sure both the installer and the resource pack are the newest versions. Outdated files may fail to load or miss content.

### Before anything: signing

The iOS build is not distributed through the App Store, so you have to install it yourself: either run it inside the LiveContainer container, or sideload it with a signing method you obtain on your own.

Reina does not provide or recommend a specific signing method. Find a working approach yourself and make sure you understand what it requires.

**No signing needed: LiveContainer**

LiveContainer is a container app that runs the game IPA on your device without re-signing it. Setup instructions: <https://livecontainer.github.io/>

### Before you start

- An iPhone or iPad with enough free storage for the game and its resources.
- The resource pack is required to run the game.
- The Story Mode DLC is optional extra content.
- Keep both files as ZIP — do not extract them.

### 1. Install the game

1. Prepare the game's IPA file on your device or on your computer.
2. Sideload it with the signing method you chose, then open the installed app.

> **Tip** — If the app stops opening later, the signing profile has usually expired — reinstall it the same way.

### 2. Prepare the files

Two ZIP files are involved — the resource pack and the Story Mode DLC.

> **Tip** — The Story Mode DLC is optional. You can skip it and still play the base game.

![Resource pack (required) and Story Mode DLC (optional)](assets/zip-files.jpg)

*Illustration — Android screenshot.*

### 3. Import the resources

**Method A — Pick the ZIP inside the game**

Open the game and tap `Choose Resource ZIP`, then select the resource pack.

**Method B — Copy the ZIP into the game folder**

Use the Files app to put the ZIP into the game's data folder, inside `input/`. Do not extract it — the game unpacks it by itself. Then open the game; it detects and extracts the files automatically.

> **Tip** — The Story Mode DLC can be imported the same way, in-game or through the input folder.

![Put the ZIPs into the input folder — no extraction needed](assets/input-folder.jpg)

*Illustration — Android screenshot.*

![The game shows import progress on its own](assets/import-progress.jpg)

*Illustration — Android screenshot.*

### 4. Enter the game

> **Tip** — Long-press a car card to open the tuning screen. Scroll the car list up and down to pick a car — the garage holds up to 10 cars, which is plenty for most players.

The first slot is the developer's test save (marked as the developer's), and it can't be deleted yet (´・ω・`)

![Car-select screen](assets/car-select.jpg)

*Illustration — Android screenshot.*

### Community video guides

We do not have much time to produce video tutorials ourselves. If community supporters record a walkthrough following this guide and upload it to YouTube, we would be very grateful — we can then embed the video on this page, with credit to its creator. (Video files hosted directly in the GitHub repo would be too large.)

---

## 中文

### 请使用最新版本

安装包与资源包都请使用最新版本；旧版本可能无法正常加载或缺少内容。

### 安装前：签名

iOS 版本不通过 App Store 分发，需要自行安装：用 LiveContainer 容器运行，或用自行获取的签名方式侧载。

Reina 不提供、也不推荐具体的签名方式。请自行寻找可用方案，并确认了解其要求。

**免签方案：LiveContainer**

LiveContainer 是一个容器类应用，可以在设备上直接运行游戏 IPA，无需重新签名。配置方法见：<https://livecontainer.github.io/>

### 开始前准备

- 一台剩余存储空间充足的 iPhone 或 iPad，可容纳游戏本体与资源。
- 资源包为必装内容，游戏本体运行需要。
- 故事模式 DLC 为可选附加内容。
- 两个文件都保持 ZIP 格式，不要解压。

### 1. 安装游戏

1. 在设备或电脑上准备好游戏的 IPA 文件。
2. 用你选择的签名方式侧载安装，然后打开已安装的应用。

> **提示** —— 如果之后应用无法打开，通常是签名描述文件过期，用同样的方式重装即可。

### 2. 准备文件

涉及两个 ZIP 文件 —— 资源包与故事模式 DLC。

> **提示** —— 故事模式 DLC 是可选内容，不装也能正常游玩本体。

![资源包（必装）与故事模式 DLC（可选）](assets/zip-files.jpg)

*示意图 —— 安卓版截图。*

### 3. 导入资源

**方法 A —— 在游戏内选择 ZIP**

打开游戏，点 `Choose Resource ZIP`，然后选择资源包。

**方法 B —— 把 ZIP 放进游戏目录**

用「文件」App 把 ZIP 放到游戏数据目录下的 `input/`。不要解压 —— 游戏会自行解包。之后打开游戏，它会自动识别并解压文件。

> **提示** —— 故事模式 DLC 也可以用同样的方式导入，游戏内选择或放进 input 文件夹都行。

![把 ZIP 放进 input 文件夹即可，无需解压](assets/input-folder.jpg)

*示意图 —— 安卓版截图。*

![游戏内会自行显示导入进度](assets/import-progress.jpg)

*示意图 —— 安卓版截图。*

### 4. 进入游戏

> **提示** —— 长按车卡可以进入改车界面。车卡列表可以上下滑动来进行选择，车库目前最大支持 10 辆车，基本够用。

第一辆车是开发者用来测试的存档车辆（以及开发者的标记），暂不支持删除 (´・ω・`)

![选车界面](assets/car-select.jpg)

*示意图 —— 安卓版截图。*

### 社区视频教程

我们没有太多时间制作视频教程。如果社区里的支持者参考本指南录制视频并上传到 YouTube，我们会非常感谢 — 之后可以再把视频挂到本页面，并标注提供者署名。（视频文件直接放在 GitHub 上体积太大了。）

---

Web: [Sonic](https://github.com/xraynet) · Tutorial: Saku · Game: Maplegoat