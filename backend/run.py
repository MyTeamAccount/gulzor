import uvicorn
import logging
from app.main import app

# Configure logging
logging.basicConfig(level=logging.DEBUG)
logger = logging.getLogger(__name__)

if __name__ == "__main__":
    logger.info("Starting Gulzor Plant Marketplace Backend...")
    try:
        uvicorn.run(
            "app.main:app",
            host="0.0.0.0",  # Allow external connections
            port=8000,
            reload=True,
            log_level="debug"
        )
    except Exception as e:
        logger.error(f"Failed to start server: {e}")
        raise
