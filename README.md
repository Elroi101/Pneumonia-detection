# Pneumonia Detection System

A full-stack AI application that detects pneumonia from chest X-ray images using a deep learning model.

## Features

- Upload chest X-ray images through a React interface
- FastAPI backend for inference
- TensorFlow/Keras CNN model prediction
- REST API communication between frontend and backend
- Health-check endpoint

## Project Structure

```
.
├── main.py                 # FastAPI backend
├── requirements.txt        # Python dependencies
├── src/                    # React frontend
├── public/
├── package.json
├── .env.example
└── models/                 # Model files (not included in Git)
```

## Why the model is not included

The trained model and ML dependencies can be very large (around GBs). GitHub repositories should not contain large generated artifacts.

For deployment:

1. Create a `models` folder.
2. Place the trained model inside it:

```
models/modelm.keras
```

3. Set:

```
MODEL_PATH=./models/modelm.keras
```

For large files, use:
- Git LFS
- Cloud storage (AWS S3, Google Cloud Storage, Hugging Face Hub)
- Model download script during deployment

## Backend Setup

Create an environment:

```bash
python -m venv .venv
```

Activate it:

Windows:
```bash
.venv\Scripts\activate
```

Linux/Mac:
```bash
source .venv/bin/activate
```

Install:

```bash
pip install -r requirements.txt
```

Run API:

```bash
uvicorn main:app --reload
```

API runs at:

```
http://localhost:8000
```

## Frontend Setup

Install dependencies:

```bash
npm install
```

Create `.env`:

```
REACT_APP_API_URL=http://localhost:8000
```

Start:

```bash
npm start
```

## API Endpoints

### Health Check

```
GET /health
```

### Prediction

```
POST /predict
```

Input:
- image file (`multipart/form-data`)

Output example:

```json
{
  "probability": 0.91,
  "class": "Positive",
  "filename": "xray.png"
}
```

## Limitations

This project is for educational and research purposes. It is not a medical diagnostic tool.

## Future Improvements

- Add model explainability using Grad-CAM
- Add confidence visualization
- Containerize with Docker
- Deploy model separately from frontend
