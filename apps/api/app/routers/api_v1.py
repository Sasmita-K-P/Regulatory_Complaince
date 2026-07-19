from fastapi import APIRouter

router = APIRouter(prefix="/api/v1", tags=["api"])


@router.get("")
async def api_root() -> dict[str, str]:
    return {"message": "Regulatory Compliance API v0.1"}
