import os
import numpy as np
import pandas as pd
import torch
import torch.nn as nn
import torch.optim as optim
from torch.utils.data import Dataset, DataLoader, random_split
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import classification_report, confusion_matrix
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import seaborn as sns
from tqdm import tqdm
import warnings
warnings.filterwarnings('ignore')


BASE_DIR    = os.path.dirname(os.path.abspath(__file__))
CSV_PATH    = os.path.join(BASE_DIR, 'cotton_embeddings.csv')
MODEL_SAVE  = os.path.join(BASE_DIR, 'cotton_model.pth')
RESULTS_DIR = os.path.join(BASE_DIR, 'results')

BATCH_SIZE  = 32
EPOCHS      = 50
LR          = 1e-4
TRAIN_SPLIT = 0.70
VAL_SPLIT   = 0.15
TEST_SPLIT  = 0.15
DROPOUT     = 0.4
SEED        = 42

os.makedirs(RESULTS_DIR, exist_ok=True)
torch.manual_seed(SEED)
device = 'cuda' if torch.cuda.is_available() else 'cpu'
print(f"Using device: {device}")


def clean_label(label):
    label = label.replace('aug_', '')
    label = label.replace(' ', '_')
    mapping = {
        'Alternaria_Leaf_Spot' : 'Alternaria_Leaf_Spot',
        'Alternaria_Leaf'      : 'Alternaria_Leaf_Spot',
        'Bacterial_Blight'     : 'Bacterial_Blight',
        'Fusarium_Wilt'        : 'Fusarium_Wilt',
        'Healthy_Leaf'         : 'Healthy_Leaf',
        'Verticillium_Wilt'    : 'Verticillium_Wilt',
    }
    return mapping.get(label, label)

print("\nLoading CSV...")
if not os.path.exists(CSV_PATH):
    print(f"ERROR: CSV not found at {CSV_PATH}")
    print("Please run convert_images.py first to generate embeddings.")
    exit(1)

df = pd.read_csv(CSV_PATH)
print(f"Original shape   : {df.shape}")
print(f"Original classes : {df['label'].value_counts().to_dict()}")

df['label'] = df['label'].apply(clean_label)
print(f"\nCleaned classes  : {df['label'].value_counts().to_dict()}")
print(f"Total classes    : {df['label'].nunique()}")


le = LabelEncoder()
y  = le.fit_transform(df['label'])
X  = df.drop(['label', 'filename'], axis=1).values.astype(np.float32)

X_mean = X.mean(axis=0)
X_std  = X.std(axis=0) + 1e-8
X      = (X - X_mean) / X_std

NUM_CLASSES = len(le.classes_)
INPUT_SIZE  = X.shape[1]
CLASS_NAMES = list(le.classes_)

print(f"\nInput features : {INPUT_SIZE}")
print(f"Num classes    : {NUM_CLASSES}")
print(f"Class names    : {CLASS_NAMES}")


class CottonDataset(Dataset):
    def __init__(self, features, labels):
        self.features = torch.tensor(features, dtype=torch.float32)
        self.labels   = torch.tensor(labels,   dtype=torch.long)

    def __len__(self):
        return len(self.labels)

    def __getitem__(self, idx):
        return self.features[idx], self.labels[idx]


full_dataset = CottonDataset(X, y)
total        = len(full_dataset)
train_size   = int(TRAIN_SPLIT * total)
val_size     = int(VAL_SPLIT   * total)
test_size    = total - train_size - val_size

train_ds, val_ds, test_ds = random_split(
    full_dataset,
    [train_size, val_size, test_size],
    generator=torch.Generator().manual_seed(SEED)
)

train_loader = DataLoader(train_ds, batch_size=BATCH_SIZE, shuffle=True)
val_loader   = DataLoader(val_ds,   batch_size=BATCH_SIZE, shuffle=False)
test_loader  = DataLoader(test_ds,  batch_size=BATCH_SIZE, shuffle=False)

print(f"\nSplit -> Train: {train_size} | Val: {val_size} | Test: {test_size}")


class CottonDiseaseModel(nn.Module):
    def __init__(self, input_size, num_classes, dropout):
        super(CottonDiseaseModel, self).__init__()
        self.network = nn.Sequential(
            nn.Linear(input_size, 1024),
            nn.BatchNorm1d(1024),
            nn.ReLU(),
            nn.Dropout(dropout),
            nn.Linear(1024, 512),
            nn.BatchNorm1d(512),
            nn.ReLU(),
            nn.Dropout(dropout),
            nn.Linear(512, 256),
            nn.BatchNorm1d(256),
            nn.ReLU(),
            nn.Dropout(dropout * 0.75),
            nn.Linear(256, 128),
            nn.BatchNorm1d(128),
            nn.ReLU(),
            nn.Dropout(dropout * 0.5),
            nn.Linear(128, num_classes)
        )

    def forward(self, x):
        return self.network(x)

model = CottonDiseaseModel(INPUT_SIZE, NUM_CLASSES, DROPOUT).to(device)
print(f"\nModel Parameters: {sum(p.numel() for p in model.parameters()):,}")


criterion = nn.CrossEntropyLoss(label_smoothing=0.1)
optimizer = optim.AdamW(model.parameters(), lr=LR, weight_decay=1e-4)
scheduler = optim.lr_scheduler.CosineAnnealingLR(optimizer, T_max=EPOCHS)


def train_epoch(model, loader, optimizer, criterion):
    model.train()
    total_loss, correct, total = 0, 0, 0
    for features, labels in loader:
        features, labels = features.to(device), labels.to(device)
        optimizer.zero_grad()
        outputs = model(features)
        loss    = criterion(outputs, labels)
        loss.backward()
        optimizer.step()
        total_loss += loss.item()
        correct    += (outputs.argmax(1) == labels).sum().item()
        total      += labels.size(0)
    return total_loss / len(loader), correct / total

def evaluate(model, loader, criterion):
    model.eval()
    total_loss, correct, total = 0, 0, 0
    with torch.no_grad():
        for features, labels in loader:
            features, labels = features.to(device), labels.to(device)
            outputs    = model(features)
            loss       = criterion(outputs, labels)
            total_loss += loss.item()
            correct    += (outputs.argmax(1) == labels).sum().item()
            total      += labels.size(0)
    return total_loss / len(loader), correct / total


print("\nStarting Training...")
print("=" * 60)

history        = {'train_loss': [], 'val_loss': [],
                  'train_acc':  [], 'val_acc':  []}
best_val_acc   = 0.0
patience       = 10
patience_count = 0

for epoch in range(EPOCHS):
    train_loss, train_acc = train_epoch(model, train_loader, optimizer, criterion)
    val_loss,   val_acc   = evaluate(model, val_loader, criterion)
    scheduler.step()

    history['train_loss'].append(train_loss)
    history['val_loss'].append(val_loss)
    history['train_acc'].append(train_acc)
    history['val_acc'].append(val_acc)

    if val_acc > best_val_acc:
        best_val_acc = val_acc
        torch.save({
            'epoch':       epoch,
            'model_state': model.state_dict(),
            'optimizer':   optimizer.state_dict(),
            'val_acc':     best_val_acc,
            'classes':     CLASS_NAMES,
            'input_size':  INPUT_SIZE,
            'X_mean':      X_mean.tolist(),
            'X_std':       X_std.tolist()
        }, MODEL_SAVE)
        saved          = " <- Best Saved"
        patience_count = 0
    else:
        saved          = ""
        patience_count += 1

    print(f"Epoch [{epoch+1:02d}/{EPOCHS}] "
          f"Train Loss: {train_loss:.4f} Acc: {train_acc:.4f} | "
          f"Val Loss: {val_loss:.4f} Acc: {val_acc:.4f}{saved}")

    if patience_count >= patience:
        print(f"\nEarly stopping at epoch {epoch+1}")
        break

print(f"\nBest Validation Accuracy: {best_val_acc*100:.2f}%")


print("\nEvaluating on Test Set...")
checkpoint = torch.load(MODEL_SAVE, weights_only=False)
model.load_state_dict(checkpoint['model_state'])

test_loss, test_acc = evaluate(model, test_loader, criterion)
print(f"Test Accuracy : {test_acc*100:.2f}%")
print(f"Test Loss     : {test_loss:.4f}")

model.eval()
y_pred, y_true = [], []
with torch.no_grad():
    for features, labels in test_loader:
        outputs = model(features.to(device))
        y_pred.extend(outputs.argmax(1).cpu().numpy())
        y_true.extend(labels.numpy())

print("\nClassification Report:")
print("=" * 60)
print(classification_report(y_true, y_pred, target_names=CLASS_NAMES))


fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 5))
ax1.plot(history['train_loss'], label='Train Loss', color='blue')
ax1.plot(history['val_loss'],   label='Val Loss',   color='orange')
ax1.set_title('Loss Curve')
ax1.set_xlabel('Epoch')
ax1.set_ylabel('Loss')
ax1.legend()
ax1.grid(True)

ax2.plot(history['train_acc'], label='Train Acc', color='green')
ax2.plot(history['val_acc'],   label='Val Acc',   color='red')
ax2.set_title('Accuracy Curve')
ax2.set_xlabel('Epoch')
ax2.set_ylabel('Accuracy')
ax2.legend()
ax2.grid(True)

plt.tight_layout()
plt.savefig(os.path.join(RESULTS_DIR, 'training_curves.png'), dpi=150)
plt.close()
print("Saved -> training_curves.png")

cm = confusion_matrix(y_true, y_pred)
plt.figure(figsize=(10, 8))
sns.heatmap(cm, annot=True, fmt='d', cmap='Blues',
            xticklabels=CLASS_NAMES,
            yticklabels=CLASS_NAMES)
plt.title('Confusion Matrix')
plt.ylabel('Actual')
plt.xlabel('Predicted')
plt.tight_layout()
plt.savefig(os.path.join(RESULTS_DIR, 'confusion_matrix.png'), dpi=150)
plt.close()
print("Saved -> confusion_matrix.png")

print("\nTraining Complete!")
print(f"Model   : {MODEL_SAVE}")
print(f"Results : {RESULTS_DIR}")
