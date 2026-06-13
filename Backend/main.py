# main.py
from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
import tensorflow as tf
import numpy as np
from PIL import Image
import io
import os

app = FastAPI(title="Pneumonia Detection API")

# CORS — read allowed origins from env variable for flexibility
ALLOWED_ORIGINS = os.environ.get(
    "ALLOWED_ORIGINS", "http://localhost:3000,http://127.0.0.1:3000"
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

MODEL_PATH = os.environ.get("MODEL_PATH", "modelm.keras")

try:
    if os.path.exists(MODEL_PATH):
        model = tf.keras.models.load_model(MODEL_PATH)
        print(f"✅ Model loaded successfully from {MODEL_PATH}")
    else:
        print(f"❌ Model file not found at {MODEL_PATH}")
        model = None
except Exception as e:
    print(f"❌ Error loading model: {e}")
    model = None

IMG_SIZE = 224


def preprocess_image(image: Image.Image) -> np.ndarray:
    """Preprocess a PIL image for model prediction."""
    image = image.resize((IMG_SIZE, IMG_SIZE))
    img_array = np.array(image, dtype=np.float32) / 255.0  # normalize to [0, 1]
    img_array = np.expand_dims(img_array, axis=0)          # add batch dimension
    return img_array


@app.get("/")
async def root():
    return {
        "message": "Pneumonia Detection API",
        "status": "running",
        "model_loaded": model is not None,
    }


@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "model_loaded": model is not None,
    }


@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    """Predict pneumonia from a chest X-ray image."""

    if model is None:
        return {
            "error": "Model not loaded. Please contact the administrator.",
            "probability": 0.0,
            "class": "Unknown",
        }

    # Validate file type
    if not file.content_type.startswith("image/"):
        return {
            "error": "Invalid file type. Please upload an image.",
            "probability": 0.0,
            "class": "Error",
        }

    try:
        contents = await file.read()
        image = Image.open(io.BytesIO(contents)).convert("RGB")
        processed = preprocess_image(image)

        prediction = model.predict(processed)[0][0]

        return {
            "probability": float(prediction),
            "class": "Positive" if prediction > 0.5 else "Negative",
            "filename": file.filename,
        }

    except Exception as e:
        return {
            "error": str(e),
            "probability": 0.0,
            "class": "Error",
        }
