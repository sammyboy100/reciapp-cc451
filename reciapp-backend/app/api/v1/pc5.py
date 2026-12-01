"""Detalle del recojo tipo app de transporte: estado en vivo, hora estimada,
fotos del vecino, perfil público del reciclador con estrellas y reseñas, y
calificación al terminar.
"""
from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from app.api.v1.dependencies import get_current_user, require_role
from app.db.session import get_db
from app.models.pc5 import Calificacion
from app.models.solicitud import Solicitud
from app.models.user import Usuario
from app.services import detalle_solicitud as det
from app.services.notificaciones import registrar

router = APIRouter()


def _solicitud_visible(db: Session, solicitud_id: int, user: Usuario) -> Solicitud:
    s = db.get(Solicitud, solicitud_id)
    if not s:
        raise HTTPException(status_code=404, detail="Solicitud no encontrada")
    if user.rol == "admin" or s.ciudadano_id == user.id or s.reciclador_id == user.id:
        return s
    if user.rol == "reciclador" and s.estado == "pendiente":
        return s
    raise HTTPException(status_code=403, detail="No tienes acceso a esta solicitud")


@router.get("/solicitudes/{solicitud_id}/detalle", tags=["Detalle del recojo"],
            summary="Estado, hora estimada, fotos, reciclador y línea de tiempo")
def detalle(solicitud_id: int, db: Session = Depends(get_db), user: Usuario = Depends(get_current_user)):
    return det.detalle(db, _solicitud_visible(db, solicitud_id, user))


class FotosIn(BaseModel):
    fotos: list[str] = Field(min_length=1, max_length=6)


@router.post("/solicitudes/{solicitud_id}/fotos", tags=["Detalle del recojo"], summary="Agregar fotos de lo que se va a reciclar")
def agregar_fotos(solicitud_id: int, data: FotosIn, db: Session = Depends(get_db),
                  user: Usuario = Depends(require_role("ciudadano"))):
    s = _solicitud_visible(db, solicitud_id, user)
    if s.ciudadano_id != user.id:
        raise HTTPException(status_code=403, detail="Solo el vecino que pidió el recojo puede agregar fotos")
    if s.estado in ("completada", "cancelada"):
        raise HTTPException(status_code=409, detail="Este recojo ya terminó")
    fotos = det.agregar_fotos(db, s.id, data.fotos)
    if s.reciclador_id:
        registrar(s.reciclador_id, "El vecino agregó fotos", "Mira qué material vas a recoger.", "/reciclador", tipo="fotos", db=db)
    return {"fotos": fotos}


class CalificacionIn(BaseModel):
    estrellas: int = Field(ge=1, le=5)
    comentario: str | None = Field(default=None, max_length=400)
    etiquetas: list[str] = []


@router.post("/solicitudes/{solicitud_id}/calificar", tags=["Detalle del recojo"], status_code=201,
             summary="Calificar al reciclador (1 a 5 estrellas)")
def calificar(solicitud_id: int, data: CalificacionIn, db: Session = Depends(get_db),
              user: Usuario = Depends(require_role("ciudadano"))):
    s = _solicitud_visible(db, solicitud_id, user)
    if s.ciudadano_id != user.id:
        raise HTTPException(status_code=403, detail="Solo el vecino del recojo puede calificarlo")
    if s.estado != "completada" or not s.reciclador_id:
        raise HTTPException(status_code=409, detail="Podrás calificar cuando el recojo esté completado")
    if db.query(Calificacion).filter(Calificacion.solicitud_id == s.id).first():
        raise HTTPException(status_code=409, detail="Ya calificaste este recojo")
    etiquetas = [t for t in data.etiquetas if t in det.ETIQUETAS]
    c = Calificacion(solicitud_id=s.id, ciudadano_id=user.id, reciclador_id=s.reciclador_id, estrellas=data.estrellas,
                     comentario=(data.comentario or "").strip() or None, etiquetas=",".join(etiquetas))
    db.add(c)
    db.commit()
    registrar(s.reciclador_id, f"Te calificaron con {data.estrellas} {'estrella' if data.estrellas == 1 else 'estrellas'}",
              data.comentario or "Gracias por tu trabajo.", "/perfil", tipo="calificacion", db=db)
    return {"estrellas": c.estrellas, "comentario": c.comentario, "etiquetas": etiquetas}


@router.get("/recicladores/{reciclador_id}/perfil", tags=["Detalle del recojo"],
            summary="Perfil público del reciclador: estrellas, reseñas, vehículo")
def perfil(reciclador_id: int, db: Session = Depends(get_db), user: Usuario = Depends(get_current_user)):
    r = db.get(Usuario, reciclador_id)
    if not r or r.rol != "reciclador":
        raise HTTPException(status_code=404, detail="Reciclador no encontrado")
    return det.perfil_reciclador(db, r, resenas=20)
