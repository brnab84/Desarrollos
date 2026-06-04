'use client';

import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Plus, Trash2, FileCheck, ArrowLeft, Printer } from 'lucide-react';
import { InvoicePreview } from '@/components/InvoicePreview';
import { IssuerData } from '../config/page';

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface RecipientData {
  name: string;
  cuit: string;
  condition: string;
  address: string;
}

export interface InvoiceData {
  number: string;
  date: string;
  recipient: RecipientData;
  items: InvoiceItem[];
  subtotal: number;
  total: number;
}

const initialRecipient: RecipientData = {
  name: '',
  cuit: '',
  condition: 'Consumidor Final',
  address: '',
};

const initialItem = (): InvoiceItem => ({
  id: Math.random().toString(36).substr(2, 9),
  description: '',
  quantity: 1,
  unitPrice: 0,
  total: 0,
});

export default function FacturarPage() {
  const [issuer, setIssuer] = useState<IssuerData | null>(null);
  const [invoice, setInvoice] = useState<InvoiceData>({
    number: '0001-00000001',
    date: new Date().toISOString().split('T')[0],
    recipient: initialRecipient,
    items: [initialItem()],
    subtotal: 0,
    total: 0,
  });
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('issuer-data');
    if (saved) {
      const parsed = JSON.parse(saved);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIssuer(parsed);
    }
  }, []);

  const calculateTotals = (items: InvoiceItem[]) => {
    const total = items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
    return { subtotal: total, total };
  };

  const handleRecipientChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setInvoice(prev => ({
      ...prev,
      recipient: { ...prev.recipient, [name]: value }
    }));
  };

  const handleItemChange = (id: string, field: keyof InvoiceItem, value: string | number) => {
    const newItems = invoice.items.map(item => {
      if (item.id === id) {
        const updatedItem = { ...item, [field]: value };
        if (field === 'quantity' || field === 'unitPrice') {
          updatedItem.total = Number(updatedItem.quantity) * Number(updatedItem.unitPrice);
        }
        return updatedItem;
      }
      return item;
    });

    const { total } = calculateTotals(newItems);
    setInvoice(prev => ({ ...prev, items: newItems, total, subtotal: total }));
  };

  const addItem = () => {
    setInvoice(prev => ({
      ...prev,
      items: [...prev.items, initialItem()]
    }));
  };

  const removeItem = (id: string) => {
    if (invoice.items.length === 1) return;
    const newItems = invoice.items.filter(item => item.id !== id);
    const { total } = calculateTotals(newItems);
    setInvoice(prev => ({ ...prev, items: newItems, total, subtotal: total }));
  };

  if (!issuer) {
    return (
      <div className="max-w-md mx-auto text-center space-y-4 py-12">
        <div className="bg-amber-50 text-amber-800 p-6 rounded-lg border border-amber-200">
          <h2 className="text-xl font-bold mb-2">Configuración Requerida</h2>
          <p>Primero debes configurar tus datos de emisor para poder generar facturas.</p>
        </div>
        <Button onClick={() => window.location.href = '/config'}>
          Ir a Configuración
        </Button>
      </div>
    );
  }

  if (showPreview) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center print:hidden">
          <Button variant="outline" onClick={() => setShowPreview(false)}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver a Editar
          </Button>
          <Button onClick={() => window.print()}>
            <Printer className="h-4 w-4 mr-2" />
            Imprimir Factura
          </Button>
        </div>
        <InvoicePreview issuer={issuer} invoice={invoice} />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold text-slate-900">Nueva Factura C</h1>
        <p className="text-slate-500">Completa los datos del receptor y los items a facturar.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="Datos de la Factura" className="md:col-span-1">
          <div className="space-y-4">
            <Input
              label="Número de Factura"
              value={invoice.number}
              onChange={(e) => setInvoice(prev => ({ ...prev, number: e.target.value }))}
            />
            <Input
              label="Fecha"
              type="date"
              value={invoice.date}
              onChange={(e) => setInvoice(prev => ({ ...prev, date: e.target.value }))}
            />
          </div>
        </Card>

        <Card title="Datos del Receptor" className="md:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Nombre / Razón Social"
              name="name"
              value={invoice.recipient.name}
              onChange={handleRecipientChange}
              placeholder="Ej: Cliente Final"
            />
            <Input
              label="CUIT / DNI"
              name="cuit"
              value={invoice.recipient.cuit}
              onChange={handleRecipientChange}
              placeholder="20-XXXXXXXX-X"
            />
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Condición IVA</label>
              <select
                name="condition"
                value={invoice.recipient.condition}
                onChange={handleRecipientChange}
                className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Consumidor Final">Consumidor Final</option>
                <option value="IVA Responsable Inscripto">IVA Responsable Inscripto</option>
                <option value="IVA Exento">IVA Exento</option>
                <option value="Responsable Monotributo">Responsable Monotributo</option>
              </select>
            </div>
            <Input
              label="Domicilio"
              name="address"
              value={invoice.recipient.address}
              onChange={handleRecipientChange}
              placeholder="Dirección del cliente"
            />
          </div>
        </Card>
      </div>

      <Card title="Items / Servicios">
        <div className="space-y-4">
          <div className="hidden md:grid grid-cols-12 gap-4 mb-2 px-1 text-sm font-semibold text-slate-700">
            <div className="col-span-6">Descripción</div>
            <div className="col-span-2 text-center">Cant.</div>
            <div className="col-span-2 text-right">Precio Unit.</div>
            <div className="col-span-2 text-right">Subtotal</div>
          </div>

          {invoice.items.map((item) => (
            <div key={item.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start border-b border-slate-100 pb-4 md:pb-2">
              <div className="col-span-6">
                <Input
                  placeholder="Descripción del servicio o producto"
                  value={item.description}
                  onChange={(e) => handleItemChange(item.id, 'description', e.target.value)}
                />
              </div>
              <div className="col-span-2">
                <Input
                  type="number"
                  className="text-center"
                  value={item.quantity}
                  onChange={(e) => handleItemChange(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                />
              </div>
              <div className="col-span-2">
                <Input
                  type="number"
                  className="text-right"
                  value={item.unitPrice}
                  onChange={(e) => handleItemChange(item.id, 'unitPrice', parseFloat(e.target.value) || 0)}
                />
              </div>
              <div className="col-span-2 flex items-center space-x-2">
                <div className="w-full text-right font-medium py-2">
                  ${(item.quantity * item.unitPrice).toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-slate-400 hover:text-red-500 transition-colors p-2"
                  disabled={invoice.items.length === 1}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}

          <div className="flex flex-col md:flex-row justify-between items-center pt-4">
            <Button variant="outline" size="sm" onClick={addItem}>
              <Plus className="h-4 w-4 mr-2" />
              Agregar Item
            </Button>

            <div className="mt-4 md:mt-0 text-right space-y-1">
              <p className="text-slate-500 text-sm">Subtotal: ${invoice.subtotal.toLocaleString('es-AR', { minimumFractionDigits: 2 })}</p>
              <p className="text-2xl font-bold text-slate-900">Total: ${invoice.total.toLocaleString('es-AR', { minimumFractionDigits: 2 })}</p>
            </div>
          </div>
        </div>
      </Card>

      <div className="flex justify-end pt-4">
        <Button size="lg" className="w-full md:w-auto" onClick={() => setShowPreview(true)}>
          <FileCheck className="h-5 w-5 mr-2" />
          Previsualizar Factura
        </Button>
      </div>
    </div>
  );
}
