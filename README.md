# Curry & Pepper Desktop Pet

让咖喱和胡椒住进电脑里，在工作、学习与生活中陪伴你。

Curry & Pepper Desktop Pet 是一个面向 macOS 的双猫桌面宠物实验项目。它以两只真实猫咪为原型：重点色手套布偶猫「咖喱」和银虎斑缅因小猫「胡椒」。应用支持透明悬浮、桌面穿透、双猫互动、番茄钟、提醒、配饰解锁、状态栏控制和自然行为动画。

## Highlights

- macOS 透明悬浮桌宠，尽量不影响日常办公点击。
- 单猫/双猫模式，咖喱和胡椒拥有不同体型、性格和行为。
- 自由模式更活跃，专注模式更安静但保留自然小动作。
- 点击、拖拽、摸头、喂食、番茄钟和提醒等互动。
- 猫咪眼睛跟随鼠标，快速移动时触发星星反馈。
- 双猫追逐、贴贴、互相舔毛、一起睡觉、炸毛和彩蛋。
- 番茄钟累计专注时长，达到目标可解锁配饰。
- 头戴式/无遮挡配饰系统，避免遮挡猫咪脸部和身体。
- 顶部状态栏入口，包含统计、番茄钟、配饰、便签、模式切换和退出。

## Latest Build

最新版 macOS 打包产物在：

```text
outputs/CurryPepperDesktopPet-v044.zip
```

> 注意：这是本地签名构建，不是 Apple Developer ID 公证包。首次打开时 macOS 可能需要在「系统设置 > 隐私与安全性」中手动允许。

## Project Structure

```text
outputs/cat-desktop-pet-app/   Web pet UI, animation and interaction logic
work/native-pet/               macOS WebKit wrapper and app icon assets
outputs/CurryPepperDesktopPet-v044.zip
outputs/CurryPepperDesktopPet-PRD-v0.4.md
outputs/curry-pepper-product-portfolio.pdf
work/build_prd_docx.py
work/build_portfolio_pdf.py
```

## Run Web Preview

The web prototype can be opened directly:

```text
outputs/cat-desktop-pet-app/index.html
```

For the desktop experience, use the packaged macOS app zip or build locally.

## Build macOS App

Requirements:

- macOS
- Xcode Command Line Tools
- Swift compiler

Build command:

```bash
./scripts/build-macos.sh
```

The script creates a signed local build under `outputs/`.

## Product Documents

- [PRD v0.4](outputs/CurryPepperDesktopPet-PRD-v0.4.md)
- [Product Portfolio PDF](outputs/curry-pepper-product-portfolio.pdf)

## Roadmap

- More nuanced cat state model and diary system.
- Better hit testing using per-pixel/shape-aware interaction.
- More natural animation variants.
- Proper release notarization.
- User-customizable cats, sounds and accessories.

## License

MIT License. See [LICENSE](LICENSE).
