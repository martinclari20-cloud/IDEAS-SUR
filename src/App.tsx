/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toPng } from 'html-to-image';
import { 
  Camera, 
  Car, 
  MapPin, 
  Gauge, 
  Share2, 
  Download, 
  ChevronRight, 
  ChevronLeft,
  Settings2,
  Image as ImageIcon,
  Type,
  Maximize
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface VehicleData {
  brand: string;
  model: string;
  year: string;
  kilometers: string;
  image: string;
  image2: string;
  location: string;
  accentColor: string;
  features: string;
  showBrand: boolean;
  showModel: boolean;
  showYear: boolean;
  showKilometers: boolean;
  showLocation: boolean;
  showFeatures: boolean;
  showImage: boolean;
  showImage2: boolean;
  imagePosition: number;
  image2Position: number;
  imageXPosition: number;
  image2XPosition: number;
  exportWidth: number;
  exportHeight: number;
  imageScale: number;
  image2Scale: number;
}

const DEFAULT_VEHICLE: VehicleData = {
  brand: 'PORSCHE',
  model: '911 Carrera S',
  year: '2023',
  kilometers: '12,500',
  image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1000',
  image2: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=1000',
  location: 'IDEAS SUR AUTOMOTORES',
  accentColor: '#10b981', // emerald-500
  features: 'Motor 3.0L Twin-Turbo, 450 HP, 0-100 en 3.5s',
  showBrand: true,
  showModel: true,
  showYear: true,
  showKilometers: true,
  showLocation: true,
  showFeatures: true,
  showImage: true,
  showImage2: true,
  imagePosition: 50,
  image2Position: 50,
  imageXPosition: 50,
  image2XPosition: 50,
  exportWidth: 2160,
  exportHeight: 3840,
  imageScale: 1,
  image2Scale: 1
};

// --- Template A: Editorial Bold (Recipe 2 inspired) ---
const TemplateA = ({ data, onUpdate }: { data: VehicleData, onUpdate: (field: keyof VehicleData, value: string) => void }) => {
  const modelRef = useRef<HTMLHeadingElement>(null);
  const [modelScale, setModelScale] = useState(1);

  const adjustModelSize = useCallback(() => {
    if (modelRef.current) {
      const container = modelRef.current.parentElement;
      if (container) {
        const containerWidth = container.offsetWidth;
        const textWidth = modelRef.current.scrollWidth;
        if (textWidth > containerWidth && containerWidth > 0) {
          setModelScale(containerWidth / textWidth);
        } else {
          setModelScale(1);
        }
      }
    }
  }, []);

  useEffect(() => {
    // Small delay to ensure DOM is ready
    const timer = setTimeout(adjustModelSize, 50);
    return () => clearTimeout(timer);
  }, [data.model, data.showModel, adjustModelSize]);

  return (
    <div className="relative w-full h-full text-white overflow-hidden font-sans">
      {/* Background Image with Overlay */}
      {data.showImage && (
        <div className="absolute inset-0">
          <motion.img 
            key={data.image}
            initial={{ scale: data.imageScale * 1.2, opacity: 0 }}
            animate={{ scale: data.imageScale, opacity: 0.8 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src={data.image} 
            alt="Vehicle" 
            className="w-full h-full object-cover"
            style={{ objectPosition: `${data.imageXPosition}% ${data.imagePosition}%` }}
          />
          {/* Radial Gradient Overlay: Black to White (Center) */}
          <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_20%,black_100%)] opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
        </div>
      )}

      {/* Content */}
      <div className="relative h-full flex flex-col justify-between p-6 text-center">
        <div className="flex justify-center items-start">
          <div className="backdrop-blur-md bg-black/20 border border-white/10 rounded-full px-3 py-1.5 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: data.accentColor }} />
            <span className="text-[8px] font-medium tracking-widest uppercase">En Stock</span>
          </div>
        </div>

        <div className="space-y-1 overflow-hidden flex flex-col items-center">
          {data.showBrand && (
            <motion.h2 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-[4.79vw] leading-[0.85] font-black uppercase tracking-tighter outline-none focus:ring-1 focus:ring-white/20 rounded w-full"
              contentEditable
              suppressContentEditableWarning
              onBlur={(e) => onUpdate('brand', e.currentTarget.textContent || '')}
            >
              {data.brand}
            </motion.h2>
          )}
          {data.showModel && (
            <div className="w-full overflow-visible flex justify-center">
              <motion.h1 
                ref={modelRef}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1, scale: modelScale }}
                transition={{ 
                  y: { delay: 0.1 },
                  scale: { duration: 0.3 }
                }}
                className="text-[8vw] leading-[0.85] font-black uppercase tracking-tighter text-transparent border-text outline-none focus:ring-1 focus:ring-white/20 rounded whitespace-nowrap origin-center"
                style={{ WebkitTextStroke: '1px white' }}
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => onUpdate('model', e.currentTarget.textContent || '')}
                onInput={adjustModelSize}
              >
                {data.model}
              </motion.h1>
            </div>
          )}
          {data.showFeatures && (
            <p 
              className="text-[8px] uppercase tracking-[0.2em] opacity-60 mt-2 outline-none focus:ring-1 focus:ring-white/20 rounded w-full font-bold"
              contentEditable
              suppressContentEditableWarning
              onBlur={(e) => onUpdate('features', e.currentTarget.textContent || '')}
            >
              {data.features}
            </p>
          )}
        </div>

        <div className={cn(
          "grid gap-3 border-t border-white/20 pt-4 translate-y-[20%]",
          (data.showKilometers && data.showYear) ? "grid-cols-2" : "grid-cols-1",
          (!data.showKilometers && !data.showYear) && "hidden"
        )}>
          {data.showKilometers && (
            <div className="text-center">
              <p className="text-[8px] uppercase tracking-widest opacity-60 mb-0.5">Kilometraje</p>
              <p 
                className="text-lg font-light italic outline-none focus:ring-1 focus:ring-white/20 rounded"
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => onUpdate('kilometers', e.currentTarget.textContent || '')}
              >
                {data.kilometers}
              </p>
            </div>
          )}
          {data.showYear && (
            <div className="text-center">
              <p className="text-[8px] uppercase tracking-widest opacity-60 mb-0.5">Año</p>
              <p 
                className="text-lg font-light italic outline-none focus:ring-1 focus:ring-white/20 rounded"
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => onUpdate('year', e.currentTarget.textContent || '')}
              >
                {data.year}
              </p>
            </div>
          )}
          <div className={cn("mt-2 flex justify-center", (data.showKilometers && data.showYear) ? "col-span-2" : "col-span-1")}>
            <button 
              className="w-32 py-2.5 rounded-lg text-[10px] font-bold uppercase tracking-[0.2em] transition-all hover:scale-[1.02] active:scale-[0.98]"
              style={{ backgroundColor: data.accentColor, color: '#000' }}
            >
              &nbsp;
            </button>
          </div>
        </div>

        {data.showLocation && (
          <div className="flex items-center justify-center -mt-2.5 mb-12">
            <div className="flex items-center gap-2 opacity-60">
              <MapPin size={12} />
              <span 
                className="text-[8px] uppercase tracking-wider outline-none focus:ring-1 focus:ring-white/20 rounded"
              >
                IDEAS SUR AUTOMOTORES
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// --- Template B: Minimal Luxury (Recipe 4 inspired) ---
const TemplateB = ({ data, onUpdate }: { data: VehicleData, onUpdate: (field: keyof VehicleData, value: string) => void }) => (
  <div className="relative w-full h-full bg-[#0a0a0a] text-white overflow-hidden font-sans">
    {/* Background Image with Overlay */}
    {data.showImage && (
      <div className="absolute inset-0">
        <motion.img 
          key={data.image}
          initial={{ scale: data.imageScale * 1.1, opacity: 0 }}
          animate={{ scale: data.imageScale, opacity: 0.7 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          src={data.image} 
          alt="Vehicle" 
          className="w-full h-full object-cover"
          style={{ objectPosition: `${data.imageXPosition}% ${data.imagePosition}%` }}
        />
        {/* Radial Gradient Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_20%,black_100%)] opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/90" />
      </div>
    )}

    {/* Content */}
    <div className="relative h-full flex flex-col justify-between p-10">
      <div className="flex justify-between items-start">
        <div className="backdrop-blur-md bg-black/20 border border-white/10 rounded-full px-4 py-2 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: data.accentColor }} />
          <span className="text-[10px] font-medium tracking-widest uppercase">En Stock</span>
        </div>
      </div>

      <div className="space-y-8">
        <div>
          <div className="flex items-end gap-2 mb-4">
            <div className="h-[1px] flex-1 bg-white/20 mb-1.5" />
          </div>
          {data.showBrand && (
            <h2 
              className="text-sm font-light tracking-[0.4em] uppercase opacity-70 mb-2 outline-none focus:ring-1 focus:ring-white/20 rounded"
              contentEditable
              suppressContentEditableWarning
              onBlur={(e) => onUpdate('brand', e.currentTarget.textContent || '')}
            >
              {data.brand}
            </h2>
          )}
          {data.showModel && (
            <h1 
              className="text-5xl font-light tracking-tight mb-4 leading-tight outline-none focus:ring-1 focus:ring-white/20 rounded"
              contentEditable
              suppressContentEditableWarning
              onBlur={(e) => onUpdate('model', e.currentTarget.textContent || '')}
            >
              {data.model}
            </h1>
          )}
          {data.showFeatures && (
            <p 
              className="text-[10px] uppercase tracking-[0.1em] opacity-50 mb-4 italic outline-none focus:ring-1 focus:ring-white/20 rounded"
              contentEditable
              suppressContentEditableWarning
              onBlur={(e) => onUpdate('features', e.currentTarget.textContent || '')}
            >
              {data.features}
            </p>
          )}
          {data.showLocation && (
            <div className="flex items-center gap-2 opacity-60">
              <MapPin size={14} />
              <span 
                className="text-[10px] uppercase tracking-[0.2em] outline-none focus:ring-1 focus:ring-white/20 rounded"
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => onUpdate('location', e.currentTarget.textContent || '')}
              >
                {data.location}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-8">
            {data.showKilometers && (
              <>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest opacity-50 mb-1">Kilometraje</span>
                  <span 
                    className="text-xl font-medium outline-none focus:ring-1 focus:ring-white/20 rounded"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => onUpdate('kilometers', e.currentTarget.textContent || '')}
                  >
                    {data.kilometers}
                  </span>
                </div>
                <div className="w-[1px] h-10 bg-white/20" />
              </>
            )}
            {data.showYear && (
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest opacity-50 mb-1">Año</span>
                <span 
                  className="text-xl font-medium outline-none focus:ring-1 focus:ring-white/20 rounded"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => onUpdate('year', e.currentTarget.textContent || '')}
                >
                  {data.year}
                </span>
              </div>
            )}
          </div>

          <button 
            className="w-48 mx-auto rounded-full py-4 text-[10px] font-bold uppercase tracking-[0.3em] flex items-center justify-center gap-2 transition-all hover:brightness-110 active:scale-95 shadow-2xl"
            style={{ backgroundColor: data.accentColor, color: '#000' }}
          >
            &nbsp;
          </button>
        </div>
      </div>
    </div>
  </div>
);

// --- Template C: Split View (New) ---
const TemplateC = ({ data, onUpdate }: { data: VehicleData, onUpdate: (field: keyof VehicleData, value: string) => void }) => (
  <div className="relative w-full h-full text-white overflow-hidden font-sans flex flex-col">
    {/* Top Image */}
    {data.showImage && (
      <div className={cn(
        "relative overflow-hidden transition-all duration-700",
        data.showImage2 ? "h-1/2 border-b border-white/10" : "h-full"
      )}>
        <motion.img 
          key={data.image}
          initial={{ scale: data.imageScale * 1.1, opacity: 0 }}
          animate={{ scale: data.imageScale, opacity: 1 }}
          src={data.image} 
          alt="Vehicle Front" 
          className="w-full h-full object-cover"
          style={{ objectPosition: `${data.imageXPosition}% ${data.imagePosition}%` }}
        />
        {/* Radial Gradient Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_20%,black_100%)] opacity-40" />
        {!data.showImage2 && <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />}
      </div>
    )}

    {/* Bottom Image */}
    {data.showImage2 && (
      <div className={cn(
        "relative overflow-hidden transition-all duration-700",
        data.showImage ? "h-1/2" : "h-full"
      )}>
        <motion.img 
          key={data.image2}
          initial={{ scale: data.image2Scale * 1.1, opacity: 0 }}
          animate={{ scale: data.image2Scale, opacity: 1 }}
          transition={{ delay: 0.2 }}
          src={data.image2} 
          alt="Vehicle Detail" 
          className="w-full h-full object-cover"
          style={{ objectPosition: `${data.image2XPosition}% ${data.image2Position}%` }}
        />
        {/* Radial Gradient Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_20%,black_100%)] opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>
    )}
    
    {/* Floating Info Card */}
    <div className="absolute bottom-10 left-6 right-6">
      <div className="backdrop-blur-xl bg-black/60 border border-white/10 rounded-3xl p-6 shadow-2xl">
        <div className="flex justify-between items-start mb-4">
          <div>
            {data.showBrand && (
              <h2 
                className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-60 mb-1 outline-none focus:ring-1 focus:ring-white/20 rounded"
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => onUpdate('brand', e.currentTarget.textContent || '')}
              >
                {data.brand}
              </h2>
            )}
            {data.showModel && (
              <h1 
                className="text-3xl font-bold tracking-tight outline-none focus:ring-1 focus:ring-white/20 rounded"
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => onUpdate('model', e.currentTarget.textContent || '')}
              >
                {data.model}
              </h1>
            )}
          </div>
          <div className="text-right flex flex-col items-end">
            {(data.showYear || data.showKilometers) && (
              <>
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 mb-1">
                  {data.showYear && "Año"} {data.showYear && data.showKilometers && "/"} {data.showKilometers && "KM"}
                </p>
                <p 
                  className="text-xl font-light outline-none focus:ring-1 focus:ring-white/20 rounded"
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => onUpdate('year', e.currentTarget.textContent || '')}
                >
                  {data.showYear && data.year}
                  {data.showYear && data.showKilometers && <span className="text-sm opacity-60 mx-1">/</span>}
                  {data.showKilometers && <span className="text-sm opacity-60">{data.kilometers}</span>}
                </p>
              </>
            )}
          </div>
        </div>
        
        {data.showFeatures && (
          <p 
            className="text-[9px] uppercase tracking-widest opacity-50 mb-4 outline-none focus:ring-1 focus:ring-white/20 rounded"
            contentEditable
            suppressContentEditableWarning
            onBlur={(e) => onUpdate('features', e.currentTarget.textContent || '')}
          >
            {data.features}
          </p>
        )}

        <div className="flex items-center justify-center pt-4 border-t border-white/10">
          <button 
            className="px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all hover:scale-105 active:scale-95"
            style={{ backgroundColor: data.accentColor, color: '#000' }}
          >
            &nbsp;
          </button>
        </div>
      </div>
    </div>
  </div>
);

export default function App() {
  const [vehicle, setVehicle] = useState<VehicleData>(DEFAULT_VEHICLE);
  const [activeTemplate, setActiveTemplate] = useState<'A' | 'B' | 'C'>('A');
  const [isEditing, setIsEditing] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const templateRef = useRef<HTMLDivElement>(null);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const savedVehicle = localStorage.getItem('autostory_vehicle');
      const savedTemplate = localStorage.getItem('autostory_template');
      if (savedVehicle) {
        setVehicle(JSON.parse(savedVehicle));
      }
      if (savedTemplate) {
        setActiveTemplate(savedTemplate as 'A' | 'B' | 'C');
      }
    } catch (e) {
      console.warn("LocalStorage access failed during load:", e);
    }
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem('autostory_vehicle', JSON.stringify(vehicle));
      localStorage.setItem('autostory_template', activeTemplate);
    } catch (e) {
      console.warn("LocalStorage access failed during save:", e);
    }
  }, [vehicle, activeTemplate]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setVehicle(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setVehicle(prev => ({ ...prev, [name]: checked }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, imageKey: 'image' | 'image2' = 'image') => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      const reader = new FileReader();
      reader.onloadend = () => {
        setVehicle(prev => ({ ...prev, [imageKey]: reader.result as string }));
        // Artificial delay for a smoother loading experience
        setTimeout(() => setIsUploading(false), 800);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDownload = useCallback(() => {
    if (templateRef.current === null) {
      return;
    }

    // We need to ensure the template is rendered at the correct size for export
    // Target resolution: Custom (Standard 4K Story: 2160x3840)
    // pixelRatio: 5 provides 500% quality for ultra-sharp results
    toPng(templateRef.current, { 
      cacheBust: true,
      width: vehicle.exportWidth,
      height: vehicle.exportHeight,
      pixelRatio: 5,
      backgroundColor: null, // Ensure transparency
      style: {
        transform: 'scale(1)',
        width: `${vehicle.exportWidth}px`,
        height: `${vehicle.exportHeight}px`,
      }
    })
      .then((dataUrl) => {
        const link = document.createElement('a');
        link.download = `autostory-${vehicle.brand}-${vehicle.model}.png`;
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        console.error('oops, something went wrong!', err);
      });
  }, [vehicle]);

  const handleUpdateField = (field: keyof VehicleData, value: string) => {
    setVehicle(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-slate-900 font-sans selection:bg-emerald-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-black text-white p-2 rounded-lg">
              <Car size={24} />
            </div>
            <div>
              <h1 className="font-bold text-xl tracking-tight">AutoStory</h1>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Templates Editor</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsEditing(!isEditing)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all",
                isEditing ? "bg-black text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              )}
            >
              <Settings2 size={18} />
              {isEditing ? "Cerrar Editor" : "Editar Datos"}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 md:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Editor Controls */}
          <div className={cn(
            "lg:col-span-4 space-y-8 transition-all duration-500 order-2 lg:order-1",
            !isEditing && "opacity-50 lg:pointer-events-none lg:grayscale"
          )}>
            <section className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <Type size={20} className="text-emerald-500" />
                Información del Vehículo
              </h3>
              
              <div className="space-y-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Marca</label>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      name="brand"
                      value={vehicle.brand}
                      onChange={handleInputChange}
                      disabled={!vehicle.showBrand}
                      className={cn(
                        "flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all",
                        !vehicle.showBrand && "opacity-50 grayscale"
                      )}
                    />
                    <label className="flex items-center gap-2 cursor-pointer bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
                      <input 
                        type="checkbox"
                        name="showBrand"
                        checked={vehicle.showBrand}
                        onChange={handleCheckboxChange}
                        className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                      />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Ver</span>
                    </label>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Modelo</label>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      name="model"
                      value={vehicle.model}
                      onChange={handleInputChange}
                      disabled={!vehicle.showModel}
                      className={cn(
                        "flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all",
                        !vehicle.showModel && "opacity-50 grayscale"
                      )}
                    />
                    <label className="flex items-center gap-2 cursor-pointer bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
                      <input 
                        type="checkbox"
                        name="showModel"
                        checked={vehicle.showModel}
                        onChange={handleCheckboxChange}
                        className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                      />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Ver</span>
                    </label>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Año</label>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        name="year"
                        value={vehicle.year}
                        onChange={handleInputChange}
                        disabled={!vehicle.showYear}
                        className={cn(
                          "flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all",
                          !vehicle.showYear && "opacity-50 grayscale"
                        )}
                      />
                      <label className="flex items-center gap-2 cursor-pointer bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
                        <input 
                          type="checkbox"
                          name="showYear"
                          checked={vehicle.showYear}
                          onChange={handleCheckboxChange}
                          className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                        />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Ver</span>
                      </label>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Kilómetros</label>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        name="kilometers"
                        value={vehicle.kilometers}
                        onChange={handleInputChange}
                        disabled={!vehicle.showKilometers}
                        className={cn(
                          "flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all",
                          !vehicle.showKilometers && "opacity-50 grayscale"
                        )}
                      />
                      <label className="flex items-center gap-2 cursor-pointer bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
                        <input 
                          type="checkbox"
                          name="showKilometers"
                          checked={vehicle.showKilometers}
                          onChange={handleCheckboxChange}
                          className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                        />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Ver</span>
                      </label>
                    </div>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Ubicación (Fija)</label>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      name="location"
                      value="IDEAS SUR AUTOMOTORES"
                      readOnly
                      className="flex-1 bg-slate-100 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-400 outline-none cursor-not-allowed"
                    />
                    <label className="flex items-center gap-2 cursor-pointer bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
                      <input 
                        type="checkbox"
                        name="showLocation"
                        checked={vehicle.showLocation}
                        onChange={handleCheckboxChange}
                        className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                      />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Ver</span>
                    </label>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Detalles / Equipamiento</label>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      name="features"
                      value={vehicle.features}
                      onChange={handleInputChange}
                      disabled={!vehicle.showFeatures}
                      placeholder="Ej: Techo solar, Cuero, etc."
                      className={cn(
                        "flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all",
                        !vehicle.showFeatures && "opacity-50 grayscale"
                      )}
                    />
                    <label className="flex items-center gap-2 cursor-pointer bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
                      <input 
                        type="checkbox"
                        name="showFeatures"
                        checked={vehicle.showFeatures}
                        onChange={handleCheckboxChange}
                        className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                      />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Ver</span>
                    </label>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Color de Acento</label>
                  <div className="flex gap-3">
                    {['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'].map(color => (
                      <button
                        key={color}
                        onClick={() => setVehicle(prev => ({ ...prev, accentColor: color }))}
                        className={cn(
                          "w-8 h-8 rounded-full border-2 transition-all",
                          vehicle.accentColor === color ? "border-black scale-110" : "border-transparent"
                        )}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Imagen Principal</label>
                    <div className="flex gap-2">
                      <div className="flex-1 relative">
                        <input 
                          type="file" 
                          id="file-upload-1"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e, 'image')}
                          className="hidden"
                        />
                        <label 
                          htmlFor="file-upload-1"
                          className={cn(
                            "flex items-center justify-center gap-2 w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 px-4 rounded-xl cursor-pointer transition-all text-[10px] uppercase tracking-widest border-2 border-dashed border-slate-300",
                            !vehicle.showImage && "opacity-50 grayscale"
                          )}
                        >
                          <ImageIcon size={16} />
                          Foto 1
                        </label>
                      </div>
                      <label className="flex items-center gap-2 cursor-pointer bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
                        <input 
                          type="checkbox"
                          name="showImage"
                          checked={vehicle.showImage}
                          onChange={handleCheckboxChange}
                          className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                        />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Ver</span>
                      </label>
                    </div>
                    {vehicle.showImage && (
                      <div className="space-y-3 mt-2 px-1">
                        <div className="space-y-1.5">
                          <div className="flex justify-between items-center">
                            <label className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Encuadre Vertical</label>
                            <span className="text-[9px] font-mono text-slate-400">{vehicle.imagePosition}%</span>
                          </div>
                          <input 
                            type="range" 
                            min="0"
                            max="100"
                            value={vehicle.imagePosition}
                            onChange={(e) => setVehicle(prev => ({ ...prev, imagePosition: parseInt(e.target.value) }))}
                            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <div className="flex justify-between items-center">
                            <label className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Encuadre Horizontal</label>
                            <span className="text-[9px] font-mono text-slate-400">{vehicle.imageXPosition}%</span>
                          </div>
                          <input 
                            type="range" 
                            min="0"
                            max="100"
                            value={vehicle.imageXPosition}
                            onChange={(e) => setVehicle(prev => ({ ...prev, imageXPosition: parseInt(e.target.value) }))}
                            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <div className="flex justify-between items-center">
                            <label className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Zoom (Escala)</label>
                            <span className="text-[9px] font-mono text-slate-400">{vehicle.imageScale.toFixed(1)}x</span>
                          </div>
                          <input 
                            type="range" 
                            min="1"
                            max="3"
                            step="0.1"
                            value={vehicle.imageScale}
                            onChange={(e) => setVehicle(prev => ({ ...prev, imageScale: parseFloat(e.target.value) }))}
                            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Imagen Secundaria (Template C)</label>
                    <div className="flex gap-2">
                      <div className="flex-1 relative">
                        <input 
                          type="file" 
                          id="file-upload-2"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e, 'image2')}
                          className="hidden"
                        />
                        <label 
                          htmlFor="file-upload-2"
                          className={cn(
                            "flex items-center justify-center gap-2 w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 px-4 rounded-xl cursor-pointer transition-all text-[10px] uppercase tracking-widest border-2 border-dashed border-slate-300",
                            !vehicle.showImage2 && "opacity-50 grayscale"
                          )}
                        >
                          <ImageIcon size={16} />
                          Foto 2
                        </label>
                      </div>
                      <label className="flex items-center gap-2 cursor-pointer bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
                        <input 
                          type="checkbox"
                          name="showImage2"
                          checked={vehicle.showImage2}
                          onChange={handleCheckboxChange}
                          className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                        />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Ver</span>
                      </label>
                    </div>
                    {vehicle.showImage2 && (
                      <div className="space-y-3 mt-2 px-1">
                        <div className="space-y-1.5">
                          <div className="flex justify-between items-center">
                            <label className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Encuadre Vertical</label>
                            <span className="text-[9px] font-mono text-slate-400">{vehicle.image2Position}%</span>
                          </div>
                          <input 
                            type="range" 
                            min="0"
                            max="100"
                            value={vehicle.image2Position}
                            onChange={(e) => setVehicle(prev => ({ ...prev, image2Position: parseInt(e.target.value) }))}
                            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <div className="flex justify-between items-center">
                            <label className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Encuadre Horizontal</label>
                            <span className="text-[9px] font-mono text-slate-400">{vehicle.image2XPosition}%</span>
                          </div>
                          <input 
                            type="range" 
                            min="0"
                            max="100"
                            value={vehicle.image2XPosition}
                            onChange={(e) => setVehicle(prev => ({ ...prev, image2XPosition: parseInt(e.target.value) }))}
                            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <div className="flex justify-between items-center">
                            <label className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Zoom (Escala)</label>
                            <span className="text-[9px] font-mono text-slate-400">{vehicle.image2Scale.toFixed(1)}x</span>
                          </div>
                          <input 
                            type="range" 
                            min="1"
                            max="3"
                            step="0.1"
                            value={vehicle.image2Scale}
                            onChange={(e) => setVehicle(prev => ({ ...prev, image2Scale: parseFloat(e.target.value) }))}
                            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <Maximize size={20} className="text-emerald-500" />
                Tamaño de Exportación
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Ancho (px)</label>
                  <input 
                    type="number" 
                    value={vehicle.exportWidth}
                    onChange={(e) => setVehicle(prev => ({ ...prev, exportWidth: parseInt(e.target.value) || 0 }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Alto (px)</label>
                  <input 
                    type="number" 
                    value={vehicle.exportHeight}
                    onChange={(e) => setVehicle(prev => ({ ...prev, exportHeight: parseInt(e.target.value) || 0 }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                  />
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <p className="text-[10px] text-slate-400 italic">
                  * La calidad final será 500% de estos valores (Ultra HD+).
                </p>
                <div className="bg-emerald-50 text-emerald-600 text-[9px] font-bold px-2 py-1 rounded uppercase tracking-tighter">
                  Calidad 5K+
                </div>
              </div>
            </section>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
              <p className="text-sm text-slate-600 leading-relaxed">
                <strong>Personalización:</strong> El color de acento se aplica a los botones y detalles visuales clave en ambas plantillas.
              </p>
            </div>
          </div>

          {/* Center Column: Preview */}
          <div className="lg:col-span-5 flex flex-col items-center order-1 lg:order-2">
            <div className="relative group scale-[0.85] sm:scale-90 md:scale-100 transition-transform">
              {/* Phone Frame */}
              <div className="w-[300px] h-[533px] sm:w-[320px] sm:h-[568.8px] md:w-[380px] md:h-[675.5px] bg-black rounded-[3rem] p-3 shadow-2xl border-[8px] border-slate-800 relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl z-50" />
                
                <div className="w-full h-full rounded-[2rem] overflow-hidden bg-slate-900 relative">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTemplate}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.05 }}
                      transition={{ duration: 0.4, ease: "circOut" }}
                      className="w-full h-full origin-top"
                    >
                      <div ref={templateRef} className="w-full h-full">
                        {activeTemplate === 'A' ? (
                          <TemplateA data={vehicle} onUpdate={handleUpdateField} />
                        ) : activeTemplate === 'B' ? (
                          <TemplateB data={vehicle} onUpdate={handleUpdateField} />
                        ) : (
                          <TemplateC data={vehicle} onUpdate={handleUpdateField} />
                        )}
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Loading Overlay */}
                  <AnimatePresence>
                    {isUploading && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-[60] flex items-center justify-center backdrop-blur-sm bg-black/40"
                      >
                        <div className="flex flex-col items-center gap-3">
                          <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin" />
                          <p className="text-white text-[10px] font-bold uppercase tracking-[0.2em]">Procesando...</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Floating Action Buttons */}
              <div className="absolute -right-16 top-1/2 -translate-y-1/2 flex flex-col gap-4">
                <button 
                  onClick={handleDownload}
                  className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-600 hover:text-emerald-500 hover:scale-110 transition-all"
                  title="Descargar JPG"
                >
                  <Download size={20} />
                </button>
                <button className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-600 hover:text-emerald-500 hover:scale-110 transition-all">
                  <Share2 size={20} />
                </button>
              </div>
            </div>

            <div className="mt-12 flex items-center gap-2 bg-white p-2 rounded-full shadow-sm border border-slate-200 overflow-x-auto max-w-full no-scrollbar">
              <button 
                onClick={() => setActiveTemplate('A')}
                className={cn(
                  "px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all whitespace-nowrap",
                  activeTemplate === 'A' ? "bg-black text-white shadow-md" : "text-slate-400 hover:text-slate-600"
                )}
              >
                Template A
              </button>
              <button 
                onClick={() => setActiveTemplate('B')}
                className={cn(
                  "px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all whitespace-nowrap",
                  activeTemplate === 'B' ? "bg-black text-white shadow-md" : "text-slate-400 hover:text-slate-600"
                )}
              >
                Template B
              </button>
              <button 
                onClick={() => setActiveTemplate('C')}
                className={cn(
                  "px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all whitespace-nowrap",
                  activeTemplate === 'C' ? "bg-black text-white shadow-md" : "text-slate-400 hover:text-slate-600"
                )}
              >
                Template C (Doble)
              </button>
            </div>
          </div>

          {/* Right Column: Style Guide / Info */}
          <div className="lg:col-span-3 space-y-8 order-3">
            <section className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6">Guía de Estilo</h3>
              
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-bold mb-3">Template A: Editorial</p>
                  <div className="flex gap-2">
                    <div className="w-6 h-6 rounded-full bg-black border border-slate-200" />
                    <div className="w-6 h-6 rounded-full bg-white border border-slate-200" />
                    <div className="w-6 h-6 rounded-full bg-emerald-400" />
                  </div>
                  <p className="text-[10px] text-slate-500 mt-2 leading-relaxed">
                    Tipografía bold, superposición de texto y estética de revista de lujo. Ideal para deportivos.
                  </p>
                </div>
                
                <div className="h-[1px] bg-slate-100" />

                <div>
                  <p className="text-xs font-bold mb-3">Template C: Split View</p>
                  <div className="flex gap-2">
                    <div className="w-6 h-6 rounded-full bg-black" />
                    <div className="w-6 h-6 rounded-full bg-slate-800" />
                    <div className="w-6 h-6 rounded-full bg-white border border-slate-200" />
                  </div>
                  <p className="text-[10px] text-slate-500 mt-2 leading-relaxed">
                    Vista dividida para mostrar exterior e interior (o detalles). Diseño moderno con tarjeta flotante.
                  </p>
                </div>
              </div>
            </section>

            <div className="p-6 border-2 border-dashed border-slate-200 rounded-3xl text-center">
              <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Camera size={20} className="text-slate-400" />
              </div>
              <p className="text-xs font-medium text-slate-500">
                Exportación 300% calidad (4K+) activada. Resolución: 1127x2008 px.
              </p>
            </div>
          </div>

        </div>
      </main>

      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-slate-200 mt-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-slate-400 font-medium">
            © 2026 AutoStory. Diseñado para vendedores de alto impacto.
          </p>
          <div className="flex items-center gap-8">
            <a href="#" className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-black transition-colors">Soporte</a>
            <a href="#" className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-black transition-colors">Privacidad</a>
            <a href="#" className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-black transition-colors">Instagram</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
