"""
NeuroMarket Backend API
FastAPI application for AI Model Marketplace
"""

from fastapi import FastAPI, HTTPException, Depends, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
import uvicorn
import os
from typing import List, Optional
import asyncio
import json

from .models.ai_model import AIModelCreate, AIModelResponse, InferenceRequest
from .services.ipfs_service import IPFSService
from .services.blockchain_service import BlockchainService
from .services.ai_service import AIInferenceService
from .utils.config import settings

# Initialize FastAPI app
app = FastAPI(
    title="NeuroMarket API",
    description="Decentralized AI Model Marketplace Backend",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Configure for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Security
security = HTTPBearer()

# Services
ipfs_service = IPFSService()
blockchain_service = BlockchainService()
ai_service = AIInferenceService()

@app.on_event("startup")
async def startup_event():
    """Initialize services on startup"""
    print("🚀 Starting NeuroMarket Backend...")
    await blockchain_service.initialize()
    print("✅ Services initialized successfully")

@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "message": "NeuroMarket API is running! 🧠⛓️",
        "version": "1.0.0",
        "status": "healthy"
    }

@app.get("/health")
async def health_check():
    """Detailed health check"""
    return {
        "api": "healthy",
        "ipfs": await ipfs_service.health_check(),
        "blockchain": await blockchain_service.health_check(),
        "ai_engine": ai_service.health_check()
    }

# Model Management Endpoints

@app.post("/models/upload", response_model=dict)
async def upload_model(
    file: UploadFile = File(...),
    metadata: str = None,
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    """Upload AI model to IPFS and register on blockchain"""
    try:
        # Validate file
        if not file.filename.endswith(('.pkl', '.pt', '.onnx', '.h5')):
            raise HTTPException(400, "Invalid model file format")
        
        # Parse metadata
        model_metadata = json.loads(metadata) if metadata else {}
        
        # Upload to IPFS
        file_content = await file.read()
        ipfs_hash = await ipfs_service.upload_file(file_content, file.filename)
        
        # Register on blockchain
        tx_hash = await blockchain_service.list_model(
            name=model_metadata.get("name", file.filename),
            description=model_metadata.get("description", ""),
            ipfs_hash=ipfs_hash,
            category=model_metadata.get("category", "General"),
            price=int(model_metadata.get("price", 1000000000000000))  # 0.001 ETH default
        )
        
        return {
            "success": True,
            "ipfs_hash": ipfs_hash,
            "transaction_hash": tx_hash,
            "message": "Model uploaded successfully!"
        }
        
    except Exception as e:
        raise HTTPException(500, f"Upload failed: {str(e)}")

@app.get("/models", response_model=List[AIModelResponse])
async def get_models(
    category: Optional[str] = None,
    limit: int = 20,
    offset: int = 0
):
    """Get all available models"""
    try:
        models = await blockchain_service.get_all_models()
        
        # Filter by category if specified
        if category:
            models = [m for m in models if m.get("category") == category]
        
        # Pagination
        paginated_models = models[offset:offset + limit]
        
        return paginated_models
        
    except Exception as e:
        raise HTTPException(500, f"Failed to fetch models: {str(e)}")

@app.get("/models/{model_id}", response_model=AIModelResponse)
async def get_model(model_id: int):
    """Get specific model details"""
    try:
        model = await blockchain_service.get_model(model_id)
        if not model:
            raise HTTPException(404, "Model not found")
        return model
        
    except Exception as e:
        raise HTTPException(500, f"Failed to fetch model: {str(e)}")

@app.post("/models/{model_id}/inference")
async def run_inference(
    model_id: int,
    request: InferenceRequest,
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    """Run AI model inference"""
    try:
        # Get model details
        model = await blockchain_service.get_model(model_id)
        if not model:
            raise HTTPException(404, "Model not found")
        
        # Check user credits (simplified - in production, verify on blockchain)
        # user_credits = await blockchain_service.get_user_credits(user_address)
        
        # Process payment on blockchain
        tx_hash = await blockchain_service.use_model(model_id)
        
        # Download model from IPFS if not cached
        model_file = await ipfs_service.download_file(model["ipfs_hash"])
        
        # Run inference
        result = await ai_service.run_inference(
            model_file=model_file,
            input_data=request.input_data,
            model_type=model.get("category", "General")
        )
        
        return {
            "success": True,
            "result": result,
            "transaction_hash": tx_hash,
            "model_id": model_id
        }
        
    except Exception as e:
        raise HTTPException(500, f"Inference failed: {str(e)}")

@app.get("/models/{model_id}/usage")
async def get_model_usage(model_id: int):
    """Get model usage statistics"""
    try:
        usage_stats = await blockchain_service.get_model_usage(model_id)
        return usage_stats
        
    except Exception as e:
        raise HTTPException(500, f"Failed to fetch usage stats: {str(e)}")

# User Management Endpoints

@app.post("/users/credits/add")
async def add_credits(
    amount: float,
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    """Add credits to user account"""
    try:
        # In production, verify payment first
        tx_hash = await blockchain_service.add_credits(amount)
        
        return {
            "success": True,
            "transaction_hash": tx_hash,
            "amount": amount
        }
        
    except Exception as e:
        raise HTTPException(500, f"Failed to add credits: {str(e)}")

@app.get("/users/{address}/models")
async def get_user_models(address: str):
    """Get models owned by user"""
    try:
        models = await blockchain_service.get_user_models(address)
        return models
        
    except Exception as e:
        raise HTTPException(500, f"Failed to fetch user models: {str(e)}")

@app.get("/users/{address}/credits")
async def get_user_credits(address: str):
    """Get user credit balance"""
    try:
        credits = await blockchain_service.get_user_credits(address)
        return {"credits": credits}
        
    except Exception as e:
        raise HTTPException(500, f"Failed to fetch credits: {str(e)}")

# Analytics Endpoints

@app.get("/analytics/platform")
async def get_platform_analytics():
    """Get platform-wide analytics"""
    try:
        total_models = await blockchain_service.get_total_models()
        total_usage = await blockchain_service.get_total_usage()
        
        return {
            "total_models": total_models,
            "total_usage": total_usage,
            "active_users": 0,  # Implement user tracking
            "total_revenue": 0   # Calculate from blockchain events
        }
        
    except Exception as e:
        raise HTTPException(500, f"Failed to fetch analytics: {str(e)}")

if __name__ == "__main__":
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )