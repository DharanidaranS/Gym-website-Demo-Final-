import sys
from rembg import remove
from PIL import Image

def process_image(input_path, output_path):
    try:
        input_image = Image.open(input_path)
        output_image = remove(input_image)
        output_image.save(output_path)
        print(f"Processed {input_path}")
    except Exception as e:
        print(f"Error processing {input_path}: {e}")

if __name__ == "__main__":
    process_image("src/assets/dance.jpg", "src/assets/dance_transparent.png")
    process_image("src/assets/gym.jpg", "src/assets/gym_transparent.png")
    process_image("src/assets/zumba.jpg", "src/assets/zumba_transparent.png")
