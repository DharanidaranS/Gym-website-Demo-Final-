import sys
from PIL import Image

def remove_black_bg(input_path, output_path):
    try:
        img = Image.open(input_path).convert("RGBA")
        data = img.getdata()
        new_data = []
        for item in data:
            r, g, b, a = item
            new_a = max(r, g, b)
            if new_a == 0:
                new_data.append((0, 0, 0, 0))
            else:
                # Boost alpha non-linearly to retain vibrant glow and quality
                boosted_a = min(255, int(255 * (new_a / 255.0) ** 0.6))
                
                new_r = int(min(255, (r * 255) / new_a))
                new_g = int(min(255, (g * 255) / new_a))
                new_b = int(min(255, (b * 255) / new_a))
                new_data.append((new_r, new_g, new_b, boosted_a))
                
        img.putdata(new_data)
        img.save(output_path, "PNG")
        print(f"Successfully processed {input_path} -> {output_path}")
    except Exception as e:
        print(f"Error processing {input_path}: {e}")

if __name__ == "__main__":
    remove_black_bg("src/assets/dance.jpg", "src/assets/dance_transparent.png")
    remove_black_bg("src/assets/gym.jpg", "src/assets/gym_transparent.png")
    remove_black_bg("src/assets/zumba.jpg", "src/assets/zumba_transparent.png")
