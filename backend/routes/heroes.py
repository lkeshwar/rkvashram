from fastapi import APIRouter, HTTPException
from backend.data.heroes import HEROES, HERO_DETAILS
from backend.data.inspirations import INSPIRATIONS

router = APIRouter()


@router.get("/heroes")
def get_heroes():
    return HEROES


@router.get("/inspirations")
def get_inspirations():
    return INSPIRATIONS


@router.get("/details/{hero_id}")
def get_hero_detail(hero_id: str):
    if hero_id not in HERO_DETAILS:
        raise HTTPException(status_code=404, detail="Hero not found")
    basic_info = next((h for h in HEROES + INSPIRATIONS if h["id"] == hero_id), {})
    # Normalize inspiration fields to match the expected title/subtitle shape
    if "titleLine" in basic_info or "nameLine" in basic_info:
        basic_info = {
            **basic_info,
            "title": f"{basic_info.get('titleLine', '')} {basic_info.get('nameLine', '')}".strip(),
            "subtitle": basic_info.get("details", ""),
            "description": basic_info.get("details", ""),
        }
    return {**basic_info, **HERO_DETAILS[hero_id]}
