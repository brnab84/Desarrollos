import React from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { FileText, Settings, ShieldCheck, Zap, Download } from 'lucide-react';

export default function Home() {
  return (
    <div className="space-y-12 py-4">
      {/* Hero Section */}
      <section className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight">
          Facturación para Monotributo <span className="text-blue-600">Fácil y Rápida</span>
        </h1>
        <p className="text-xl text-slate-600">
          La herramienta más sencilla para emitir tus facturas C. Sin complicaciones, directo al grano.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Link href="/facturar">
            <Button size="lg" className="h-12 px-8">
              <FileText className="h-5 w-5 mr-2" />
              Empezar a Facturar
            </Button>
          </Link>
          <Link href="/config">
            <Button variant="outline" size="lg" className="h-12 px-8">
              <Settings className="h-5 w-5 mr-2" />
              Configurar Mis Datos
            </Button>
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="text-center hover:shadow-md transition-shadow">
          <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
            <Zap className="h-6 w-6 text-blue-600" />
          </div>
          <h3 className="text-xl font-bold mb-2">Rápido e Intuitivo</h3>
          <p className="text-slate-500">
            Diseñado para que factures en segundos. Menos clics, más productividad.
          </p>
        </Card>

        <Card className="text-center hover:shadow-md transition-shadow">
          <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="h-6 w-6 text-green-600" />
          </div>
          <h3 className="text-xl font-bold mb-2">Privacidad Total</h3>
          <p className="text-slate-500">
            Tus datos se guardan localmente en tu navegador. No enviamos nada a servidores externos.
          </p>
        </Card>

        <Card className="text-center hover:shadow-md transition-shadow">
          <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
            <Download className="h-6 w-6 text-purple-600" />
          </div>
          <h3 className="text-xl font-bold mb-2">Listo para Imprimir</h3>
          <p className="text-slate-500">
            Genera un PDF impecable siguiendo el formato oficial de Factura C de AFIP.
          </p>
        </Card>
      </section>

      {/* Instructions */}
      <section className="bg-white rounded-2xl border border-slate-200 p-8 md:p-12">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">¿Cómo funciona?</h2>
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="bg-slate-900 text-white w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold">1</div>
              <div>
                <h4 className="text-lg font-bold">Configura tus datos</h4>
                <p className="text-slate-600">Ingresa tu CUIT, Razón Social y demás datos fiscales por única vez.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-slate-900 text-white w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold">2</div>
              <div>
                <h4 className="text-lg font-bold">Carga los datos del receptor</h4>
                <p className="text-slate-600">Completa a quién le emites la factura y los conceptos a cobrar.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-slate-900 text-white w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold">3</div>
              <div>
                <h4 className="text-lg font-bold">Imprime o Descarga</h4>
                <p className="text-slate-600">Previsualiza el comprobante y guárdalo como PDF o imprímelo directamente.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="text-center text-slate-400 text-sm pb-8">
        <p>© {new Date().getFullYear()} FactuFácil Argentina. Herramienta gratuita para monotributistas.</p>
      </footer>
    </div>
  );
}
