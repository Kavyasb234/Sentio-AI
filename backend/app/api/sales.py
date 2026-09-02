from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.dependencies import get_db
from app.schemas.sale_schema import SaleCreate, SaleResponse
from app.services.sale_service import (create_sale,get_all_sales,get_sale_by_id,get_invoice,get_invoice)
from app.schemas.invoice_schema import InvoiceResponse
from fastapi.responses import FileResponse

from app.services.pdf_service import generate_invoice_pdf

router = APIRouter(
    prefix="/sales",
    tags=["Sales"]
)


@router.post("/", response_model=SaleResponse)
def add_sale(
    sale: SaleCreate,
    db: Session = Depends(get_db)
):
    new_sale = create_sale(db, sale)

    if new_sale is None:
        raise HTTPException(
            status_code=400,
            detail="Invalid product or insufficient stock."
        )

    return new_sale
@router.get("/", response_model=list[SaleResponse])
def get_sales(
    db: Session = Depends(get_db)
):
    return get_all_sales(db)
@router.get("/{sale_id}", response_model=SaleResponse)
def get_sale(
    sale_id: int,
    db: Session = Depends(get_db)
):
    sale = get_sale_by_id(db, sale_id)

    if sale is None:
        raise HTTPException(
            status_code=404,
            detail="Sale not found."
        )

    return sale
@router.get("/invoice/{sale_id}", response_model=InvoiceResponse)
def invoice(
    sale_id: int,
    db: Session = Depends(get_db)
):
    invoice = get_invoice(db, sale_id)

    if invoice is None:
        raise HTTPException(
            status_code=404,
            detail="Sale not found."
        )

    return invoice
@router.get("/invoice/{sale_id}/pdf")
def download_invoice(
    sale_id: int,
    db: Session = Depends(get_db)
):

    invoice = get_invoice(db, sale_id)

    if invoice is None:
        raise HTTPException(
            status_code=404,
            detail="Sale not found."
        )

    filename = f"invoice_{sale_id}.pdf"

    generate_invoice_pdf(invoice, filename)

    return FileResponse(
        path=filename,
        filename=filename,
        media_type="application/pdf"
    )