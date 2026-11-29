"""Render a schematic example of a camera-assisted search, using no real data."""

import math
import os
import subprocess
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


MEDIA = Path(__file__).resolve().parents[1] / 'public' / 'media'
WIDTH, HEIGHT, FPS, DURATION = 960, 540, 24, 6.5
ICE = (105, 201, 245)
WHITE = (245, 245, 247)
FONT_DIR = Path(os.environ.get('WINDIR', 'C:/Windows')) / 'Fonts'
LABEL = ImageFont.truetype(str(FONT_DIR / 'segoeui.ttf'), 18)
TITLE = ImageFont.truetype(str(FONT_DIR / 'segoeuib.ttf'), 25)


def blend(start, end, amount):
    return tuple(round(a + (b - a) * amount) for a, b in zip(start, end))


def render(time):
    frame = Image.new('RGB', (WIDTH, HEIGHT), (13, 18, 28))
    draw = ImageDraw.Draw(frame)
    center_x = 460 - round(75 * math.cos(min(time, 3.1) / 3.1 * math.pi))
    center_y = 241

    # Corridor perspective and a low-contrast field-of-view cone.
    draw.polygon([(0, 338), (center_x - 94, 257), (center_x + 94, 257), (960, 338), (960, 540), (0, 540)], fill=(17, 24, 33))
    draw.polygon([(0, 40), (center_x - 92, 125), (center_x - 92, 257), (0, 338)], fill=(20, 29, 40))
    draw.polygon([(960, 40), (center_x + 92, 125), (center_x + 92, 257), (960, 338)], fill=(19, 28, 39))
    for depth in (.25, .42, .58, .79, 1):
        width, height = 92 + 388 * depth, 132 + 88 * depth
        draw.line([(center_x - width, 259), (center_x - width, 259 - height), (center_x + width, 259 - height), (center_x + width, 259)], fill=(33, 48, 61), width=2)
        floor_y = 263 + round(250 * depth * depth)
        draw.line([(0, floor_y), (960, floor_y)], fill=(30, 44, 56), width=1)

    beam = center_x + round(235 * math.sin(min(time, 3) / 3 * math.pi / 2))
    draw.polygon([(485, 540), (beam - 125, 145), (beam + 125, 145), (700, 540)], fill=(22, 39, 53))
    draw.line([(485, 540), (beam - 125, 145)], fill=(40, 85, 105), width=2)
    draw.line([(700, 540), (beam + 125, 145)], fill=(40, 85, 105), width=2)
    for row in range(6):
        y = 158 + 21 * row + round(13 * (time % 1))
        draw.line([(beam - 117, y), (beam + 117, y)], fill=(30, 57, 71), width=1)

    # A seated silhouette inside the illustrated camera view.
    reveal = max(0, min(1, (time - 2.4) / .7))
    silhouette = blend((29, 43, 52), (113, 144, 157), reveal)
    draw.ellipse((674, 172, 706, 204), fill=silhouette)
    draw.line([(688, 208), (681, 263), (730, 255), (742, 296)], fill=silhouette, width=24, joint='curve')
    draw.line([(687, 223), (718, 247), (738, 243)], fill=silhouette, width=11, joint='curve')
    draw.line([(675, 259), (702, 287), (744, 300)], fill=silhouette, width=15, joint='curve')

    draw.rounded_rectangle((32, 28, 192, 62), radius=8, fill=(26, 40, 54))
    draw.text((47, 32), 'SIMULACIÓN', font=LABEL, fill=ICE)
    draw.text((32, 79), 'Cámara frontal', font=TITLE, fill=WHITE)
    if time >= 3.1:
        box = (650, 153, 769, 322)
        draw.rectangle(box, outline=ICE, width=2)
        draw.line([(710, 322), (710, 356), (777, 356)], fill=ICE, width=2)
        draw.rounded_rectangle((558, 365, 905, 449), radius=10, fill=(14, 28, 41), outline=(66, 123, 147), width=2)
        draw.text((578, 375), 'Posible presencia humana', font=TITLE, fill=WHITE)
        draw.text((578, 412), 'Revisión del operador', font=LABEL, fill=ICE)
    else:
        draw.text((34, 461), 'Exploración del entorno', font=LABEL, fill=ICE)
    return frame


def main():
    command = ['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pixel_format', 'rgb24', '-video_size',
               f'{WIDTH}x{HEIGHT}', '-framerate', str(FPS), '-i', 'pipe:0', '-an', '-c:v', 'libx264',
               '-pix_fmt', 'yuv420p', '-crf', '22', '-movflags', '+faststart', str(MEDIA / 'ukucha-search-demo.mp4')]
    with subprocess.Popen(command, stdin=subprocess.PIPE) as encoder:
        for frame in range(round(FPS * DURATION)):
            encoder.stdin.write(render(frame / FPS).tobytes())
        encoder.stdin.close()
        if encoder.wait():
            raise SystemExit('FFmpeg did not produce the search demo.')
    render(4).save(MEDIA / 'ukucha-search-poster.webp', quality=91)


if __name__ == '__main__':
    main()
