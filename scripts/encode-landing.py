# Encode the AIVORA intro frame sequence into a compressed web landing video + poster.
# Run: python scripts/encode-landing.py
import imageio.v2 as imageio
import glob, os

SRC = r"C:\Users\HARSHS~1\AppData\Local\Temp\aivora_frames"
frames = sorted(glob.glob(os.path.join(SRC, "*.jpg")))
print("frames:", len(frames))

os.makedirs("public", exist_ok=True)
w = imageio.get_writer("public/landing.mp4", fps=30, codec="libx264",
                       macro_block_size=16,
                       output_params=["-crf", "18", "-pix_fmt", "yuv420p",
                                      "-preset", "slow", "-movflags", "+faststart"])
for f in frames:
    w.append_data(imageio.imread(f))
w.close()
print("wrote public/landing.mp4")

imageio.imwrite("public/landing-poster.jpg", imageio.imread(frames[-1]), quality=95)
print("wrote public/landing-poster.jpg")
