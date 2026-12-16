import React, { useState } from 'react';
import { Activity, HeartPulse, Moon, Stethoscope, Gauge } from 'lucide-react';

export const EQUIPMENT_IMAGES = {
  ecgHolter: '/assets/images/ecg_holter_device_1794470525624.jpg',
  holterWearable: '/assets/images/holter_ecg_cabinet_reel.jpg',
  echoDoppler: '/assets/images/echo_doppler_scanner_1794470527211.jpg',
  vascularDoppler: '/assets/images/vascular_doppler_carotid_1794561608731.jpg',
  mapa: '/assets/images/mapa_holter_tensionnel_cabinet.jpg',
  mapaMonitor: '/assets/images/mapa_blood_pressure_1794470528253.jpg',
  stressTest: '/assets/images/plateau_technique_epreuve_effort_ecg.jpg',
  stressBike: '/assets/images/velo_ergometrique_epreuve_effort.jpg',
  stressErgometer: '/assets/images/stress_test_ergometer_1794470530593.jpg',
  polygraphy: '/assets/images/polygraphie_sleep_fairy_cabinet.jpg',
  sleepEditorial: '/assets/images/sleep_apnea_editorial_screening.jpg',
  hypertensionConsult: '/assets/images/hypertension_heart_consultation_1794561611506.jpg',
  clinicInterior: '/assets/images/salle_attente_accueil_paris16.jpg',
  diagnosticWing: '/assets/images/consultation_cardiologie_cabinet_reel.jpg',
  clinicSign: '/assets/images/cabinet_cardiologie_paris16_enseigne_exterieure.jpg',
};

interface IllustrationProps {
  type: string;
  className?: string;
}

export const ExplorationIllustration: React.FC<IllustrationProps> = ({
  type,
  className = 'w-full h-48',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const getEquipmentConfig = () => {
    switch (type) {
      case 'ecg':
        return {
          src: EQUIPMENT_IMAGES.ecgHolter,
          alt: 'Appareil ECG 12 dérivations — Cabinet Médical de Cardiologie Paris 16',
          badge: 'ECG 12 Dérivations',
          sub: 'Tracé immédiat au repos',
          objectPos: 'object-center',
          icon: Activity,
        };
      case 'holter-ecg':
      case 'rhythm':
        return {
          src: EQUIPMENT_IMAGES.holterWearable,
          alt: 'Boîtier Holter ECG portable réel du Cabinet Médical de Cardiologie Paris 16 (24h–72h)',
          badge: 'Holter ECG 24h–72h',
          sub: 'Enregistreur continu portable',
          objectPos: 'object-[center_54%]',
          icon: HeartPulse,
        };
      case 'mapa':
        return {
          src: EQUIPMENT_IMAGES.mapa,
          alt: 'Holter tensionnel MAPA 24 heures et brassard médical',
          badge: 'MAPA 24 Heures',
          sub: 'Mesure tensionnelle jour & nuit',
          objectPos: 'object-center',
          icon: Gauge,
        };
      case 'hypertension':
        return {
          src: EQUIPMENT_IMAGES.hypertensionConsult,
          alt: 'Consultation spécialisée Hypertension Artérielle (HTA) et prévention cardiaque',
          badge: 'Suivi Hypertension (HTA)',
          sub: 'Contrôle tensionnel & prévention',
          objectPos: 'object-center',
          icon: Gauge,
        };
      case 'echo-doppler':
      case 'checkup':
        return {
          src: EQUIPMENT_IMAGES.echoDoppler,
          alt: 'Échographe Doppler couleur cardiaque haute définition',
          badge: 'Écho-Doppler Couleur',
          sub: 'Imagerie myocardique & valvulaire',
          objectPos: 'object-center',
          icon: Stethoscope,
        };
      case 'vascular':
        return {
          src: EQUIPMENT_IMAGES.vascularDoppler,
          alt: 'Écho-Doppler vasculaire artériel et veineux des carotides et membres',
          badge: 'Doppler Vasculaire',
          sub: 'Artères carotides, aorte & membres',
          objectPos: 'object-center',
          icon: Activity,
        };
      case 'stress-test':
        return {
          src: EQUIPMENT_IMAGES.stressTest,
          alt: 'Plateau d’épreuve d’effort et ergomètre médical — Cabinet Médical de Cardiologie Paris 16',
          badge: 'Épreuve d’Effort Réelle',
          sub: 'Cyclo-ergomètre & monitoring ECG',
          objectPos: 'object-center',
          icon: HeartPulse,
        };
      case 'stress-ergometer':
        return {
          src: EQUIPMENT_IMAGES.stressErgometer,
          alt: 'Surveillance télémétrique ECG à l’effort sur cyclo-ergomètre',
          badge: 'Cardiologie d’Effort',
          sub: 'Monitorage ECG continu à l’effort',
          objectPos: 'object-center',
          icon: HeartPulse,
        };
      case 'sleep-apnea-editorial':
        return {
          src: EQUIPMENT_IMAGES.sleepEditorial,
          alt: 'Dépistage nocturne de l’apnée du sommeil par oxymétrie et polygraphie ventilatoire',
          badge: 'Dépistage Nocturne SAOS',
          sub: 'Sommeil & Prévention Cardiovasculaire',
          objectPos: 'object-center',
          icon: Moon,
        };
      case 'diagnostic-wing':
        return {
          src: EQUIPMENT_IMAGES.diagnosticWing,
          alt: 'Consultation cardiologique et bilan complet au Cabinet Médical de Cardiologie Paris 16 à Bonapriso',
          badge: 'Plateau Technique Unifié',
          sub: 'Bilan complet le même jour',
          objectPos: 'object-[center_35%]',
          icon: Stethoscope,
        };
      case 'clinic-interior':
      case 'waiting-room':
        return {
          src: EQUIPMENT_IMAGES.clinicInterior,
          alt: 'Salle d’attente moderne et espace accueil du Cabinet Médical de Cardiologie Paris 16 à Bonapriso',
          badge: 'Salle d’Attente & Accueil',
          sub: 'Cabinet Paris 16 · Bonapriso Douala',
          objectPos: 'object-center',
          icon: Stethoscope,
        };
      default:
        return {
          src: EQUIPMENT_IMAGES.polygraphy,
          alt: 'Polygraphe ventilatoire nocturne pour dépistage de l’apnée du sommeil',
          badge: 'Polygraphie Nocturne',
          sub: 'Dépistage Apnée du Sommeil · SpO2',
          objectPos: 'object-center',
          icon: Moon,
        };
    }
  };

  const config = getEquipmentConfig();
  const Icon = config.icon;

  return (
    <div
      className={`relative overflow-hidden bg-slate-100 flex items-center justify-center group ${className}`}
    >
      {!imgFailed ? (
        <img
          src={config.src}
          alt={config.alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`w-full h-full object-cover ${config.objectPos} transition-transform duration-700 ease-out group-hover:scale-105`}
        />
      ) : (
        <div className="flex flex-col items-center justify-center text-slate-700 p-4 text-center">
          <Icon className="w-9 h-9 text-[#0052CC] mb-2" />
          <span className="text-xs font-semibold">{config.badge}</span>
        </div>
      )}

      {/* Measured Dark Neutral Scrim for Legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent pointer-events-none" />

      {/* Bottom Equipment Caption — Clean White & Blue Icon (No Loud Red Box) */}
      <div className="absolute bottom-2.5 left-3 right-12 flex items-start gap-2.5 pointer-events-none">
        <div className="w-7 h-7 rounded-lg bg-white/95 text-[#0052CC] flex items-center justify-center shrink-0 shadow-xs mt-0.5">
          <Icon className="w-3.5 h-3.5" />
        </div>
        <div className="min-w-0 leading-tight">
          <div className="text-[11px] font-bold text-white break-words">
            {config.badge}
          </div>
          <div className="text-[10.5px] font-medium text-slate-200 break-words mt-0.5">
            {config.sub}
          </div>
        </div>
      </div>
    </div>
  );
};
