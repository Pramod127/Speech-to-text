import whisper
import os
import sys

# Set FFmpeg path
os.environ["PATH"] += os.pathsep + r"C:\ffmpeg\bin"

# Get file path from command-line argument
file_path = sys.argv[1]

# Load model
model = whisper.load_model("base")

# Transcribe
result = model.transcribe(file_path)
print(result["text"])
