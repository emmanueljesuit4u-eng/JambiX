/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Exact topic-to-page reference mapper for:
 * "NEW SCHOOL PHYSICS" by M.W. Anyakoha
 *
 * Strictly scoped to JAMB CBT Physics and UNIPORT Basic Physics review screens.
 * Page numbers match the official Book 1, Book 2, and Book 3 Table of Contents.
 */

export interface NewSchoolPhysicsRef {
  book: 'Book 1' | 'Book 2' | 'Book 3';
  chapter: string;
  section: string;
  page: string;
  formatted: string;
}

export interface PhysicsRefQuery {
  subject?: string;
  topic?: string;
  text?: string;
  explanation?: string;
  textbookRef?: string;
}

function makeRef(
  book: 'Book 1' | 'Book 2' | 'Book 3',
  chapter: string,
  section: string,
  page: string
): NewSchoolPhysicsRef {
  return {
    book,
    chapter,
    section,
    page,
    formatted: `NEW SCHOOL PHYSICS (M.W. Anyakoha) — ${book}, ${chapter} · ${section} (${page})`,
  };
}

/**
 * Returns true ONLY for Physics questions (JAMB CBT Physics and UNIPORT Basic Physics).
 * Explicitly ignores all other subjects.
 */
export function isPhysicsSubject(subject?: string): boolean {
  if (!subject) return false;
  return /\bphysics\b/i.test(subject.trim());
}

/**
 * Resolves any JAMB CBT Physics or UNIPORT Basic Physics question (diagram or text)
 * to its exact Book, Chapter, Section, and Page number in "NEW SCHOOL PHYSICS" by M.W. Anyakoha.
 *
 * Returns null for all non-Physics subjects.
 */
export function getNewSchoolPhysicsRef(q: PhysicsRefQuery): NewSchoolPhysicsRef | null {
  if (!isPhysicsSubject(q.subject)) {
    return null;
  }

  const topic = (q.topic || '').trim();
  const text = (q.text || '').trim();
  const tLower = topic.toLowerCase();
  const qLower = text.toLowerCase();
  const combined = `${tLower} ${qLower}`;

  // =========================================================================
  // 1. EXACT DIAGRAM-BASED & SPECIFIC SUB-TOPIC MATCHES (HIGHEST PRIORITY)
  // =========================================================================

  // --- Electromagnetism & Transformers (Book 3, Ch. 7) ---
  if (tLower.includes('transformer') || qLower.includes('transformer') || tLower.includes('turn ratio')) {
    return makeRef('Book 3', 'Ch. 7: Electromagnetic Field', '7.11 Transformer', 'p. 449');
  }
  if (combined.includes('induction coil')) {
    return makeRef('Book 3', 'Ch. 7: Electromagnetic Field', '7.13 Induction coil', 'p. 453');
  }
  if (combined.includes('power transmission')) {
    return makeRef('Book 3', 'Ch. 7: Electromagnetic Field', '7.12 Power transmission', 'p. 453');
  }
  if (combined.includes('eddy current')) {
    return makeRef('Book 3', 'Ch. 7: Electromagnetic Field', '7.9 Eddy currents', 'p. 444');
  }
  if (
    combined.includes('electromagnetic induction') ||
    combined.includes('faraday\'s law of electromagnetic') ||
    combined.includes('lenz\'s law') ||
    combined.includes('induced e.m.f')
  ) {
    return makeRef('Book 3', 'Ch. 7: Electromagnetic Field', '7.6–7.8 Electromagnetic induction', 'pp. 441–443');
  }
  if (tLower.includes('electromagnetism') || tLower.includes('electromagnetic field')) {
    return makeRef('Book 3', 'Ch. 7: Electromagnetic Field', '7.1–7.5 Electromagnetic field', 'pp. 436–439');
  }

  // --- Simple A.C. Circuits (Book 3, Ch. 8: pp. 458–466) ---
  if (
    tLower.includes('alternating current') ||
    tLower.includes('a.c. circuit') ||
    tLower.includes('ac circuit')
  ) {
    if (qLower.includes('resonance') || qLower.includes('resonant')) {
      return makeRef('Book 3', 'Ch. 8: Simple A.C. Circuits', '8.7 Resonance in RLC Series circuit', 'p. 465');
    }
    if (qLower.includes('power factor') || qLower.includes('average power') || qLower.includes('true power') || qLower.includes('wattless') || /\bpower\b/.test(qLower)) {
      return makeRef('Book 3', 'Ch. 8: Simple A.C. Circuits', '8.6 Power in an A.C. circuit', 'p. 464');
    }
    if (qLower.includes('phase') || qLower.includes('leads') || qLower.includes('lags')) {
      return makeRef('Book 3', 'Ch. 8: Simple A.C. Circuits', '8.5 Phase relation between I and V in an A.C. circuit', 'p. 462');
    }
    if (qLower.includes('impedance') || qLower.includes('rlc') || (qLower.includes('resistor') && (qLower.includes('inductor') || qLower.includes('capacitor')))) {
      return makeRef('Book 3', 'Ch. 8: Simple A.C. Circuits', '8.4 Series circuit containing R, L and C', 'p. 461');
    }
    if (qLower.includes('inductor') || qLower.includes('inductive reactance') || qLower.includes('inductance')) {
      return makeRef('Book 3', 'Ch. 8: Simple A.C. Circuits', '8.3c Induction in A.C. circuit', 'p. 460');
    }
    if (qLower.includes('capacitor') || qLower.includes('capacitive reactance') || qLower.includes('capacitance')) {
      return makeRef('Book 3', 'Ch. 8: Simple A.C. Circuits', '8.3b Capacitance in A.C. circuit', 'p. 459');
    }
    if (qLower.includes('purely resistive') || qLower.includes('resistor in an a.c')) {
      return makeRef('Book 3', 'Ch. 8: Simple A.C. Circuits', '8.3a Resistance in A.C. circuit', 'p. 459');
    }
    if (qLower.includes('r.m.s') || qLower.includes('rms') || qLower.includes('root-mean-square') || qLower.includes('root mean square') || qLower.includes('peak')) {
      return makeRef('Book 3', 'Ch. 8: Simple A.C. Circuits', '8.2 Peak, and r.m.s. value of A.C.', 'p. 458');
    }
    return makeRef('Book 3', 'Ch. 8: Simple A.C. Circuits', '8.1 Nomenclature in A.C. circuits', 'p. 458');
  }

  // --- Modern Physics: Nuclear, Photoelectric, Quantization, Electronics, Solar ---
  if (
    tLower.includes('radioactiv') ||
    tLower.includes('half-life') ||
    tLower.includes('nuclear') ||
    qLower.includes('half-life') ||
    qLower.includes('radioactive')
  ) {
    if (combined.includes('fission') || combined.includes('fusion') || combined.includes('nuclear reaction') || combined.includes('nuclear energy') || combined.includes('binding energy')) {
      return makeRef('Book 3', 'Ch. 10: Nucleus, Radioactivity, Nuclear Reactions', '10.2 Nuclear energy, nuclear reactions', 'p. 480');
    }
    return makeRef('Book 3', 'Ch. 10: Nucleus, Radioactivity, Nuclear Reactions', '10.1 Radioactivity – natural and artificial', 'p. 476');
  }
  if (combined.includes('photovoltaic') || combined.includes('solar panel') || combined.includes('solar collector') || combined.includes('solar cell')) {
    return makeRef('Book 1', 'Ch. 12: Harvesting of Solar Energy - Solar Collector', '12.2 Solar Collectors or Solar Panels', 'p. 110');
  }
  if (combined.includes('photoelectric') || combined.includes('work function') || combined.includes('threshold frequency')) {
    return makeRef('Book 3', 'Ch. 11: Energy Quantization', '11.4 The photoelectric effect', 'p. 487');
  }
  if (combined.includes('x-ray') || combined.includes('x ray')) {
    return makeRef('Book 3', 'Ch. 11: Energy Quantization', '11.5 X-rays', 'p. 489');
  }
  if (combined.includes('energy level') || combined.includes('atomic spectra') || combined.includes('franck-hertz')) {
    return makeRef('Book 3', 'Ch. 11: Energy Quantization', '11.1–11.3 Atomic energy levels & spectra', 'pp. 484–486');
  }
  if (combined.includes('wave-particle') || combined.includes('de broglie') || combined.includes('uncertainty principle')) {
    return makeRef('Book 3', 'Ch. 12: Wave-particle Paradox', '12.1–12.4 Wave-particle duality', 'pp. 494–495');
  }
  if (combined.includes('p-n junction') || combined.includes('diode')) {
    return makeRef('Book 3', 'Ch. 13: Basic Electronics', '13.4 P-n junction diode', 'p. 499');
  }
  if (combined.includes('semiconductor') || combined.includes('p-type') || combined.includes('n-type') || combined.includes('doping')) {
    return makeRef('Book 3', 'Ch. 13: Basic Electronics', '13.1–13.3 Semiconductors', 'pp. 497–498');
  }
  if (combined.includes('bohr') || combined.includes('rutherford') || combined.includes('thomson') || combined.includes('model of the atom')) {
    return makeRef('Book 3', 'Ch. 9: Models of the Atom', '9.1 Various models of the atom', 'p. 470');
  }

  // --- Optics & Light Waves (Book 2, Ch. 12, 13, 14) ---
  if (tLower.includes('pinhole camera') || qLower.includes('pinhole camera')) {
    return makeRef('Book 2', 'Ch. 12: Reflection of Light Waves', '12.3 Rectilinear propagation of light', 'p. 275');
  }
  if (tLower.includes('plane mirror') || qLower.includes('plane mirror')) {
    return makeRef('Book 2', 'Ch. 12: Reflection of Light Waves', '12.4 Reflection of light at plane surfaces', 'p. 279');
  }
  if (
    tLower.includes('concave mirror') ||
    tLower.includes('convex mirror') ||
    tLower.includes('mirror formula') ||
    qLower.includes('concave mirror') ||
    qLower.includes('convex mirror') ||
    qLower.includes('spherical mirror')
  ) {
    return makeRef('Book 2', 'Ch. 12: Reflection of Light Waves', '12.5 Reflection of light by curved surfaces', 'p. 284');
  }
  if (tLower.includes('reflection of light')) {
    return makeRef('Book 2', 'Ch. 12: Reflection of Light Waves', '12.4 Reflection of light at plane surfaces', 'p. 279');
  }
  if (tLower.includes('critical angle') || tLower.includes('total internal reflection') || qLower.includes('critical angle') || qLower.includes('total internal reflection')) {
    return makeRef('Book 2', 'Ch. 13: Refraction of Light Waves', '13.3 Total internal reflection', 'p. 299');
  }
  if (tLower.includes('prism') || qLower.includes('prism')) {
    if (combined.includes('dispersion') || combined.includes('spectrum')) {
      return makeRef('Book 2', 'Ch. 13: Refraction of Light Waves', '13.5 Dispersion of white light', 'p. 305');
    }
    return makeRef('Book 2', 'Ch. 13: Refraction of Light Waves', '13.4 Refraction of light through triangular prism', 'p. 301');
  }
  if (
    tLower.includes('lens') ||
    tLower.includes('power of a lens') ||
    qLower.includes('converging lens') ||
    qLower.includes('diverging lens') ||
    qLower.includes('convex lens') ||
    qLower.includes('concave lens')
  ) {
    return makeRef('Book 2', 'Ch. 13: Refraction of Light Waves', '13.6 Refraction of light through lenses', 'p. 309');
  }
  if (tLower.includes('telescope') || tLower.includes('microscope') || qLower.includes('telescope') || qLower.includes('microscope')) {
    return makeRef('Book 2', 'Ch. 14: Application of Light Waves', '14.3 Microscopes and telescopes', 'p. 326');
  }
  if (combined.includes('human eye') || combined.includes('myopia') || combined.includes('hypermetropia') || combined.includes('short-sighted') || combined.includes('long-sighted')) {
    return makeRef('Book 2', 'Ch. 14: Application of Light Waves', '14.2 The human eye', 'p. 322');
  }
  if (combined.includes('camera') || combined.includes('projector')) {
    return makeRef('Book 2', 'Ch. 14: Application of Light Waves', '14.1 Simple lens camera and projector', 'p. 321');
  }
  if (tLower.includes('snell') || tLower.includes('refraction') || qLower.includes('refractive index')) {
    return makeRef('Book 2', 'Ch. 13: Refraction of Light Waves', '13.1 Introduction, definitions (Snell\'s law)', 'p. 294');
  }
  if (tLower.includes('magnification')) {
    return makeRef('Book 2', 'Ch. 13: Refraction of Light Waves', '13.6 Refraction of light through lenses', 'p. 309');
  }

  // --- Sound Waves & Waves (Book 2, Ch. 11 & Ch. 15) ---
  if (tLower.includes('vibrating string') || tLower.includes('resonance in air column') || combined.includes('organ pipe') || combined.includes('air column') || combined.includes('sonometer')) {
    return makeRef('Book 2', 'Ch. 15: Sound Waves', '15.4 Vibrations in strings and pipes', 'p. 340');
  }
  if (
    tLower.includes('beat frequency') ||
    tLower.includes('sound intensity') ||
    combined.includes('loudness') ||
    combined.includes('beats') ||
    ((/\bpitch\b/.test(combined)) && !combined.includes('screw') && !combined.includes('micrometer') && !combined.includes('jack'))
  ) {
    return makeRef('Book 2', 'Ch. 15: Sound Waves', '15.2 Characteristics of sound', 'p. 337');
  }
  if (tLower.includes('echo') || tLower.includes('sound propagation') || tLower.includes('doppler') || tLower.includes('sound wave')) {
    return makeRef('Book 2', 'Ch. 15: Sound Waves', '15.1 Production and transmission of sound', 'p. 332');
  }
  if (tLower.includes('resonance') && !tLower.includes('rlc')) {
    if (combined.includes('sound') || combined.includes('pipe') || combined.includes('tube') || combined.includes('tuning fork')) {
      return makeRef('Book 2', 'Ch. 15: Sound Waves', '15.3 Forced vibrations', 'p. 338');
    }
    return makeRef('Book 2', 'Ch. 5: Simple Harmonic Motion (SHM)', '5.5 Forced vibration and resonance', 'p. 176');
  }
  if (tLower.includes('transverse wave') || qLower.includes('transverse wave') || qLower.includes('longitudinal wave')) {
    return makeRef('Book 2', 'Ch. 11: Waves', '11.3 Transverse and longitudinal waves', 'p. 258');
  }
  if (tLower.includes('phase difference') || tLower.includes('wave equation') || tLower.includes('wavelength') || tLower === 'waves' || tLower.includes('waves:')) {
    if (combined.includes('diffraction') || combined.includes('interference') || combined.includes('polarization') || combined.includes('polarisation')) {
      return makeRef('Book 2', 'Ch. 11: Waves', '11.4 Properties of waves', 'p. 263');
    }
    return makeRef('Book 2', 'Ch. 11: Waves', '11.1 Wave motion', 'p. 254');
  }
  if (combined.includes('electromagnetic wave') || combined.includes('electromagnetic spectrum')) {
    return makeRef('Book 3', 'Ch. 1: Electromagnetic Waves', '1.1–1.3 Electromagnetic waves', 'pp. 371–372');
  }

  // --- Electric Field, Capacitors & Current Electricity (Book 1 Ch. 5, 7 & Book 3 Ch. 3, 4, 5) ---
  if (tLower.includes('energy stored in a capacitor') || (combined.includes('capacitor') && combined.includes('energy'))) {
    return makeRef('Book 3', 'Ch. 3: Electric Field I', '3.5 Energy stored in a capacitor', 'p. 390');
  }
  if (tLower.includes('capacitor') || qLower.includes('capacitor') || qLower.includes('capacitance')) {
    return makeRef('Book 3', 'Ch. 3: Electric Field I', '3.4 Capacitors and capacitances', 'p. 388');
  }
  if (tLower.includes('coulomb') || qLower.includes('coulomb\'s law') || qLower.includes('point charges')) {
    return makeRef('Book 3', 'Ch. 3: Electric Field I', '3.1 Electric force between point charges: Coulomb\'s law', 'p. 383');
  }
  if (tLower.includes('electric field force') || tLower.includes('electric field intensity') || qLower.includes('electric field intensity')) {
    return makeRef('Book 3', 'Ch. 3: Electric Field I', '3.2 Electric field intensity', 'p. 384');
  }
  if (tLower.includes('electric potential')) {
    return makeRef('Book 3', 'Ch. 3: Electric Field I', '3.3 Electric potential', 'p. 386');
  }
  if (tLower.includes('potential divider') || combined.includes('potentiometer')) {
    return makeRef('Book 3', 'Ch. 4: Electric Field II: Current Electricity', '4.5 Principle of a potentiometer', 'p. 402');
  }
  if (combined.includes('galvanometer') || combined.includes('shunt') || combined.includes('multiplier')) {
    return makeRef('Book 3', 'Ch. 4: Electric Field II: Current Electricity', '4.4 Galvanometer conversions', 'p. 401');
  }
  if (combined.includes('resistivity') || combined.includes('conductivity')) {
    return makeRef('Book 3', 'Ch. 4: Electric Field II: Current Electricity', '4.3 Resistivity and conductivity', 'p. 400');
  }
  if (
    tLower.includes('series resistor') ||
    tLower.includes('parallel resistor') ||
    tLower.includes('resistors in series') ||
    tLower.includes('emf and internal resistance') ||
    combined.includes('internal resistance') ||
    combined.includes('resistors in series') ||
    combined.includes('resistors in parallel')
  ) {
    return makeRef('Book 3', 'Ch. 4: Electric Field II: Current Electricity', '4.2 Arrangement of cells and resistors', 'p. 396');
  }
  if (tLower.includes('electrical energy') || tLower.includes('electrical power')) {
    return makeRef('Book 1', 'Ch. 7: Electric Field', '7.7 Electrical work done in a given circuit', 'p. 83');
  }
  if (tLower.includes('electrical heating')) {
    return makeRef('Book 2', 'Ch. 9: Measurement of Heat Energy', '9.1 Specific heat (with electrical heating)', 'p. 217');
  }
  if (tLower.includes('electric current') || tLower.includes('current electricity')) {
    if (qLower.includes('ohm')) {
      return makeRef('Book 1', 'Ch. 7: Electric Field', '7.6 Electric conduction through materials; Ohm\'s law', 'p. 81');
    }
    return makeRef('Book 1', 'Ch. 7: Electric Field', '7.2 Potential difference and electric current', 'p. 75');
  }
  if (combined.includes('electrolysis') || combined.includes('faraday\'s law of electrolysis')) {
    return makeRef('Book 3', 'Ch. 5: Electric Field III: Conduction through Liquids and Gases', '5.1–5.5 Electrolysis & Faraday\'s laws', 'pp. 410–413');
  }
  if (combined.includes('thermionic emission')) {
    return makeRef('Book 3', 'Ch. 5: Electric Field III: Conduction through Liquids and Gases', '5.7 Hot cathode: Thermionic emission', 'p. 417');
  }
  if (combined.includes('magnetic field') || combined.includes('magnetism')) {
    return makeRef('Book 3', 'Ch. 6: Magnetic Field', '6.1–6.6 Magnetic field', 'pp. 423–431');
  }

  // --- Gas Laws & Kinetic Theory of Gases (Book 2, Ch. 10: pp. 240–251) ---
  if (
    tLower.includes('boyle') ||
    tLower.includes('isothermal') ||
    tLower.includes('halving gas volume') ||
    tLower.includes('tripling gas volume') ||
    tLower.includes('decrease in volume') ||
    tLower.includes('required pressure for 40% reduction') ||
    tLower.includes('expansion followed by compression') ||
    tLower.includes('compression pressure') ||
    tLower.includes('compression in pascals') ||
    tLower.includes('volume compression') ||
    tLower.includes('volume calculation (mmhg') ||
    tLower.includes('percentage volume decrease') ||
    tLower.includes('percentage pressure increase')
  ) {
    return makeRef('Book 2', 'Ch. 10: The Gas Laws', '10.2 Boyle\'s law and its applications', 'p. 243');
  }
  if (
    tLower.includes('charles') ||
    tLower.includes('isobaric') ||
    tLower.includes('volume-temperature scaling') ||
    tLower.includes('heating a balloon') ||
    tLower.includes('heating from 0°c') ||
    tLower.includes('heating then cooling') ||
    tLower.includes('kelvin temperature') ||
    tLower.includes('multi-step kelvin scaling') ||
    tLower.includes('percentage increase in volume') ||
    tLower.includes('percentage volume increase') ||
    tLower.includes('sub-zero initial temperature') ||
    tLower.includes('symmetric celsius cooling')
  ) {
    return makeRef('Book 2', 'Ch. 10: The Gas Laws', '10.3 Charles\' law and its applications', 'p. 245');
  }
  if (
    tLower.includes('pressure law') ||
    tLower.includes('gay-lussac') ||
    tLower.includes('isochoric') ||
    tLower.includes('doubling gas pressure at constant volume') ||
    tLower.includes('pressure increase in mmhg')
  ) {
    return makeRef('Book 2', 'Ch. 10: The Gas Laws', '10.4 Pressure law', 'p. 248');
  }
  if (
    tLower.includes('diffusion') ||
    tLower.includes('effusion') ||
    tLower.includes('speed factor') ||
    tLower.includes('vapour density') ||
    tLower.includes('unknown gas molar mass')
  ) {
    return makeRef('Book 2', 'Ch. 10: The Gas Laws', '10.6 Kinetic molecular theory and gas laws', 'p. 250');
  }
  if (
    tLower.includes('pressure conversion') ||
    tLower.includes('unit conversion (atm') ||
    tLower.includes('unit conversion (cm³') ||
    tLower.includes('mixed pressure units') ||
    tLower.includes('summing mixed pressure') ||
    tLower.includes('gas pressure calculation')
  ) {
    return makeRef('Book 2', 'Ch. 10: The Gas Laws', '10.1 Measurement of gas pressure', 'p. 240');
  }
  if (
    tLower.includes('combined gas law') ||
    tLower.includes('combined pressure') ||
    tLower.includes('ideal gas') ||
    tLower.includes('molar mass') ||
    tLower.includes('partial pressure') ||
    tLower.includes('mole fraction') ||
    tLower.includes('number of moles') ||
    tLower.includes('moles from') ||
    tLower.includes('number of gas molecules') ||
    tLower.includes('volume from molecule') ||
    tLower.includes('gas collected over water') ||
    tLower.includes('gas density') ||
    tLower.includes('density of nitrogen') ||
    tLower.includes('density of oxygen') ||
    tLower.includes('density change with p and t') ||
    tLower.includes('fixed-mole state change') ||
    tLower.includes('total pressure') ||
    tLower.includes('pressure of carbon dioxide') ||
    tLower.includes('pressure of helium') ||
    tLower.includes('pressure of oxygen') ||
    tLower.includes('mass of nitrogen') ||
    tLower.includes('volume of nitrogen') ||
    tLower.includes('volume with mmhg') ||
    tLower.includes('temperature of methane') ||
    tLower.includes('unit conversion in combined law') ||
    tLower.includes('r = 8.314')
  ) {
    return makeRef('Book 2', 'Ch. 10: The Gas Laws', '10.5 General gas law', 'p. 249');
  }

  // --- Thermal Physics & Heat Energy (Book 1 Ch. 4 & Book 2 Ch. 8, 9) ---
  if (
    tLower.includes('bimetallic') ||
    tLower.includes('linear expansivity') ||
    tLower.includes('cubic expansivity') ||
    tLower.includes('expansivity') ||
    qLower.includes('bimetallic') ||
    qLower.includes('linear expansivity')
  ) {
    return makeRef('Book 1', 'Ch. 4: Heat Energy', '4.4 Thermal expansivity', 'p. 39');
  }
  if (tLower.includes('heat transfer') || combined.includes('conduction, convection') || combined.includes('radiation')) {
    return makeRef('Book 1', 'Ch. 4: Heat Energy', '4.6 Transfer of heat: conduction, convection and radiation', 'p. 48');
  }
  if (tLower.includes('heating curve') || tLower.includes('latent heat') || tLower.includes('change of state')) {
    return makeRef('Book 2', 'Ch. 9: Measurement of Heat Energy', '9.2 Change of state; latent heat', 'p. 222');
  }
  if (
    tLower.includes('specific heat') ||
    tLower.includes('method of mixtures') ||
    tLower.includes('calorimetry') ||
    tLower.includes('quantity of heat') ||
    tLower.includes('thermal power')
  ) {
    return makeRef('Book 2', 'Ch. 9: Measurement of Heat Energy', '9.1 Specific heat', 'p. 217');
  }
  if (tLower.includes('temperature units') || combined.includes('thermometer') || combined.includes('celsius') || combined.includes('kelvin scale')) {
    return makeRef('Book 2', 'Ch. 8: Heat Energy: Temperature and its Measurements', '8.3 Fixed temperature and temperature scales', 'p. 208');
  }
  if (tLower.includes('heat and temperature') || tLower.includes('thermal physics')) {
    return makeRef('Book 2', 'Ch. 8: Heat Energy: Temperature and its Measurements', '8.1 Heat and temperature', 'p. 207');
  }

  // --- Hydrostatics, Pressure in Fluids & Properties of Fluids (Book 1 Ch. 11 & Book 2 Ch. 4, 16) ---
  if (tLower.includes('manometer') || qLower.includes('manometer') || tLower.includes('fluid pressure')) {
    return makeRef('Book 2', 'Ch. 16: Pressure in Fluids', '16.2 Pressure in liquids', 'p. 357');
  }
  if (tLower.includes('atmospheric pressure') || qLower.includes('atmospheric pressure') || qLower.includes('barometer')) {
    return makeRef('Book 2', 'Ch. 16: Pressure in Fluids', '16.3 Atmospheric pressure', 'p. 359');
  }
  if (tLower.includes('pascal') || qLower.includes('pascal\'s principle') || qLower.includes('hydraulic press')) {
    return makeRef('Book 2', 'Ch. 16: Pressure in Fluids', '16.4 Pascal\'s principle', 'p. 362');
  }
  if (tLower.includes('archimedes') || tLower.includes('upthrust') || qLower.includes('archimedes') || qLower.includes('upthrust')) {
    return makeRef('Book 2', 'Ch. 4: Equilibrium of Forces', '4.9 Equilibrium of bodies in liquids', 'p. 155');
  }
  if (tLower.includes('flotation') || tLower.includes('floatation') || qLower.includes('floatation') || qLower.includes('floats in')) {
    return makeRef('Book 2', 'Ch. 4: Equilibrium of Forces', '4.10 Floatation', 'p. 156');
  }
  if (tLower.includes('relative density') || tLower.includes('density and measurement')) {
    return makeRef('Book 2', 'Ch. 4: Equilibrium of Forces', '4.11 Density and relative density', 'p. 157');
  }
  if (tLower.includes('fluids at rest')) {
    if (qLower.includes('depth') || qLower.includes('pressure')) {
      return makeRef('Book 2', 'Ch. 16: Pressure in Fluids', '16.2 Pressure in liquids', 'p. 357');
    }
    return makeRef('Book 2', 'Ch. 4: Equilibrium of Forces', '4.9 Equilibrium of bodies in liquids', 'p. 155');
  }
  if (
    tLower.includes('stokes') ||
    tLower.includes('terminal velocity') ||
    qLower.includes('viscosity') ||
    qLower.includes('viscous') ||
    qLower.includes('terminal velocity')
  ) {
    return makeRef('Book 1', 'Ch. 11: Fluids at Rest and in Motion', '11.3 Viscosity', 'p. 107');
  }
  if (qLower.includes('capillar')) {
    return makeRef('Book 1', 'Ch. 11: Fluids at Rest and in Motion', '11.2 Capillarity', 'p. 105');
  }
  if (qLower.includes('surface tension') || tLower.includes('fluid dynamics') || tLower.includes('properties of liquids')) {
    return makeRef('Book 1', 'Ch. 11: Fluids at Rest and in Motion', '11.1 Surface tension', 'p. 104');
  }

  // --- Elasticity & Hooke's Law (Book 1, Ch. 9: pp. 95–99) ---
  if (tLower.includes('elastic potential energy') || (combined.includes('spring') && combined.includes('energy'))) {
    return makeRef('Book 1', 'Ch. 9: Elastic Properties of Solids', '9.2 Work done in springs and elastic string', 'p. 98');
  }
  if (
    tLower.includes('elasticity') ||
    tLower.includes('hooke') ||
    tLower.includes('young\'s modulus') ||
    tLower.includes('tensile stress')
  ) {
    if (qLower.includes('pressure') && !qLower.includes('stress') && !qLower.includes('strain') && !qLower.includes('wire') && !qLower.includes('spring')) {
      return makeRef('Book 2', 'Ch. 16: Pressure in Fluids', '16.1 Concept of pressure', 'p. 356');
    }
    return makeRef('Book 1', 'Ch. 9: Elastic Properties of Solids', '9.1 Hooke\'s law', 'p. 95');
  }

  // --- Gravitational Field & Satellites (Book 3, Ch. 2: pp. 374–381) ---
  if (tLower.includes('gravitational') || tLower.includes('gravitation') || tLower.includes('orbital velocity') || tLower.includes('weightlessness')) {
    if (qLower.includes('escape velocity')) {
      return makeRef('Book 3', 'Ch. 2: Gravitational Field', '2.7 Escape velocity', 'p. 379');
    }
    if (tLower.includes('orbital') || tLower.includes('weightlessness') || qLower.includes('satellite') || qLower.includes('orbit')) {
      return makeRef('Book 3', 'Ch. 2: Gravitational Field', '2.6 Natural and artificial satellites', 'p. 378');
    }
    if (qLower.includes('kepler')) {
      return makeRef('Book 3', 'Ch. 2: Gravitational Field', '2.5 Kepler\'s laws', 'p. 378');
    }
    if (qLower.includes('gravitational potential')) {
      return makeRef('Book 3', 'Ch. 2: Gravitational Field', '2.4 Gravitational potential', 'p. 377');
    }
    if (qLower.includes('weight') && !qLower.includes('two masses') && !qLower.includes('universal')) {
      return makeRef('Book 1', 'Ch. 1: Units and Measurements', '1.2.3 Mass and weight', 'p. 8');
    }
    return makeRef('Book 3', 'Ch. 2: Gravitational Field', '2.2 Gravitational force between two masses', 'p. 374');
  }

  // --- Equilibrium of Forces, Moments, Centre of Gravity & Stability (Book 2, Ch. 4: pp. 141–162) ---
  if (tLower.includes('centre of gravity') || tLower.includes('center of gravity') || qLower.includes('centre of gravity')) {
    return makeRef('Book 2', 'Ch. 4: Equilibrium of Forces', '4.7 Centre of gravity', 'p. 150');
  }
  if (tLower.includes('stability') || qLower.includes('stable equilibrium') || qLower.includes('unstable equilibrium')) {
    return makeRef('Book 2', 'Ch. 4: Equilibrium of Forces', '4.8 Stability of objects', 'p. 153');
  }
  if (tLower.includes('lami') || qLower.includes('lami\'s theorem') || qLower.includes('three forces')) {
    return makeRef('Book 2', 'Ch. 4: Equilibrium of Forces', '4.3 Equilibrium of three forces acting at a point', 'p. 142');
  }
  if (
    (/\bmoments?\b/.test(tLower) &&
      !tLower.includes('momentum') &&
      (!tLower.includes('vector') ||
        qLower.includes('moment') ||
        qLower.includes('pivot') ||
        qLower.includes('couple') ||
        qLower.includes('clockwise'))) ||
    tLower.includes('metre rule') ||
    qLower.includes('moment of a force') ||
    qLower.includes('principle of moments') ||
    qLower.includes('couple') ||
    qLower.includes('pivot')
  ) {
    return makeRef('Book 2', 'Ch. 4: Equilibrium of Forces', '4.4 Moment of a force', 'p. 144');
  }
  if (tLower.includes('equilibrant')) {
    return makeRef('Book 2', 'Ch. 4: Equilibrium of Forces', '4.2 Resultant and equilibrant of forces', 'p. 141');
  }
  if (tLower.includes('equilibrium')) {
    return makeRef('Book 2', 'Ch. 4: Equilibrium of Forces', '4.1 Concept of equilibrium', 'p. 141');
  }

  // --- Simple Harmonic Motion & Circular Motion (Book 1 Ch. 2.6 & Book 2 Ch. 5) ---
  if (
    tLower.includes('simple harmonic') ||
    tLower.includes('pendulum') ||
    tLower.includes('oscillation')
  ) {
    if (qLower.includes('energy')) {
      return makeRef('Book 2', 'Ch. 5: Simple Harmonic Motion (SHM)', '5.4 Energy of SHM', 'p. 174');
    }
    if (qLower.includes('maximum speed') || qLower.includes('maximum acceleration') || qLower.includes('velocity')) {
      return makeRef('Book 2', 'Ch. 5: Simple Harmonic Motion (SHM)', '5.3 Speed and acceleration of SHM', 'p. 170');
    }
    if (qLower.includes('circle') || qLower.includes('circular')) {
      return makeRef('Book 2', 'Ch. 5: Simple Harmonic Motion (SHM)', '5.2 Simple harmonic motion from circular motion', 'p. 169');
    }
    return makeRef('Book 2', 'Ch. 5: Simple Harmonic Motion (SHM)', '5.1 Definition of simple harmonic motion (SHM)', 'p. 168');
  }
  if (
    tLower.includes('circular motion') ||
    tLower.includes('centripetal') ||
    tLower.includes('angular velocity') ||
    tLower.includes('period and frequency') ||
    tLower.includes('frequency and period') ||
    tLower === 'frequency'
  ) {
    if (qLower.includes('centripetal') || qLower.includes('angular velocity') || qLower.includes('circle') || qLower.includes('circular')) {
      return makeRef('Book 1', 'Ch. 2: Motion', '2.6 Simple idea of circular motion', 'p. 24');
    }
    return makeRef('Book 2', 'Ch. 5: Simple Harmonic Motion (SHM)', '5.2 Simple harmonic motion from circular motion', 'p. 169');
  }

  // --- Projectiles (Book 2, Ch. 3: pp. 134–138) ---
  if (
    (tLower.includes('projectile') &&
      (!tLower.includes('linear motion') ||
        qLower.includes('projectile') ||
        qLower.includes('time of flight') ||
        qLower.includes('horizontal range') ||
        qLower.includes('maximum height') ||
        qLower.includes('launched') ||
        qLower.includes('angle'))) ||
    qLower.includes('projectile') ||
    qLower.includes('time of flight') ||
    qLower.includes('horizontal range') ||
    qLower.includes('projected at an angle')
  ) {
    return makeRef('Book 2', 'Ch. 3: Projectiles', '3.1–3.2 Motion of a projectile', 'p. 134');
  }

  // --- Linear Momentum, Impulse, Collisions & Newton's Laws (Book 2, Ch. 6: pp. 180–189) ---
  if (tLower.includes('collision') || qLower.includes('collides') || qLower.includes('collision')) {
    return makeRef('Book 2', 'Ch. 6: Linear Momentum', '6.4 Collisions', 'p. 185');
  }
  if (tLower.includes('conservation of momentum') || qLower.includes('conservation of linear momentum')) {
    return makeRef('Book 2', 'Ch. 6: Linear Momentum', '6.3 Conservation of linear momentum', 'p. 183');
  }
  if (tLower.includes('newton') || tLower.includes('inertia') || tLower.includes('force and acceleration')) {
    return makeRef('Book 2', 'Ch. 6: Linear Momentum', '6.2 Newton\'s laws of motion', 'p. 180');
  }
  if (tLower.includes('momentum') || tLower.includes('impulse')) {
    return makeRef('Book 2', 'Ch. 6: Linear Momentum', '6.1 Impulse and momentum', 'p. 180');
  }

  // --- Friction (Book 1, Ch. 2.5: p. 20) ---
  if (tLower.includes('friction') || qLower.includes('frictional force') || qLower.includes('coefficient of friction')) {
    return makeRef('Book 1', 'Ch. 2: Motion', '2.5 Friction', 'p. 20');
  }

  // --- Work, Energy, Power & Simple Machines (Book 1 Ch. 3 & Book 2 Ch. 7 & Book 3 Ch. 16) ---
  if (tLower.includes('energy resources')) {
    return makeRef('Book 3', 'Ch. 16: Energy and Society', '16.2 Renewable and non-renewable energy', 'p. 513');
  }
  if (
    tLower.includes('pulley') ||
    tLower.includes('block and tackle') ||
    tLower.includes('lever') ||
    tLower.includes('screw jack') ||
    tLower.includes('wheel and axle') ||
    tLower.includes('inclined plane') ||
    qLower.includes('pulley') ||
    qLower.includes('lever') ||
    qLower.includes('screw jack') ||
    qLower.includes('wheel and axle')
  ) {
    if (tLower.includes('dynamics: motion on an inclined plane')) {
      return makeRef('Book 1', 'Ch. 2: Motion', '2.4 Cause of motion: Force, types of force', 'p. 19');
    }
    return makeRef('Book 2', 'Ch. 7: Mechanical Energy', '7.5 Types of machine', 'p. 196');
  }
  if (
    tLower.includes('machine') ||
    tLower.includes('mechanical advantage') ||
    tLower.includes('velocity ratio') ||
    tLower.includes('efficiency') ||
    tLower.includes('effort calculation') ||
    tLower.includes('work input') ||
    qLower.includes('mechanical advantage') ||
    qLower.includes('velocity ratio') ||
    qLower.includes('efficiency')
  ) {
    return makeRef('Book 2', 'Ch. 7: Mechanical Energy', '7.4 Machines', 'p. 195');
  }
  if (tLower.includes('conservation of mechanical energy') || tLower.includes('conservation of energy')) {
    return makeRef('Book 2', 'Ch. 7: Mechanical Energy', '7.3 Conservation of mechanical energy', 'p. 193');
  }
  if (
    tLower.includes('power') ||
    (qLower.includes('power') &&
      !tLower.includes('unit') &&
      !tLower.includes('measurement') &&
      !tLower.includes('dimension'))
  ) {
    return makeRef('Book 1', 'Ch. 3: Work, Energy and Power', '3.3 Power', 'p. 34');
  }
  if (tLower.includes('kinetic energy') || tLower.includes('potential energy')) {
    return makeRef('Book 1', 'Ch. 3: Work, Energy and Power', '3.2 Energy', 'p. 32');
  }
  if (tLower.includes('work')) {
    if (qLower.includes('potential energy') || qLower.includes('kinetic energy')) {
      return makeRef('Book 1', 'Ch. 3: Work, Energy and Power', '3.2 Energy', 'p. 32');
    }
    return makeRef('Book 1', 'Ch. 3: Work, Energy and Power', '3.1 Work', 'p. 31');
  }

  // --- Scalars and Vectors (Book 2, Ch. 1: pp. 115–122) ---
  if (
    tLower.includes('scalar') ||
    tLower.includes('vector') ||
    tLower.includes('resultant force')
  ) {
    if (tLower.includes('resolution') || qLower.includes('component') || qLower.includes('resolved')) {
      return makeRef('Book 2', 'Ch. 1: Scalars and Vectors', '1.4 Resolution of vectors, components', 'p. 120');
    }
    if (qLower.includes('more than two')) {
      return makeRef('Book 2', 'Ch. 1: Scalars and Vectors', '1.5 Resultant of more than two vectors', 'p. 121');
    }
    if (tLower.includes('addition') || tLower.includes('resultant') || qLower.includes('resultant') || qLower.includes('at right angles')) {
      return makeRef('Book 2', 'Ch. 1: Scalars and Vectors', '1.3 Addition of vectors', 'p. 116');
    }
    return makeRef('Book 2', 'Ch. 1: Scalars and Vectors', '1.1 Concept of scalars and vectors', 'p. 115');
  }

  // --- Kinematics & Motion (Book 1 Ch. 2 & Book 2 Ch. 2) ---
  if (tLower.includes('free fall') || qLower.includes('dropped from') || qLower.includes('free fall') || qLower.includes('thrown vertically')) {
    return makeRef('Book 2', 'Ch. 2: Motion', '2.3 Motion under gravity - free fall', 'p. 130');
  }
  if (tLower.includes('velocity-time graph') || tLower.includes('graphs of motion') || qLower.includes('velocity-time graph') || qLower.includes('velocity–time graph')) {
    return makeRef('Book 2', 'Ch. 2: Motion', '2.1 Velocity-time graph', 'p. 125');
  }
  if (tLower.includes('equations of motion') || tLower.includes('uniformly accelerated') || tLower.includes('uniform retardation')) {
    return makeRef('Book 2', 'Ch. 2: Motion', '2.2 Equations of uniformly accelerated motion', 'p. 127');
  }
  if (
    tLower.includes('motion') ||
    tLower.includes('kinematics') ||
    tLower.includes('distance') ||
    tLower.includes('displacement') ||
    tLower.includes('average speed') ||
    tLower.includes('reference frame')
  ) {
    if (qLower.includes('relative velocity') || qLower.includes('relative motion')) {
      return makeRef('Book 1', 'Ch. 2: Motion', '2.2 Relative motion', 'p. 14');
    }
    if (qLower.includes('types of motion') || qLower.includes('random motion') || qLower.includes('translational') || qLower.includes('rotational')) {
      return makeRef('Book 1', 'Ch. 2: Motion', '2.1 Types of motion', 'p. 13');
    }
    if (qLower.includes('from rest') || qLower.includes('uniform acceleration') || qLower.includes('decelerates') || qLower.includes('uniformly')) {
      return makeRef('Book 2', 'Ch. 2: Motion', '2.2 Equations of uniformly accelerated motion', 'p. 127');
    }
    return makeRef('Book 1', 'Ch. 2: Motion', '2.3 Position, distance, displacement, speed, velocity & acceleration', 'p. 15');
  }

  // --- Units, Dimensions & Measurements (Book 1, Ch. 1: pp. 3–11) ---
  if (
    tLower.includes('micrometer') ||
    tLower.includes('vernier') ||
    tLower.includes('measuring instrument') ||
    qLower.includes('micrometer') ||
    qLower.includes('vernier') ||
    qLower.includes('metre rule')
  ) {
    return makeRef('Book 1', 'Ch. 1: Units and Measurements', '1.2.1 Measurements — Length', 'p. 4');
  }
  if (tLower.includes('mass and weight') || tLower.includes('mass vs weight') || tLower === 'weight') {
    return makeRef('Book 1', 'Ch. 1: Units and Measurements', '1.2.3 Mass and weight', 'p. 8');
  }
  if (
    tLower.includes('measurement') ||
    tLower.includes('unit') ||
    tLower.includes('dimension') ||
    tLower.includes('fundamental quantit') ||
    tLower.includes('derived quantit') ||
    tLower.includes('significant figure') ||
    tLower.includes('standard form')
  ) {
    if (qLower.includes('volume') || qLower.includes('measuring cylinder') || qLower.includes('eureka')) {
      return makeRef('Book 1', 'Ch. 1: Units and Measurements', '1.2.2 Volume', 'p. 7');
    }
    if (qLower.includes('stopwatch') || qLower.includes('time') && qLower.includes('measure')) {
      return makeRef('Book 1', 'Ch. 1: Units and Measurements', '1.2.4 Time', 'p. 10');
    }
    return makeRef('Book 1', 'Ch. 1: Units and Measurements', '1.1 Fundamental and derived units', 'p. 3');
  }

  // --- Catch-all fallback for any other custom Physics question ---
  if (combined.includes('satellite') || combined.includes('rocket')) {
    return makeRef('Book 3', 'Ch. 14: Rockets and Satellites', '14.1–14.9 Rockets and Satellites', 'pp. 502–506');
  }
  if (combined.includes('crystal') || combined.includes('amorphous')) {
    return makeRef('Book 1', 'Ch. 10: Crystal Structure', '10.1–10.2 Crystals & Amorphous substances', 'pp. 101–102');
  }
  if (combined.includes('charge') || combined.includes('electroscope') || combined.includes('electrostatic')) {
    return makeRef('Book 1', 'Ch. 5: Electric Charges', '5.1–5.5 Electric Charges', 'pp. 58–65');
  }
  if (combined.includes('molecule') || combined.includes('brownian') || combined.includes('states of matter')) {
    return makeRef('Book 1', 'Ch. 8: Particle Nature of Matter', '8.1–8.3 Structure of matter & Molecules', 'pp. 89–92');
  }
  if (combined.includes('dynamics')) {
    return makeRef('Book 2', 'Ch. 6: Linear Momentum', '6.2 Newton\'s laws of motion', 'p. 180');
  }

  return makeRef('Book 1', 'Ch. 1: Units and Measurements', '1.1–1.2 Fundamental concepts & Measurements', 'pp. 3–4');
}
