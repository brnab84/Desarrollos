'use client';

import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Save, AlertCircle, CheckCircle2 } from 'lucide-react';

export interface IssuerData {
  businessName: string;
  cuit: string;
  address: string;
  iibb: string;
  activityStart: string;
  condition: string;
}

const initialData: IssuerData = {
  businessName: '',
  cuit: '',
  address: '',
  iibb: '',
  activityStart: '',
  condition: 'Responsable Monotributo',
};

export default function ConfigPage() {
  const [data, setData] = useState<IssuerData>(initialData);
  const [status, setStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Partial<Record<keyof IssuerData, string>>>({});

  useEffect(() => {
    const saved = localStorage.getItem('issuer-data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setData(parsed);
      } catch (e) {
        console.error('Failed to parse saved data', e);
      }
    }
  }, []);

  const validateCuit = (cuit: string) => {
    const cleanCuit = cuit.replace(/\D/g, '');
    if (cleanCuit.length !== 11) return false;

    const factors = [5, 4, 3, 2, 7, 6, 5, 4, 3, 2];
    let sum = 0;
    for (let i = 0; i < 10; i++) {
      sum += parseInt(cleanCuit[i]) * factors[i];
    }

    const checkDigit = parseInt(cleanCuit[10]);
    const result = 11 - (sum % 11);
    const computedDigit = result === 11 ? 0 : result === 10 ? 9 : result;

    return checkDigit === computedDigit;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));

    // Clear error when user starts typing
    if (errors[name as keyof IssuerData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('saving');

    const newErrors: Partial<Record<keyof IssuerData, string>> = {};
    if (!data.businessName) newErrors.businessName = 'El nombre o razón social es obligatorio';
    if (!data.cuit) {
      newErrors.cuit = 'El CUIT es obligatorio';
    } else if (!validateCuit(data.cuit)) {
      newErrors.cuit = 'CUIT inválido (debe tener 11 dígitos y ser válido)';
    }
    if (!data.address) newErrors.address = 'El domicilio comercial es obligatorio';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setStatus('error');
      return;
    }

    localStorage.setItem('issuer-data', JSON.stringify(data));
    setStatus('success');

    setTimeout(() => {
      setStatus('idle');
    }, 3000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold text-slate-900">Configuración</h1>
        <p className="text-slate-500">Configura tus datos de facturación para que aparezcan en tus comprobantes.</p>
      </div>

      <form onSubmit={handleSave}>
        <Card title="Datos del Emisor" description="Esta información se utilizará como cabecera de tus facturas.">
          <div className="grid grid-cols-1 gap-6">
            <Input
              label="Nombre y Apellido / Razón Social"
              name="businessName"
              value={data.businessName}
              onChange={handleChange}
              placeholder="Ej: Juan Pérez"
              error={errors.businessName}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="CUIT"
                name="cuit"
                value={data.cuit}
                onChange={handleChange}
                placeholder="20-XXXXXXXX-X"
                error={errors.cuit}
              />

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700">Condición frente al IVA</label>
                <select
                  name="condition"
                  value={data.condition}
                  onChange={handleChange}
                  className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Responsable Monotributo">Responsable Monotributo</option>
                  <option value="IVA Responsable Inscripto">IVA Responsable Inscripto</option>
                  <option value="IVA Exento">IVA Exento</option>
                </select>
              </div>
            </div>

            <Input
              label="Domicilio Comercial"
              name="address"
              value={data.address}
              onChange={handleChange}
              placeholder="Ej: Av. Siempreviva 742, CABA"
              error={errors.address}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Ingresos Brutos"
                name="iibb"
                value={data.iibb}
                onChange={handleChange}
                placeholder="Ej: 20-XXXXXXXX-X o Convenio Multilateral"
              />
              <Input
                label="Inicio de Actividades"
                name="activityStart"
                type="date"
                value={data.activityStart}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between">
            <div>
              {status === 'success' && (
                <div className="flex items-center text-green-600 text-sm font-medium">
                  <CheckCircle2 className="h-4 w-4 mr-1.5" />
                  Datos guardados correctamente
                </div>
              )}
              {status === 'error' && (
                <div className="flex items-center text-red-600 text-sm font-medium">
                  <AlertCircle className="h-4 w-4 mr-1.5" />
                  Por favor, revisa los errores
                </div>
              )}
            </div>
            <Button type="submit" className="w-full md:w-auto" disabled={status === 'saving'}>
              <Save className="h-4 w-4 mr-2" />
              {status === 'saving' ? 'Guardando...' : 'Guardar Configuración'}
            </Button>
          </div>
        </Card>
      </form>
    </div>
  );
}
