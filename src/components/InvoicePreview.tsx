import React from 'react';
import { Card } from './ui/Card';
import { IssuerData } from '@/app/config/page';
import { InvoiceData } from '@/app/facturar/page';
import { format } from 'date-fns';

interface InvoicePreviewProps {
  issuer: IssuerData;
  invoice: InvoiceData;
}

export const InvoicePreview = ({ issuer, invoice }: InvoicePreviewProps) => {
  return (
    <Card className="max-w-[800px] mx-auto bg-white p-0 shadow-lg border-slate-300 print:shadow-none print:border-none print:m-0">
      <div className="p-8 space-y-8">
        {/* Header */}
        <div className="flex justify-between border-b-2 border-slate-900 pb-4">
          <div className="flex-1">
            <h2 className="text-2xl font-bold uppercase">{issuer.businessName}</h2>
            <p className="text-sm">Domicilio Comercial: {issuer.address}</p>
            <p className="text-sm">Condición frente al IVA: {issuer.condition}</p>
          </div>

          <div className="flex flex-col items-center justify-center px-8 border-x-2 border-slate-900 mx-4">
            <span className="text-4xl font-bold">C</span>
            <span className="text-[10px] font-bold">COD. 011</span>
          </div>

          <div className="flex-1 text-right">
            <h2 className="text-xl font-bold uppercase">Factura</h2>
            <p className="font-bold">Nº {invoice.number}</p>
            <p className="font-bold">FECHA {format(new Date(invoice.date), 'dd/MM/yyyy')}</p>
            <div className="mt-2 text-xs">
              <p>CUIT: {issuer.cuit}</p>
              <p>Ingresos Brutos: {issuer.iibb}</p>
              <p>Inicio de Actividades: {invoice.date}</p>
            </div>
          </div>
        </div>

        {/* Recipient */}
        <div className="grid grid-cols-2 gap-4 border-b-2 border-slate-900 pb-4 text-sm">
          <div>
            <p><span className="font-bold">CUIT:</span> {invoice.recipient.cuit}</p>
            <p><span className="font-bold">Apellido y Nombre / Razón Social:</span> {invoice.recipient.name}</p>
          </div>
          <div className="text-right">
            <p><span className="font-bold">Condición frente al IVA:</span> {invoice.recipient.condition}</p>
            <p><span className="font-bold">Domicilio:</span> {invoice.recipient.address}</p>
          </div>
        </div>

        {/* Table */}
        <div className="min-h-[300px]">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b-2 border-slate-900 bg-slate-100">
                <th className="text-left py-2 px-1">Código</th>
                <th className="text-left py-2 px-1">Producto / Servicio</th>
                <th className="text-right py-2 px-1">Cantidad</th>
                <th className="text-right py-2 px-1">U. Medida</th>
                <th className="text-right py-2 px-1">Precio Unit.</th>
                <th className="text-right py-2 px-1">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, index) => (
                <tr key={item.id} className="border-b border-slate-200">
                  <td className="py-2 px-1">{index + 1}</td>
                  <td className="py-2 px-1">{item.description}</td>
                  <td className="py-2 px-1 text-right">{item.quantity}</td>
                  <td className="py-2 px-1 text-right">unidades</td>
                  <td className="py-2 px-1 text-right">${item.unitPrice.toLocaleString('es-AR', { minimumFractionDigits: 2 })}</td>
                  <td className="py-2 px-1 text-right">${item.total.toLocaleString('es-AR', { minimumFractionDigits: 2 })}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex justify-end pt-4">
          <div className="w-64 space-y-2 border-t-2 border-slate-900 pt-2">
            <div className="flex justify-between font-bold">
              <span>Subtotal:</span>
              <span>${invoice.subtotal.toLocaleString('es-AR', { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between text-xl font-bold">
              <span>Total:</span>
              <span>${invoice.total.toLocaleString('es-AR', { minimumFractionDigits: 2 })}</span>
            </div>
          </div>
        </div>

        <div className="pt-12 text-[10px] text-slate-400 text-center uppercase italic">
          Esta es una representación gráfica de una factura C para fines ilustrativos.
          No tiene validez fiscal ante AFIP.
        </div>
      </div>
    </Card>
  );
};
