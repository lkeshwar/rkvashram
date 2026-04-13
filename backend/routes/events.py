from fastapi import APIRouter, HTTPException
from backend.data.events import EVENTS

router = APIRouter()


@router.get("/events")
def get_events():
    return EVENTS


@router.get("/events/{event_id}")
def get_event(event_id: str):
    event = next((e for e in EVENTS if e["id"] == event_id), None)
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    return event
