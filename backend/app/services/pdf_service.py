from reportlab.lib.units import inch
from reportlab.pdfgen import canvas


def generate_invoice_pdf(invoice, filename):

    c = canvas.Canvas(filename)

    c.setFont("Helvetica-Bold", 18)
    c.drawString(180, 800, "SENTIO AI")

    c.setFont("Helvetica", 12)

    y = 760

    c.drawString(50, y, f"Invoice ID : {invoice['sale_id']}")
    y -= 20

    c.drawString(50, y, f"Customer : {invoice['customer']['name']}")
    y -= 20

    c.drawString(50, y, f"Email : {invoice['customer']['email']}")
    y -= 40

    c.drawString(50, y, "Items")
    y -= 20

    for item in invoice["items"]:

        c.drawString(
            50,
            y,
            f"{item['product']} | Qty: {item['quantity']} | Price: ₹{item['price']} | Subtotal: ₹{item['subtotal']}"
        )

        y -= 20

    y -= 20

    c.setFont("Helvetica-Bold", 13)

    c.drawString(
        50,
        y,
        f"Total Amount : ₹{invoice['total']}"
    )

    c.save()
