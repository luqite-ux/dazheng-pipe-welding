import r2Assets from './r2-assets.json'

export const R2_URLS: Record<string, string> = r2Assets.urlByFileName

export const EQUIPMENT = [
  { code: 'TD-G6024', role: '3D Fiber Laser Tube Coping & Saddle Cutting' },
  { code: 'GTH3030', role: 'Column & Boom Automatic Longitudinal & Girth Seam Welder' },
  { code: 'YB-DC-80W', role: 'Automatic Welding Robot Cell' },
  { code: 'GMMA-60S', role: 'Heavy-Plate Edge Beveling Machine' },
  { code: '4DSB-10', role: 'Motorized Hydrostatic Pressure Test Pump' },
]

export type EquipmentRecord = {
  no: number
  assetCode: string
  name: string
  model: string
  qty: number
  manufacturer: string
  stage: 'Cutting & Coping' | 'Forming & Beveling' | 'Welding & Robotics' | 'Testing & Handling'
}

export const WORKSHOP_EQUIPMENT: EquipmentRecord[] = [
  { no: 1, assetCode: 'Equip-037', name: 'Column & Boom Seam Welder', model: 'GTH3030', qty: 1, manufacturer: 'Wuxi Gutu Welding Equipment Co., Ltd.', stage: 'Welding & Robotics' },
  { no: 2, assetCode: 'Equip-052', name: 'Automatic Welding Robot', model: 'YB-DC-80W', qty: 1, manufacturer: 'Workshop Automation Cell', stage: 'Welding & Robotics' },
  { no: 3, assetCode: 'Equip-059', name: '3D Laser Tube Cutting Machine', model: 'TD-G6024', qty: 1, manufacturer: 'Zhangjiagang Taida Machinery', stage: 'Cutting & Coping' },
  { no: 4, assetCode: 'Equip-057', name: 'Dual-Table Fiber Laser Cutter (3000W)', model: 'MF-3015-3000W', qty: 1, manufacturer: 'Maanshan Maofeng Heavy Industry', stage: 'Cutting & Coping' },
  { no: 5, assetCode: 'Equip-010', name: 'Fiber Laser Sheet Cutter', model: 'VS-13030L', qty: 1, manufacturer: 'Lixing Laser', stage: 'Cutting & Coping' },
  { no: 6, assetCode: 'Equip-017', name: 'Plate Edge Beveling Machine', model: 'GMMA-60S', qty: 1, manufacturer: 'Shanghai Taole Machinery', stage: 'Forming & Beveling' },
  { no: 7, assetCode: 'Equip-011', name: 'Three-Roll Plate Bending Machine', model: 'WII-16x2500', qty: 3, manufacturer: 'Shanghai Sanli Machine Tool Works', stage: 'Forming & Beveling' },
  { no: 8, assetCode: 'Equip-023', name: 'Electro-Hydraulic Servo Press Brake', model: 'MKF-200T-4000', qty: 1, manufacturer: 'Maanshan Maofeng Heavy Industry', stage: 'Forming & Beveling' },
  { no: 9, assetCode: 'Equip-044', name: 'Electro-Hydraulic CNC Press Brake', model: 'MFK40T/1600', qty: 1, manufacturer: 'Maanshan Maofeng Heavy Industry', stage: 'Forming & Beveling' },
  { no: 10, assetCode: 'Equip-024', name: 'Double-Column Horizontal Band Saw', model: 'GB4240/60', qty: 1, manufacturer: 'Shanghai Minchuan Band Saw', stage: 'Cutting & Coping' },
  { no: 11, assetCode: 'Equip-047', name: 'Precision Pipe & Section Saw', model: 'MC-215A', qty: 1, manufacturer: 'Production Line Equipment', stage: 'Cutting & Coping' },
  { no: 12, assetCode: 'Equip-053', name: 'Industrial Laser Welding System', model: 'FT-IPJ-W2000', qty: 1, manufacturer: 'Shenzhen Fangtuo Laser', stage: 'Welding & Robotics' },
  { no: 13, assetCode: 'Equip-054', name: 'Handheld Fiber Laser Welder', model: 'PLT-WH15', qty: 1, manufacturer: 'Jiangsu Plato Intelligent Tech', stage: 'Welding & Robotics' },
  { no: 14, assetCode: 'Equip-007/008', name: 'AC/DC TIG Welding Machine (2 Units)', model: 'WSME 500I', qty: 2, manufacturer: 'Riland Industry Group', stage: 'Welding & Robotics' },
  { no: 15, assetCode: 'Equip-019/020', name: 'DC Argon Arc TIG Welder (2 Units)', model: 'WS 400GT', qty: 2, manufacturer: 'Riland Industry Group', stage: 'Welding & Robotics' },
  { no: 16, assetCode: 'Equip-004/005', name: 'DC Argon Arc TIG Welder (2 Units)', model: 'WS 300S', qty: 2, manufacturer: 'Riland Industry Group', stage: 'Welding & Robotics' },
  { no: 17, assetCode: 'Equip-009', name: 'AC/DC Precision TIG Welder', model: 'TIG 315PAC/DC', qty: 1, manufacturer: 'Riland Industry Group', stage: 'Welding & Robotics' },
  { no: 18, assetCode: 'Equip-041', name: 'Inverter MIG/MAG Gas Shielded Welder', model: 'NB-5001', qty: 1, manufacturer: 'Riland Industry Group', stage: 'Welding & Robotics' },
  { no: 19, assetCode: 'Equip-055/056', name: 'Industrial Gas Shielded Welder (2 Units)', model: '180A/200A', qty: 2, manufacturer: 'Delixi Electric', stage: 'Welding & Robotics' },
  { no: 20, assetCode: 'Equip-027', name: 'Motorized Hydrostatic Test Pump', model: '4DSB-10', qty: 1, manufacturer: 'Taizhou Dingneng Tools Co., Ltd.', stage: 'Testing & Handling' },
  { no: 21, assetCode: 'Equip-015', name: 'Radial Drilling Machine', model: 'Z3032X10B', qty: 1, manufacturer: 'Nanjing No.4 Machine Tool', stage: 'Forming & Beveling' },
  { no: 22, assetCode: 'Equip-045', name: 'Vertical Tapping Machine', model: 'SWJ-16', qty: 1, manufacturer: 'Production Line Equipment', stage: 'Forming & Beveling' },
  { no: 23, assetCode: 'Equip-012/043', name: 'Overhead Traveling Hoist Crane (2 Units)', model: 'LH-10/3-14.8', qty: 2, manufacturer: 'Nucleon Crane Group', stage: 'Testing & Handling' },
  { no: 24, assetCode: 'Equip-013/014', name: 'Single-Girder Bridge Crane (2 Units)', model: 'LH-5-14.8', qty: 2, manufacturer: 'Shengyuan Crane', stage: 'Testing & Handling' },
  { no: 25, assetCode: 'Equip-026', name: 'Screw Air Compressor System', model: 'BG30APMTD', qty: 1, manufacturer: 'Wohrberg', stage: 'Testing & Handling' },
]

export const CASES = [
  {
    slug: 'panjin-process-recovery-skid',
    title: 'Panjin Process Recovery System Piping Skid',
    client: 'Solvent & Chemical Process Recovery Contractor',
    location: 'Panjin, Liaoning, China',
    image: R2_URLS['case-panjin-1.webp'],
    gallery: [R2_URLS['case-panjin-1.webp'], R2_URLS['case-panjin-2.webp']],
    scope: 'Twin vertical stainless steel tanks mounted on a structural channel skid, pre-piped with overhead flanged spools and instrument ports.',
    deliverables: ['Twin SUS vertical buffer vessels', 'Overhead pre-welded flanged piping bridges', 'Shop hydrotest prior to container dispatch'],
    tags: ['Modular skid', 'Stainless piping', 'Flanged bends'],
  },
  {
    slug: 'huike-purge-chamber-manifold',
    title: 'Huike Clean-Room Purge Chamber & Manifold Assembly',
    client: 'Suzhou Huike Electromechanical Equipment Co., Ltd.',
    location: 'Suzhou Industrial Cluster, Jiangsu',
    image: R2_URLS['case-huike-purge-1.webp'],
    gallery: [R2_URLS['case-huike-purge-1.webp'], R2_URLS['case-huike-purge-2.webp']],
    scope: 'Precision TIG-welded stainless purge chamber fitted with multi-port gas distribution manifolds and pickled passivated interiors.',
    deliverables: ['Laser-coped saddle tee distribution header', 'Internal TIG root & cover pass welding', 'Dimensional concentricity verification'],
    tags: ['Clean-room', 'Stainless TIG', 'Manifold'],
  },
  {
    slug: 'changshu-chemical-park-reactor-vessels',
    title: 'Changshu Chemical Park Reactor Vessels & Nozzles',
    client: 'Changshu Chemical Process Facility',
    location: 'Changshu Advanced Materials Park, Jiangsu',
    image: R2_URLS['case-chemical-1.webp'],
    gallery: [
      R2_URLS['case-chemical-1.webp'],
      R2_URLS['case-chemical-2.webp'],
      R2_URLS['case-chemical-3.webp'],
      R2_URLS['case-chemical-4.webp'],
    ],
    scope: 'Class D stationary medium/low pressure cylindrical reactor shells with automated longitudinal GTH3030 seam welds and heavy flange nozzles.',
    deliverables: ['Plate-rolled stainless & carbon shell courses', 'Beveled girth welds & reinforcement nozzle pads', '4DSB-10 documented hydrostatic hold test'],
    tags: ['Reactor vessels', 'Plate rolled', 'Nozzles'],
  },
  {
    slug: 'huike-air-duct-transition-manifold',
    title: 'Huike Industrial Air Duct & Welded Transition Manifold',
    client: 'Suzhou Huike Electromechanical Equipment Co., Ltd.',
    location: 'Suzhou, Jiangsu, China',
    image: R2_URLS['case-huike-duct.webp'],
    gallery: [R2_URLS['case-huike-duct.webp']],
    scope: 'Large-diameter rolled stainless duct segments, concentric reducers, and mitered elbow spools for turnkey industrial fume & ventilation loops.',
    deliverables: ['Rolled circular transition reducers & collars', 'Spool-numbered isometric assembly kits', 'Sealed open-end crated delivery'],
    tags: ['Air duct', 'Transition', 'Large bore'],
  },
]

export const PARTNERS = [
  {
    name: 'Suzhou Haolong Environmental Engineering Co., Ltd.',
    scope: 'Solvent Recovery Systems, Scrubbers & Condensers',
  },
  {
    name: 'Wuxi Chuanhe Automation Equipment Co., Ltd.',
    scope: 'Insertion Pulse Dust Collector Systems',
  },
  {
    name: 'Wuxi Kefeng Automation Equipment Co., Ltd.',
    scope: 'SUS 304 Industrial Belt Conveyors',
  },
  {
    name: 'Suzhou Huike Electromechanical Equipment Co., Ltd.',
    scope: 'Air Duct Welding & Purge Chamber Assemblies',
  },
  {
    name: 'Eternal Synthetic Resins (Changshu) Co., Ltd.',
    scope: 'DCS Relocation I&E, Warehouse & HVAC/Power Piping Works',
  },
  {
    name: 'ADEKA Foods (Changshu) Co., Ltd.',
    scope: 'Sanitary & Process Piping Installation Works',
  },
]

export type CertItem = {
  id: string
  title: string
  subtitle: string
  number: string
  detail: string
  image: string
  compactThumb?: boolean
  aspect: 'portrait' | 'landscape'
  rows: [string, string][]
}

export const CERTS: CertItem[] = [
  {
    id: 'iso-en',
    title: 'ISO 9001:2015 Quality Management System',
    subtitle: 'English Certificate · CNAS / IAF Accredited',
    number: 'Cert No. 33224Q30269R0S',
    detail: 'Valid 27-Jun-2024 to 26-Jun-2027 · Suzhou LQA',
    image: R2_URLS['cert-iso-9001-en.jpg'],
    aspect: 'portrait',
    rows: [
      ['Standard', 'GB/T 19001-2016 / ISO 9001:2015'],
      ['Certificate No.', '33224Q30269R0S'],
      ['Valid From', '27-Jun-2024'],
      ['Expiration Date', '26-Jun-2027'],
      ['Registrar', 'Suzhou LQA Standard Certification (CNAS C306-M)'],
      ['Scope', 'Fixed Pressure Vessels & General Sheet Metal Parts'],
    ],
  },
  {
    id: 'iso-cn',
    title: 'ISO 9001:2015 Quality Management System',
    subtitle: 'Chinese-Language Registered Edition',
    number: 'Cert No. 33224Q30269R0S',
    detail: 'Registered Chinese counterpart of 33224Q30269R0S',
    image: R2_URLS['cert-iso-9001-cn.jpg'],
    compactThumb: true,
    aspect: 'portrait',
    rows: [
      ['Standard', 'GB/T 19001-2016 / ISO 9001:2015'],
      ['Certificate No.', '33224Q30269R0S'],
      ['Issue Date', '27-Jun-2024'],
      ['Expiration Date', '26-Jun-2027'],
      ['Registrar', 'Suzhou LQA Standard Certification Co., Ltd.'],
      ['Verify Portal', 'CNCA Official Registry (www.cnca.gov.cn)'],
    ],
  },
  {
    id: 'special-equipment',
    title: 'Special Equipment Production License',
    subtitle: 'People\u2019s Republic of China · Class D Vessels',
    number: 'License No. TS2232D94-2024',
    detail: 'Valid until 31-Jan-2028 · Jiangsu Market Supervision',
    image: R2_URLS['cert-class-d-license.jpg'],
    compactThumb: true,
    aspect: 'portrait',
    rows: [
      ['Document', 'Special Equipment Production License (PRC)'],
      ['License No.', 'TS2232D94-2024'],
      ['Category', 'Pressure Vessel Manufacturing'],
      ['Permitted Scope', 'Class D Stationary Medium / Low Pressure Vessels'],
      ['Issuing Body', 'Jiangsu Provincial Administration for Market Regulation'],
      ['Valid Until', '31-Jan-2028'],
    ],
  },
  {
    id: 'business-license',
    title: 'Enterprise Business Registration License',
    subtitle: 'Changshu Municipal Government Approval',
    number: 'USCC 91320581MA1NUXQ17P',
    detail: 'Founded Apr 26, 2017 · RMB 2,000,000 Capital',
    image: R2_URLS['cert-business-license.jpg'],
    aspect: 'landscape',
    rows: [
      ['Entity Name', 'Changshu Dazheng Electromechanical Equipment Co., Ltd'],
      ['USCC Code', '91320581MA1NUXQ17P'],
      ['Founded', '26-Apr-2017 (Updated Edition 09-Jan-2025)'],
      ['Registered Capital', 'RMB 2,000,000'],
      ['Manufacturing Site', 'No. 3 Wangwan North Rd, Bixi St, Changshu'],
      ['Permitted Activity', 'Special Equipment Manufacturing, Chemical & Piping Works'],
    ],
  },
]

export const KPIS = [
  { label: 'Founded', value: 2017, from: 2000, format: 'plain', sub: 'Changshu, Jiangsu' },
  { label: 'Standard Plant', value: 3200, from: 0, format: 'comma', suffix: ' m²', sub: 'Covered workshop area' },
  { label: 'Team', value: 30, from: 0, format: 'plain', sub: '8 Engineers / 12 Welders' },
  { label: 'Fabrication Capacity', value: 20, to2: 50, from: 0, format: 'range', suffix: ' t/mo', sub: 'Stainless and carbon steel' },
] as const

export const BAYS = [
  {
    title: 'Pipe Coping & Laser Cutting',
    image: R2_URLS['workshop-img-4919.webp'] || '/images/workshop-tube-laser.jpg',
    equipment: 'TD-G6024',
    text: 'Tube laser coping prepares saddle cuts, miters and branch openings so branch fit-up is tight before any weld is struck.',
  },
  {
    title: 'Plate Rolling & Edge Beveling',
    image: R2_URLS['product-dz-vs-600.webp'] || '/images/product-vessel-shell.jpg',
    equipment: 'WII-16x2500 & GMMA-60S',
    text: 'Plate is beveled, then rolled into shell courses and duct sections with the seam edges ready for automated welding.',
  },
  {
    title: 'Automated Seam, Robotic & TIG Welding',
    image: R2_URLS['workshop-img-4902.webp'] || '/images/workshop-seam-welder.jpg',
    equipment: 'GTH3030 & YB-DC-80W',
    text: 'Longitudinal and girth seams run on the column-and-boom seam welder; branches, saddles and thin-wall parts are TIG welded.',
  },
  {
    title: '4DSB-10 Hydrotest & Inspection',
    image: R2_URLS['product-dz-he-800.webp'] || '/images/product-heat-exchanger.jpg',
    equipment: '4DSB-10',
    text: 'Completed vessels and manifolds are dimensionally checked and pressure tested on the 4DSB-10 hydrostatic test pump.',
  },
]

export const FAQ_GROUPS = [
  {
    group: 'Quoting & MOQ',
    items: [
      {
        q: 'What do you need to prepare a quotation?',
        a: 'A drawing or sketch with material grade, pipe diameters, wall thickness, flange/connection standard and quantity. Isometrics, P&IDs, STEP or DWG files and sample photos all help.',
      },
      {
        q: 'What is the minimum order quantity (MOQ)?',
        a: 'Minimum commercial order value starts from USD $1,000 per project, supporting custom one-off manifolds, prototype runs and repeat production batches.',
      },
      {
        q: 'Can you provide pre-production samples from photos or drawings?',
        a: 'Yes. Samples are chargeable based on alloy and machining complexity, with sample fabrication lead time of 7 to 15 days and customer confirmation supported prior to batch fabrication.',
      },
      {
        q: 'How do I submit drawings with my selected products?',
        a: 'Add products or 3D studio configurations to your RFQ Basket, then open the RFQ form on Contact to transmit specifications alongside drawing references.',
      },
    ],
  },
  {
    group: 'Materials & Pipe Welding',
    items: [
      {
        q: 'Which materials and alloys do you weld?',
        a: 'SUS 304 and SUS 316L stainless steel, carbon steel plate/pipe and deoxidized copper assemblies, welded to dimensional specifications.',
      },
      {
        q: 'Which automated and TIG welding processes are available?',
        a: 'TD-G6024 3D tube laser saddle coping, GTH3030 column-and-boom seam welding, YB-DC-80W automatic robotic cells, orbital TIG and manual precision TIG.',
      },
      {
        q: 'Which industries and equipment applications do you serve?',
        a: 'Complete turnkey equipment sets, chemical process installations, environmental solvent recovery scrubbers, purge chambers and sanitary utility piping.',
      },
      {
        q: 'Do you fabricate complete modular process skids?',
        a: 'Yes. Structural channel skids, vertical/horizontal vessels and interconnecting overhead flanged piping spools are shop-welded and pressure-checked before delivery.',
      },
    ],
  },
  {
    group: 'Inspection & Compliance',
    items: [
      {
        q: 'What pressure vessel and ISO certifications do you hold?',
        a: 'PRC Special Equipment Production License (No. TS2232D94-2024) for Class D stationary medium/low pressure vessels and GB/T 19001-2016 / ISO 9001:2015 certification (Cert No. 33224Q30269R0S).',
      },
      {
        q: 'How are vessels and welded manifolds tested prior to dispatch?',
        a: 'Every pressure vessel and critical manifold undergoes dimensional verification and motorized hydrostatic pressure testing on our 4DSB-10 test pump.',
      },
      {
        q: 'Do you support third-party inspection and ex-works reports?',
        a: 'Yes. We maintain an internal QC workflow, issue factory inspection records upon request, and welcome customer-appointed third-party inspectors at our Changshu workshop.',
      },
      {
        q: 'Do you supply raw-material mill test certificates?',
        a: 'Traceable stainless, carbon steel and copper material test reports from certified mills can be included in shipment documentation when requested at quotation.',
      },
    ],
  },
  {
    group: 'Lead Time & Logistics',
    items: [
      {
        q: 'What is your monthly plant capacity and standard lead time?',
        a: 'Our 3,200 m² plant with 30 staff (8 engineers, 12 welders) produces 20 to 50 tonnes monthly. Standard production lead time after order confirmation is 15 to 30 days.',
      },
      {
        q: 'Do you support urgent schedules and progress tracking?',
        a: 'Yes. Expedited fabrication slots can be coordinated for urgent plant turnarounds, and regular fabrication progress updates are shared during production.',
      },
      {
        q: 'How are large spools and manifolds packed for export?',
        a: 'Flange faces are capped and sealed, stainless surfaces are protected against iron contamination, and assemblies are crated for sea, container or air freight.',
      },
      {
        q: 'What commercial terms apply to international orders?',
        a: 'Ex-works (EXW), FOB Shanghai/Ningbo or project milestone payment terms are agreed per order specification in your formal quotation.',
      },
    ],
  },
]

export const HERO_BANNER_URLS = {
  slide1: R2_URLS['banner-1.jpg'] || '/images/banner-1.jpg',
  slide2: R2_URLS['banner-2.jpg'] || '/images/banner-2.jpg',
  slide3: R2_URLS['banner-3.jpg'] || '/images/banner-3.jpg',
}

export const WORKSHOP_GALLERY_GROUPS = r2Assets.workshopGroups.map((g) => ({
  id: g.id,
  label: g.label,
  items: g.keys.map((k, idx) => ({
    key: k,
    url: R2_URLS[k],
    caption: `${g.label} — Bay Photo ${idx + 1}`,
  })),
}))
