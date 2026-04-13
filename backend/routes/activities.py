from fastapi import APIRouter
from backend.data.viveka_kirana import VIVEKA_KIRANA
from backend.data.vivekananda_makkala_koota import VIVEKANANDA_MAKKALA_KOOTA
from backend.data.yuva_parishad import YUVA_PARISHAD
from backend.data.cultural_orientation import CULTURAL_ORIENTATION

router = APIRouter()


@router.get("/viveka-kirana")
def get_viveka_kirana():
    return VIVEKA_KIRANA


@router.get("/vivekananda-makkala-koota")
def get_vivekananda_makkala_koota():
    return VIVEKANANDA_MAKKALA_KOOTA


@router.get("/yuva-parishad")
def get_yuva_parishad():
    return YUVA_PARISHAD


@router.get("/cultural-orientation")
def get_cultural_orientation():
    return CULTURAL_ORIENTATION
