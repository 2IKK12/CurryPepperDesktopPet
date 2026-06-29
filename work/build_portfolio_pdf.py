from __future__ import annotations

from pathlib import Path
from textwrap import wrap

from PIL import Image
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas


ROOT = Path("/Users/2ik/Documents/Codex/2026-06-23/prd-prd")
OUT = ROOT / "outputs" / "curry-pepper-product-portfolio.pdf"
ICON = Path("/var/folders/fx/7vrhwydx1jn45fj3c2h20_0w0000gn/T/codex-clipboard-0bd8ddae-d93b-4918-a2b0-073d7e9b13bb.png")
FONT = "/Library/Fonts/Arial Unicode.ttf"
FIGMA_URL = "https://www.figma.com/design/pbrv7fAddDR0XB7i0ltOwM"

W, H = landscape(A4)


def rgb(hex_color: str) -> colors.Color:
    hex_color = hex_color.lstrip("#")
    return colors.Color(
        int(hex_color[0:2], 16) / 255,
        int(hex_color[2:4], 16) / 255,
        int(hex_color[4:6], 16) / 255,
    )


INK = rgb("#2a211b")
MUTED = rgb("#756757")
PAPER = rgb("#fff8eb")
PANEL = rgb("#fff0d5")
GOLD = rgb("#e8ae52")
MINT = rgb("#d8eee6")
BLUE = rgb("#cfe8ff")
LAV = rgb("#e3d8f3")
PINK = rgb("#ffdadd")
BROWN = rgb("#6d4c2d")
SEAL = rgb("#2b1d15")
GRAY = rgb("#68706d")
DARK = rgb("#202221")
WHITE = colors.white


def setup_font() -> str:
    pdfmetrics.registerFont(TTFont("CN", FONT))
    return "CN"


FONT_NAME = setup_font()


def draw_bg(c: canvas.Canvas, title: str | None = None, kicker: str | None = None) -> None:
    c.setFillColor(PAPER)
    c.rect(0, 0, W, H, stroke=0, fill=1)
    c.setFillColor(rgb("#f5dfbd"))
    c.roundRect(W - 210, H - 180, 260, 260, 65, stroke=0, fill=1)
    c.setFillColor(rgb("#eef3ef"))
    c.circle(70, 70, 90, stroke=0, fill=1)
    if kicker:
        c.setFillColor(GOLD)
        c.setFont(FONT_NAME, 12)
        c.drawString(52, H - 56, kicker)
    if title:
        c.setFillColor(INK)
        c.setFont(FONT_NAME, 26)
        c.drawString(52, H - 90, title)


def text(c: canvas.Canvas, x: float, y: float, value: str, size: int = 14, color=INK) -> None:
    c.setFillColor(color)
    c.setFont(FONT_NAME, size)
    c.drawString(x, y, value)


def para(c: canvas.Canvas, x: float, y: float, value: str, width: int, size: int = 13, leading: int = 21, color=MUTED) -> float:
    c.setFillColor(color)
    c.setFont(FONT_NAME, size)
    lines: list[str] = []
    for raw in value.split("\n"):
        if not raw:
            lines.append("")
            continue
        line = ""
        for ch in raw:
            if c.stringWidth(line + ch, FONT_NAME, size) <= width:
                line += ch
            else:
                lines.append(line)
                line = ch
        if line:
            lines.append(line)
    for line in lines:
        c.drawString(x, y, line)
        y -= leading
    return y


def card(c: canvas.Canvas, x: float, y: float, w: float, h: float, fill=PANEL, radius: float = 20) -> None:
    c.setFillColor(fill)
    c.roundRect(x, y, w, h, radius, stroke=0, fill=1)


def pill(c: canvas.Canvas, x: float, y: float, label: str, fill=WHITE, w: float = 120) -> None:
    c.setFillColor(fill)
    c.roundRect(x, y, w, 28, 14, stroke=0, fill=1)
    text(c, x + 14, y + 8, label, 10, INK)


def cat(c: canvas.Canvas, x: float, y: float, s: float = 1, kind: str = "curry", sleep: bool = False) -> None:
    is_curry = kind == "curry"
    body = BROWN if is_curry else GRAY
    dark = SEAL if is_curry else DARK
    eye = rgb("#85bdff") if is_curry else rgb("#b5b872")
    paw_pad = DARK if is_curry else rgb("#ed8f98")

    c.setFillColor(dark)
    c.ellipse(x - 8 * s, y + 28 * s, x + 62 * s, y + 52 * s, stroke=0, fill=1)
    c.setFillColor(body)
    c.ellipse(x + 20 * s, y + 10 * s, x + 134 * s, y + 98 * s, stroke=0, fill=1)
    c.setFillColor(rgb("#fff3db"))
    c.ellipse(x + 52 * s, y + 28 * s, x + 104 * s, y + 78 * s, stroke=0, fill=1)
    c.setFillColor(body)
    c.ellipse(x + 35 * s, y + 82 * s, x + 120 * s, y + 154 * s, stroke=0, fill=1)
    c.setFillColor(dark)
    c.ellipse(x + 34 * s, y + 88 * s, x + (91 if is_curry else 104) * s, y + 150 * s, stroke=0, fill=1)
    c.setFillColor(rgb("#fff3db"))
    c.ellipse(x + 58 * s, y + 103 * s, x + 97 * s, y + 134 * s, stroke=0, fill=1)

    c.setFillColor(dark)
    p = c.beginPath()
    p.moveTo(x + 42 * s, y + 140 * s)
    p.lineTo(x + 54 * s, y + 180 * s)
    p.lineTo(x + 75 * s, y + 145 * s)
    p.close()
    c.drawPath(p, stroke=0, fill=1)
    p = c.beginPath()
    p.moveTo(x + 96 * s, y + 145 * s)
    p.lineTo(x + 116 * s, y + 180 * s)
    p.lineTo(x + 124 * s, y + 140 * s)
    p.close()
    c.drawPath(p, stroke=0, fill=1)

    c.setFillColor(eye)
    c.ellipse(x + 60 * s, y + 117 * s, x + 74 * s, y + 135 * s, stroke=0, fill=1)
    c.ellipse(x + 92 * s, y + 117 * s, x + 106 * s, y + 135 * s, stroke=0, fill=1)
    c.setFillColor(INK)
    c.ellipse(x + 66 * s, y + 120 * s, x + 72 * s, y + 130 * s, stroke=0, fill=1)
    c.ellipse(x + 98 * s, y + 120 * s, x + 104 * s, y + 130 * s, stroke=0, fill=1)
    c.ellipse(x + 79 * s, y + 107 * s, x + 89 * s, y + 114 * s, stroke=0, fill=1)

    c.setFillColor(WHITE)
    c.ellipse(x + 40 * s, y + 4 * s, x + 72 * s, y + 24 * s, stroke=0, fill=1)
    c.ellipse(x + 84 * s, y + 4 * s, x + 116 * s, y + 24 * s, stroke=0, fill=1)
    c.setFillColor(paw_pad)
    for px in (50, 58, 66, 94, 102, 110):
        c.circle(x + px * s, y + 10 * s, 3 * s, stroke=0, fill=1)

    if not is_curry:
        c.setStrokeColor(rgb("#353837"))
        c.setLineWidth(3 * s)
        for i in range(4):
            c.line(x + (52 + i * 13) * s, y + 147 * s, x + (58 + i * 10) * s, y + 120 * s)
        c.setLineWidth(4 * s)
        c.arc(x + 32 * s, y + 48 * s, x + 84 * s, y + 118 * s, 40, 100)
        c.arc(x + 68 * s, y + 42 * s, x + 134 * s, y + 118 * s, 80, 140)
    if sleep:
        text(c, x + 128 * s, y + 150 * s, "Zz", int(16 * s), MUTED)


def page_cover(c: canvas.Canvas) -> None:
    draw_bg(c)
    text(c, 58, H - 92, "咖喱与胡椒", 38, INK)
    text(c, 62, H - 132, "Mac 桌面透明悬浮双猫桌宠｜产品作品集 v0.3.1", 17, MUTED)
    para(c, 62, H - 190, "一个轻量、不打扰办公学习的桌面陪伴产品。它把真实猫咪的性格、声音、动作和生活提醒融合在 macOS 桌面里：可透明悬浮、可拖动、可互动，也能在合适的时候提醒喝水、站立、护眼和记录待办。", 360, 14, 24)
    if ICON.exists():
        img = Image.open(ICON).convert("RGBA")
        img.thumbnail((255, 255))
        c.drawImage(ImageReader(img), 530, 260, width=230, height=230, mask="auto")
    cat(c, 448, 115, 1.25, "curry")
    cat(c, 610, 128, 1.05, "pepper")
    pill(c, 62, 116, "透明悬浮", MINT, 112)
    pill(c, 188, 116, "单状态栏", BLUE, 112)
    pill(c, 314, 116, "双猫羁绊", LAV, 112)
    text(c, 62, 58, "Figma 原型：" + FIGMA_URL, 10, MUTED)
    c.linkURL(FIGMA_URL, (125, 56, 420, 70), relative=0)


def page_vision(c: canvas.Canvas) -> None:
    draw_bg(c, "产品定位", "01 Vision")
    card(c, 56, 96, 350, 330, WHITE)
    text(c, 88, 372, "核心判断", 22)
    para(c, 88, 332, "桌宠的价值不只是“可爱”，而是让电脑变得更有生命感。提醒不能像闹钟一样打断人，而应该像猫轻轻走过来：你可以忽略，也会觉得被陪着。", 280, 14, 24)
    card(c, 448, 96, 330, 330, PANEL)
    text(c, 480, 372, "产品目标", 22)
    for i, item in enumerate(["低打扰的健康提醒", "可长期陪伴的双猫关系", "真实猫咪特征驱动的互动", "Mac 桌面级透明悬浮体验"]):
        pill(c, 480, 322 - i * 48, item, WHITE, 220)
    cat(c, 615, 92, 0.9, "pepper")


def page_personas(c: canvas.Canvas) -> None:
    draw_bg(c, "双猫角色系统", "02 Characters")
    card(c, 52, 110, 360, 360, WHITE)
    cat(c, 85, 140, 1.15, "curry")
    text(c, 220, 386, "咖喱", 24)
    para(c, 220, 346, "公猫。重点色手套布偶原型，蓝眼睛、顺滑黑尾巴、黑爪垫、白手套。声音低沉、黏人、带一点鼻音。", 150, 12, 20)
    pill(c, 220, 178, "嗯喵～", PANEL, 90)
    pill(c, 220, 218, "尾巴抖动", MINT, 110)
    card(c, 432, 110, 360, 360, WHITE)
    cat(c, 465, 140, 1.1, "pepper")
    text(c, 600, 386, "胡椒", 24)
    para(c, 600, 346, "母猫。银虎斑缅因幼猫原型，长身体、蓬松尾巴、粉爪垫、白手套。声音细软、娇气、尾音上扬。", 150, 12, 20)
    pill(c, 600, 178, "咪呀～", PINK, 90)
    pill(c, 600, 218, "突然冲刺", BLUE, 110)


def page_experience(c: canvas.Canvas) -> None:
    draw_bg(c, "核心体验", "03 Experience")
    card(c, 52, 118, 230, 310, WHITE)
    text(c, 82, 376, "状态栏入口", 20)
    para(c, 82, 332, "只保留一个顶部 🐾。打开后包含退出、统计、喂食、便签、提醒、猫咪状态等全部功能。", 160, 12, 20)
    card(c, 305, 118, 230, 310, MINT)
    text(c, 335, 376, "透明悬浮", 20)
    para(c, 335, 332, "猫咪窗口尽量缩小点击区域；猫咪周边透明区域不挡住桌面操作。", 160, 12, 20)
    card(c, 558, 118, 230, 310, BLUE)
    text(c, 588, 376, "不打扰提醒", 20)
    para(c, 588, 332, "喝水半小时、站立一小时、随机护眼。自动动作无声音，手动互动才播放音效。", 160, 12, 20)
    cat(c, 342, 92, 0.75, "curry")
    cat(c, 645, 92, 0.65, "pepper")


def page_state(c: canvas.Canvas) -> None:
    draw_bg(c, "养成与生活感", "04 Living System")
    card(c, 56, 112, 330, 360, WHITE)
    text(c, 88, 418, "不显示数字", 22)
    for i, item in enumerate(["咖喱：开心 / 困困 / 有点饿 / 安心", "胡椒：兴奋 / 精力满满 / 已吃饱 / 有安全感", "羁绊：亲近 / 黏在一起 / 灵魂伴侣", "今日：互动次数 / 一起睡觉时间 / 陪伴天数"]):
        para(c, 88, 372 - i * 68, item, 260, 13, 20, INK if i == 0 else MUTED)
    card(c, 430, 112, 350, 360, PANEL)
    text(c, 462, 418, "事件驱动变化", 22)
    para(c, 462, 374, "状态不要像打卡游戏一样机械下降，而是由事件触发：长时间工作、深夜不睡、频繁关闭、只摸一只猫、一起玩逗猫棒，都会影响心情、安全感与双猫羁绊。", 270, 13, 22)
    cat(c, 540, 132, 0.9, "pepper", True)


def page_arch(c: canvas.Canvas) -> None:
    draw_bg(c, "技术实现", "05 Architecture")
    xs = [80, 288, 496, 704]
    labels = ["AppKit 状态栏", "透明 WebView", "HTML/CSS/JS 动画", "本地存储与音效"]
    fills = [WHITE, MINT, BLUE, PANEL]
    for x, label, fill in zip(xs, labels, fills):
        card(c, x, 250, 150, 96, fill)
        para(c, x + 18, 307, label, 115, 13, 18, INK)
    c.setStrokeColor(GOLD)
    c.setLineWidth(3)
    for x in xs[:-1]:
        c.line(x + 150, 298, x + 208, 298)
        c.line(x + 198, 306, x + 208, 298)
        c.line(x + 198, 290, x + 208, 298)
    para(c, 82, 188, "当前版本使用 Swift/AppKit 包装本地 WebView：顶部状态栏负责系统级入口和退出；Web 前端负责猫咪动画、便签、统计、提醒、WebAudio 合成猫叫。本地数据通过 localStorage 持久化，后续可升级为 SwiftData。", 690, 13, 22)


def page_roadmap(c: canvas.Canvas) -> None:
    draw_bg(c, "迭代路线", "06 Roadmap")
    steps = [
        ("v0.3.2", "修复交互细节：便签常驻、图标、单状态栏、点击穿透、真实猫叫。"),
        ("v0.4", "双猫关系：羁绊、安全感、一起睡觉、互相舔毛、偏心反馈。"),
        ("v0.5", "行为感知：深夜、长时间工作、鼠标静止、高频点击与应用场景。"),
        ("v1.0", "作品级体验：心情日记、更多动作素材、可配置提醒、安装包签名。"),
    ]
    y = 405
    for i, (v, desc) in enumerate(steps):
        card(c, 88 + i * 178, y - i % 2 * 90, 150, 104, [WHITE, MINT, BLUE, PANEL][i])
        text(c, 112 + i * 178, y + 56 - i % 2 * 90, v, 19)
        para(c, 112 + i * 178, y + 28 - i % 2 * 90, desc, 110, 10, 15)
    cat(c, 560, 80, 0.9, "curry")
    cat(c, 665, 94, 0.75, "pepper")


def page_prototype(c: canvas.Canvas) -> None:
    draw_bg(c, "Figma 原型交付", "07 Prototype")
    card(c, 58, 128, 730, 315, WHITE)
    text(c, 96, 390, "已创建 7 个可编辑画板", 24)
    names = ["作品集封面", "桌面透明悬浮", "单一状态栏菜单", "便签与待办", "喝水提醒", "猫咪状态与羁绊", "作品集结构"]
    for i, name in enumerate(names):
        x = 96 + (i % 2) * 310
        y = 340 - (i // 2) * 45
        pill(c, x, y, f"{i+1}. {name}", [PANEL, MINT, BLUE, LAV][i % 4], 230)
    text(c, 96, 152, FIGMA_URL, 12, MUTED)
    c.linkURL(FIGMA_URL, (96, 150, 520, 168), relative=0)
    para(c, 96, 104, "这份 Figma 用基础可编辑图形搭建，方便后续继续调整原型、补充动效分镜，或交给视觉设计师细化贴图与状态。", 610, 12, 20)


def build() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    c = canvas.Canvas(str(OUT), pagesize=landscape(A4))
    for page in [page_cover, page_vision, page_personas, page_experience, page_state, page_arch, page_roadmap, page_prototype]:
        page(c)
        c.showPage()
    c.save()


if __name__ == "__main__":
    build()
    print(OUT)
