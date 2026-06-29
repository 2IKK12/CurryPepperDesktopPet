from pathlib import Path
import re

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.shared import Inches, Pt, RGBColor


ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "outputs" / "cat-desktop-pet-v0.3.1-prd.md"
OUT = ROOT / "outputs" / "cat-desktop-pet-v0.3.1-prd.docx"


def set_run_font(run, size=11, bold=False, color=None):
    run.font.name = "Calibri"
    run.font.size = Pt(size)
    run.bold = bold
    if color:
        run.font.color.rgb = RGBColor.from_string(color)


def add_paragraph_with_inline_code(doc, text, style=None):
    paragraph = doc.add_paragraph(style=style)
    parts = re.split(r"(`[^`]+`)", text)
    for part in parts:
        if not part:
            continue
        if part.startswith("`") and part.endswith("`"):
            run = paragraph.add_run(part[1:-1])
            run.font.name = "Consolas"
            run.font.size = Pt(10)
            run.font.color.rgb = RGBColor(70, 70, 70)
        else:
            run = paragraph.add_run(part)
            set_run_font(run)
    return paragraph


def style_document(doc):
    section = doc.sections[0]
    section.top_margin = Inches(1)
    section.bottom_margin = Inches(1)
    section.left_margin = Inches(1)
    section.right_margin = Inches(1)

    styles = doc.styles
    normal = styles["Normal"]
    normal.font.name = "Calibri"
    normal.font.size = Pt(11)
    normal.paragraph_format.space_after = Pt(6)
    normal.paragraph_format.line_spacing = 1.1

    for name, size, color, before, after in [
        ("Heading 1", 16, "2E74B5", 16, 8),
        ("Heading 2", 13, "2E74B5", 12, 6),
        ("Heading 3", 12, "1F4D78", 8, 4),
    ]:
        style = styles[name]
        style.font.name = "Calibri"
        style.font.size = Pt(size)
        style.font.color.rgb = RGBColor.from_string(color)
        style.font.bold = True
        style.paragraph_format.space_before = Pt(before)
        style.paragraph_format.space_after = Pt(after)

    for name in ["List Bullet", "List Number"]:
        style = styles[name]
        style.font.name = "Calibri"
        style.font.size = Pt(11)
        style.paragraph_format.space_after = Pt(4)
        style.paragraph_format.left_indent = Inches(0.5)
        style.paragraph_format.first_line_indent = Inches(-0.25)


def add_metadata_table(doc, lines):
    table = doc.add_table(rows=0, cols=2)
    table.alignment = WD_TABLE_ALIGNMENT.LEFT
    table.style = "Table Grid"
    for line in lines:
        if "：" not in line:
            continue
        key, value = line.split("：", 1)
        row = table.add_row()
        row.cells[0].text = key.strip()
        row.cells[1].text = value.strip()
        for cell in row.cells:
            cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
            for paragraph in cell.paragraphs:
                paragraph.paragraph_format.space_after = Pt(0)
                for run in paragraph.runs:
                    set_run_font(run, 10.5, bold=(cell is row.cells[0]))
    for cell in table.columns[0].cells:
        cell.width = Inches(1.35)
    for cell in table.columns[1].cells:
        cell.width = Inches(5.0)
    doc.add_paragraph()


def build():
    text = SRC.read_text(encoding="utf-8")
    lines = text.splitlines()
    doc = Document()
    style_document(doc)

    title = lines[0].lstrip("# ").strip()
    title_p = doc.add_paragraph()
    title_p.alignment = WD_ALIGN_PARAGRAPH.LEFT
    title_run = title_p.add_run(title)
    set_run_font(title_run, 22, bold=True, color="0B2545")
    title_p.paragraph_format.space_after = Pt(8)

    meta = []
    i = 1
    while i < len(lines) and (not lines[i].strip() or "：" in lines[i]):
        if lines[i].strip():
            meta.append(lines[i].strip())
        i += 1
    if meta:
        add_metadata_table(doc, meta)

    pending_table = []

    def flush_table():
        nonlocal pending_table
        if not pending_table:
            return
        rows = []
        for row in pending_table:
            cells = [cell.strip() for cell in row.strip().strip("|").split("|")]
            if all(set(cell) <= {"-", ":"} for cell in cells):
                continue
            rows.append(cells)
        if rows:
            table = doc.add_table(rows=0, cols=len(rows[0]))
            table.style = "Table Grid"
            table.alignment = WD_TABLE_ALIGNMENT.LEFT
            for row_idx, cells in enumerate(rows):
                row = table.add_row()
                for idx, value in enumerate(cells):
                    row.cells[idx].text = value
                    for paragraph in row.cells[idx].paragraphs:
                        paragraph.paragraph_format.space_after = Pt(0)
                        for run in paragraph.runs:
                            set_run_font(run, 10, bold=(row_idx == 0))
            doc.add_paragraph()
        pending_table = []

    for raw in lines[i:]:
        line = raw.rstrip()
        stripped = line.strip()
        if not stripped:
            flush_table()
            continue
        if stripped.startswith("|") and stripped.endswith("|"):
            pending_table.append(stripped)
            continue
        flush_table()

        if stripped.startswith("### "):
            doc.add_heading(stripped[4:], level=3)
        elif stripped.startswith("## "):
            doc.add_heading(stripped[3:], level=2)
        elif stripped.startswith("# "):
            doc.add_heading(stripped[2:], level=1)
        elif stripped.startswith("- "):
            add_paragraph_with_inline_code(doc, stripped[2:], style="List Bullet")
        elif re.match(r"^\d+\.\s+", stripped):
            add_paragraph_with_inline_code(doc, re.sub(r"^\d+\.\s+", "", stripped), style="List Number")
        else:
            add_paragraph_with_inline_code(doc, stripped)

    flush_table()

    footer = doc.sections[0].footer.paragraphs[0]
    footer.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    footer_run = footer.add_run("咖喱与胡椒桌面宠物 PRD v0.3.1")
    set_run_font(footer_run, 9, color="666666")

    doc.save(OUT)


if __name__ == "__main__":
    build()
