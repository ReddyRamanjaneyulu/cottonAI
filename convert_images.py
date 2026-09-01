import os
import cv2
import numpy as np
import pandas as pd
import torch
import torchvision.models as tvmodels
import torchvision.transforms as tvtransforms
from PIL import Image
from tqdm import tqdm
from skimage.feature import graycomatrix, graycoprops, local_binary_pattern
import warnings
warnings.filterwarnings('ignore')


BASE_DIR     = os.path.dirname(os.path.abspath(__file__))
DATASET_PATH = os.path.join(BASE_DIR, 'dataset')       
OUTPUT_DIR   = BASE_DIR                                  
IMG_SIZE     = (64, 64)
FEATURE_SIZE = (128, 128)
EMBED_SIZE   = (224, 224)

os.makedirs(OUTPUT_DIR, exist_ok=True)

VALID_EXTS = {'.jpg', '.jpeg', '.png', '.bmp', '.tiff'}


def get_label_from_filename(filename):
    name  = os.path.splitext(filename)[0]
    parts = name.split('_')
    if parts[-1].isdigit():
        parts = parts[:-1]
    return '_'.join(parts)

def scan_images(root_path):
    image_data = []
    for dirpath, dirnames, filenames in os.walk(root_path):
        if 'csv_output' in dirpath:
            continue
        for fname in filenames:
            if os.path.splitext(fname)[1].lower() in VALID_EXTS:
                full_path = os.path.join(dirpath, fname)
                label = os.path.basename(dirpath)
                if label == os.path.basename(root_path):
                    label = get_label_from_filename(fname)
                image_data.append((full_path, label, fname))
    return image_data

all_images = scan_images(DATASET_PATH)
print(f"Found {len(all_images)} images")

if len(all_images) == 0:
    print("\nDEBUG - Contents of dataset folder:")
    if os.path.exists(DATASET_PATH):
        for item in os.listdir(DATASET_PATH):
            item_path = os.path.join(DATASET_PATH, item)
            if os.path.isdir(item_path):
                print(f"  [DIR]  {item}/ ({len(os.listdir(item_path))} files)")
            else:
                print(f"  [FILE] {item}")
    else:
        print(f"  Dataset folder not found: {DATASET_PATH}")
        print(f"  Create folder: mkdir -p {DATASET_PATH}")
        print(f"  Then place disease subfolders inside it.")
    raise SystemExit("No images found.")

labels_found = set(label for _, label, _ in all_images)
print(f"Classes detected: {labels_found}")


def convert_pixels(image_data, output_csv, img_size):
    print("\n[1/3] Converting to Raw Pixel CSV...")
    rows = []
    for full_path, label, fname in tqdm(image_data):
        img = cv2.imread(full_path)
        if img is None:
            continue
        img     = cv2.resize(img, img_size)
        img_rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
        pixels  = img_rgb.flatten().tolist()
        rows.append(pixels + [label, fname])

    num_pixels = img_size[0] * img_size[1] * 3
    columns    = [f'pixel_{i}' for i in range(num_pixels)] + ['label', 'filename']
    df = pd.DataFrame(rows, columns=columns)
    df.to_csv(output_csv, index=False)
    print(f"Saved -> {output_csv}  Shape: {df.shape}")
    print(f"Classes: {df['label'].value_counts().to_dict()}")
    return df


def extract_features(img_path, img_size):
    img  = cv2.imread(img_path)
    img  = cv2.resize(img, img_size)
    rgb  = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    hsv  = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    f = {}
    for i, ch in enumerate(['r', 'g', 'b']):
        f[f'{ch}_mean'] = rgb[:,:,i].mean()
        f[f'{ch}_std']  = rgb[:,:,i].std()
        f[f'{ch}_min']  = float(rgb[:,:,i].min())
        f[f'{ch}_max']  = float(rgb[:,:,i].max())
    for i, ch in enumerate(['h', 's', 'v']):
        f[f'{ch}_mean'] = hsv[:,:,i].mean()
        f[f'{ch}_std']  = hsv[:,:,i].std()
    glcm = graycomatrix(gray, [1], [0, np.pi/4, np.pi/2], symmetric=True, normed=True)
    f['contrast']      = graycoprops(glcm, 'contrast').mean()
    f['dissimilarity'] = graycoprops(glcm, 'dissimilarity').mean()
    f['homogeneity']   = graycoprops(glcm, 'homogeneity').mean()
    f['energy']        = graycoprops(glcm, 'energy').mean()
    f['correlation']   = graycoprops(glcm, 'correlation').mean()
    lbp = local_binary_pattern(gray, P=8, R=1, method='uniform')
    f['lbp_mean'] = lbp.mean()
    f['lbp_std']  = lbp.std()
    for i, ch in enumerate(['r', 'g', 'b']):
        hist, _ = np.histogram(rgb[:,:,i], bins=8, range=(0, 256))
        hist = hist / hist.sum()
        for j, val in enumerate(hist):
            f[f'{ch}_hist_{j}'] = val
    return f

def convert_features(image_data, output_csv, img_size):
    print("\n[2/3] Converting to Feature CSV...")
    rows = []
    for full_path, label, fname in tqdm(image_data):
        try:
            feats = extract_features(full_path, img_size)
            feats['label']    = label
            feats['filename'] = fname
            rows.append(feats)
        except Exception as e:
            print(f"  Skipped {fname}: {e}")
    df = pd.DataFrame(rows)
    df.to_csv(output_csv, index=False)
    print(f"Saved -> {output_csv}  Shape: {df.shape}")
    return df


def convert_embeddings(image_data, output_csv, img_size):
    print("\n[3/3] Converting to Deep Embedding CSV (EfficientNet-B3)...")

    weights   = tvmodels.EfficientNet_B3_Weights.IMAGENET1K_V1
    model     = tvmodels.efficientnet_b3(weights=weights)
    model.classifier = torch.nn.Identity()
    model.eval()

    device = 'cuda' if torch.cuda.is_available() else 'cpu'
    print(f"  Using device: {device}")
    model = model.to(device)

    transform = tvtransforms.Compose([
        tvtransforms.Resize(img_size),
        tvtransforms.ToTensor(),
        tvtransforms.Normalize([0.485, 0.456, 0.406],
                               [0.229, 0.224, 0.225])
    ])

    rows = []
    for full_path, label, fname in tqdm(image_data):
        try:
            img    = Image.open(full_path).convert('RGB')
            tensor = transform(img).unsqueeze(0).to(device)
            with torch.no_grad():
                embedding = model(tensor).squeeze().cpu().numpy()
            rows.append(list(embedding) + [label, fname])
        except Exception as e:
            print(f"  Skipped {fname}: {e}")

    num_feats = len(rows[0]) - 2
    columns   = [f'feat_{i}' for i in range(num_feats)] + ['label', 'filename']
    df = pd.DataFrame(rows, columns=columns)
    df.to_csv(output_csv, index=False)
    print(f"Saved -> {output_csv}  Shape: {df.shape}")
    print(f"Classes: {df['label'].value_counts().to_dict()}")
    return df


pixel_csv      = os.path.join(OUTPUT_DIR, "cotton_pixels.csv")
features_csv   = os.path.join(OUTPUT_DIR, "cotton_features.csv")
embeddings_csv = os.path.join(OUTPUT_DIR, "cotton_embeddings.csv")

df_pixels      = convert_pixels(all_images, pixel_csv, IMG_SIZE)
df_features    = convert_features(all_images, features_csv, FEATURE_SIZE)
df_embeddings  = convert_embeddings(all_images, embeddings_csv, EMBED_SIZE)

print("\nAll done!")
print(f"cotton_pixels.csv      -> {pixel_csv}")
print(f"cotton_features.csv    -> {features_csv}")
print(f"cotton_embeddings.csv  -> {embeddings_csv}")
