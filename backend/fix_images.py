import os
import shutil

# This script assumes it is running in the 'backend' folder
current_dir = os.getcwd()
root_dir = os.path.dirname(current_dir)
assets_dir = os.path.join(root_dir, "frontend", "src", "assets")
static_images_dir = os.path.join(current_dir, "static", "images")

# Ensure the static images directory exists
os.makedirs(static_images_dir, exist_ok=True)

# List of images to copy
images_to_copy = [
    "swamivivekanada.png",
    "ramakrishna.png",
    "sharadhadevi.png",
    "Purushottama_Maharaja.png",
    "Swami_Raghuveeranandji.png",
    "Swami_Tejasanandji_President.png"
]

print(f"Detected assets directory: {assets_dir}")
print(f"Detected target directory: {static_images_dir}")

for img_name in images_to_copy:
    src_path = os.path.join(assets_dir, img_name)
    dst_path = os.path.join(static_images_dir, img_name)
    
    if os.path.exists(src_path):
        try:
            shutil.copy2(src_path, dst_path)
            print(f"Successfully copied {img_name}")
        except Exception as e:
            print(f"Error copying {img_name}: {e}")
    else:
        print(f"Warning: {img_name} not found in {assets_dir}!")

print("\n--- Process Complete ---")
