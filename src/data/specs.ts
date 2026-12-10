export interface PerformanceMetric {
  id: string
  value: number
  decimals: number
  unit: string
  label: string
  sublabel: string
}

export const PERFORMANCE_METRICS: PerformanceMetric[] = [
  {
    id: 'power',
    value: 450,
    decimals: 0,
    unit: 'PS',
    label: 'Peak Output',
    sublabel: '331 kW between 5,700 and 6,700 rpm',
  },
  {
    id: 'torque',
    value: 600,
    decimals: 0,
    unit: 'Nm',
    label: 'Maximum Torque',
    sublabel: 'Sustained plateau from 1,900 to 5,000 rpm',
  },
  {
    id: 'acceleration',
    value: 3.9,
    decimals: 1,
    unit: 's',
    label: '0–100 km/h',
    sublabel: 'Launch-calibrated 8-speed Tiptronic',
  },
]

export const POWERTRAIN_SPECS = [
  {
    key: 'Engine',
    value: '2.9-litre V6 Twin-Turbo TFSI',
    detail: '2,894 cc · 90° V6 with twin turbochargers inside the hot-V',
  },
  {
    key: 'Drivetrain',
    value: 'quattro Permanent All-Wheel Drive',
    detail: 'Self-locking center differential · 40:60 rear-biased torque split',
  },
  {
    key: 'Transmission',
    value: '8-Speed Tiptronic',
    detail: 'RS-specific shift calibration with aluminum steering-wheel paddles',
  },
  {
    key: 'Top Speed',
    value: '250 km/h (280 km/h optional)',
    detail: 'Electronically governed; extended via Audi Sport GmbH dynamic package',
  },
] as const

export const CHAPTERS = [
  { id: 'hero', label: 'Reveal', number: '01' },
  { id: 'exterior', label: 'Exterior', number: '02' },
  { id: 'performance', label: 'Performance', number: '03' },
  { id: 'interior', label: 'Interior', number: '04' },
  { id: 'rear', label: 'Rear', number: '05' },
  { id: 'gallery', label: 'Gallery', number: '06' },
] as const
