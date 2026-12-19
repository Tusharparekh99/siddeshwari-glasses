/* ==========================================================================
   SIDDESHWARI GLASS & ALUMINIUM - STATE MANAGEMENT & REALISTIC DEMO DATA
   All sample prices & records are clearly marked as illustrative demo data.
   ========================================================================== */

(function (global) {
  const STORAGE_KEY = 'siddeshwari_glass_alu_prototype_v3';

  const IMG = {
    hero: 'assets/images/hero-architecture.jpg',
    glassProducts: 'assets/images/glass-products.jpg',
    glassFrosted: 'assets/images/glass-frosted-reflective.jpg',
    aluSections: 'assets/images/aluminium-sections.jpg',
    projOffice: 'assets/images/project-office-partition.jpg',
    projSliding: 'assets/images/project-residential-sliding.jpg',
    projShower: 'assets/images/project-shower-glass.jpg',
    aboutWorkshop: 'assets/images/about-workshop.jpg'
  };

  function getInitialState() {
    return {
      settings: {
        companyName: 'Siddeshwari Glass & Aluminium Co.',
        tagline: 'Architectural Glass & Precision Aluminium Solutions',
        address: 'Plot 42, SG Highway Industrial Estate, Near Makarba Crossing, Ahmedabad, Gujarat 380054',
        phone: '+91 98250 44120',
        whatsapp: '919825044120',
        email: 'sales@siddeshwariglassalu.demo',
        gstin: '24AABCA8492K1Z5',
        businessHours: 'Mon – Sat: 9:00 AM – 7:00 PM | Sun : By Appointment',
        upiId: 'siddeshwariglass@okaxis',
        bankDetails: 'HDFC Bank, SG Highway Branch | A/C: 50200048192034 | IFSC: HDFC0001245',
        terms: '1. All dimensions verified on site prior to toughening/fabrication.\n2. 50% advance with order confirmation; balance before dispatch.\n3. Goods once cut or toughened to custom sizes cannot be returned.\n4. Illustrative prototype terms for client presentation.',
        defaultGstPercent: 18,
        defaultLabourCharge: 1800,
        defaultInstallationCharge: 2200,
        defaultTransportCharge: 950,
        currentRole: 'owner',
        adminLoggedIn: false,
        adminCredentials: {
          mobile: '9537272718',
          email: 'tusharparekh222@gmail.com',
          password: 'Tushar@4262'
        }
      },

      productCategories: {
        'Glass Products': [
          'Clear Glass',
          'Toughened Glass',
          'Frosted Glass',
          'Laminated Glass',
          'Reflective Glass',
          'Tinted Glass',
          'Other Glass Products'
        ],
        'Aluminium Sections': [
          'Aluminium Sliding Sections',
          'Aluminium Frame Sections',
          'Aluminium Door Sections',
          'Aluminium Window Sections',
          'Aluminium Profiles',
          'Other Aluminium Sections'
        ]
      },

      projectCategories: {
        'Glass Work': [
          'Glass Partitions',
          'Toughened Glass Work',
          'Office Glass Work',
          'Shower Glass',
          'Glass Doors',
          'Glass Windows',
          'Decorative Glass',
          'Other Glass Projects'
        ],
        'Aluminium Work': [
          'Aluminium Sliding Windows',
          'Aluminium Doors',
          'Aluminium Partitions',
          'Aluminium Office Work',
          'Aluminium Window Frames',
          'Aluminium Fabrication',
          'Aluminium Structural Work',
          'Other Aluminium Projects'
        ],
        'Combined Glass & Aluminium Work': [
          'Commercial Projects',
          'Residential Projects',
          'Office Projects',
          'Custom Projects'
        ]
      },

      products: [
        {
          id: 'PRD-G01',
          code: 'GLS-CLR-05',
          name: 'Clear Glass 5mm',
          mainCategory: 'Glass Products',
          subcategory: 'Clear Glass',
          description: 'High-clarity float clear glass ideal for residential windows, partitions, display cabinets, and interior glazing.',
          image: IMG.glassProducts,
          thicknesses: [
            { label: '4mm', price: 68, overridePrice: null },
            { label: '5mm', price: 80, overridePrice: null },
            { label: '6mm', price: 95, overridePrice: null },
            { label: '8mm', price: 125, overridePrice: null },
            { label: '10mm', price: 155, overridePrice: null }
          ],
          defaultThickness: '5mm',
          sizes: ['6ft x 4ft', '8ft x 4ft', '8ft x 6ft', 'Custom Cut'],
          unit: 'sq. ft.',
          price: 80,
          featured: true,
          status: 'Active',
          createdAt: '2026-10-01',
          specs: {
            'Light Transmission': '89%',
            'Edge Finish': 'Flat / Pencil Polished',
            'Grade': 'Architectural Float (IS 14900)',
            'Application': 'Windows, Shelves, Tabletops, Interiors'
          }
        },
        {
          id: 'PRD-G02',
          code: 'GLS-TGH-08',
          name: 'Toughened Glass 8mm',
          mainCategory: 'Glass Products',
          subcategory: 'Toughened Glass',
          description: 'Heat-treated tempered safety glass with 4x–5x higher impact resistance. Shatters into blunt granules for maximum safety.',
          image: IMG.projOffice,
          thicknesses: [
            { label: '8mm', price: 180, overridePrice: null },
            { label: '10mm', price: 220, overridePrice: null },
            { label: '12mm', price: 265, overridePrice: null }
          ],
          defaultThickness: '8mm',
          sizes: ['7ft x 3ft', '8ft x 4ft', '10ft x 4ft', 'Custom Architectural'],
          unit: 'sq. ft.',
          price: 180,
          featured: true,
          status: 'Active',
          createdAt: '2026-10-05',
          specs: {
            'Impact Resistance': '4x–5x Standard Float Glass',
            'Thermal Tolerance': 'Up to 250°C gradient',
            'Safety Standard': 'EN 12150 / IS 2553',
            'Application': 'Office Partitions, Frameless Doors, Shower Enclosures'
          }
        },
        {
          id: 'PRD-G03',
          code: 'GLS-FRS-05',
          name: 'Frosted Glass 5mm',
          mainCategory: 'Glass Products',
          subcategory: 'Frosted Glass',
          description: 'Acid-etched translucent privacy glass diffusing harsh glare while maintaining soft natural daylight across cabins and bathrooms.',
          image: IMG.glassFrosted,
          thicknesses: [
            { label: '5mm', price: 130, overridePrice: null },
            { label: '8mm', price: 195, overridePrice: null },
            { label: '10mm', price: 235, overridePrice: null }
          ],
          defaultThickness: '5mm',
          sizes: ['6ft x 4ft', '8ft x 4ft', 'Custom Cut'],
          unit: 'sq. ft.',
          price: 130,
          featured: true,
          status: 'Active',
          createdAt: '2026-10-12',
          specs: {
            'Finish': 'Uniform Satin Acid-Etched',
            'Privacy Level': 'High (Diffused Translucency)',
            'Cleaning': 'Anti-fingerprint matte surface',
            'Application': 'Washrooms, Conference Rooms, Cabinet Doors'
          }
        },
        {
          id: 'PRD-G04',
          code: 'GLS-LAM-08',
          name: 'Laminated Glass',
          mainCategory: 'Glass Products',
          subcategory: 'Laminated Glass',
          description: 'Multi-layer PVB-interlayered safety and acoustic glass engineered for skylights, balconies, facades, and sound-insulated offices.',
          image: IMG.glassProducts,
          thicknesses: [
            { label: '8.76mm (4+4 PVB)', price: 220, overridePrice: null },
            { label: '10.76mm (5+5 PVB)', price: 265, overridePrice: null },
            { label: '12.76mm (6+6 PVB)', price: 310, overridePrice: null }
          ],
          defaultThickness: '8.76mm (4+4 PVB)',
          sizes: ['8ft x 4ft', '10ft x 5ft', 'Custom Architectural'],
          unit: 'sq. ft.',
          price: 220,
          featured: false,
          status: 'Active',
          createdAt: '2026-10-18',
          specs: {
            'Interlayer': '0.76mm Clear / Acoustic PVB',
            'UV Block': 'Up to 99%',
            'Sound Reduction': '36 dB Rw',
            'Application': 'Railings, Skylights, Acoustic Facades'
          }
        },
        {
          id: 'PRD-G05',
          code: 'GLS-RFL-06',
          name: 'Reflective Glass 6mm',
          mainCategory: 'Glass Products',
          subcategory: 'Reflective Glass',
          description: 'Solar-control metallic coated glass reducing heat gain while providing sleek mirror-like exterior aesthetics.',
          image: IMG.hero,
          thicknesses: [
            { label: '5mm', price: 145, overridePrice: null },
            { label: '6mm', price: 165, overridePrice: null },
            { label: '8mm', price: 205, overridePrice: null }
          ],
          defaultThickness: '6mm',
          sizes: ['8ft x 4ft', '10ft x 6ft', 'Custom Facade'],
          unit: 'sq. ft.',
          price: 165,
          featured: false,
          status: 'Active',
          createdAt: '2026-10-25',
          specs: {
            'Shading Coefficient': '0.42',
            'Shades': 'Cool Blue, Silver Grey, Bronze',
            'Coating': 'Pyrolytic Hard Coat',
            'Application': 'Curtain Walls, Commercial Windows'
          }
        },
        {
          id: 'PRD-G06',
          code: 'GLS-TNT-05',
          name: 'Tinted Glass 5mm',
          mainCategory: 'Glass Products',
          subcategory: 'Tinted Glass',
          description: 'Body-tinted architectural glass in Grey, Bronze, and Green hues to cut solar glare and elevate modern interiors.',
          image: IMG.glassFrosted,
          thicknesses: [
            { label: '5mm', price: 135, overridePrice: null },
            { label: '8mm', price: 185, overridePrice: null },
            { label: '10mm', price: 225, overridePrice: null }
          ],
          defaultThickness: '5mm',
          sizes: ['6ft x 4ft', '8ft x 4ft', 'Custom Cut'],
          unit: 'sq. ft.',
          price: 135,
          featured: false,
          status: 'Active',
          createdAt: '2026-11-02',
          specs: {
            'Colours': 'Euro Grey, Dark Bronze, Ocean Green',
            'Solar Heat Gain': 'Reduced by ~35%',
            'Application': 'Wardrobes, Windows, Partitions'
          }
        },
        {
          id: 'PRD-G07',
          code: 'GLS-DGU-24',
          name: 'Double Glazed Insulated Unit (DGU)',
          mainCategory: 'Glass Products',
          subcategory: 'Other Glass Products',
          description: 'Hermetically sealed 24mm double-glazed glass unit with argon-filled spacer for superior thermal and acoustic insulation.',
          image: IMG.hero,
          thicknesses: [
            { label: '20mm DGU', price: 295, overridePrice: null },
            { label: '24mm DGU', price: 320, overridePrice: null }
          ],
          defaultThickness: '24mm DGU',
          sizes: ['Custom Factory Sealed'],
          unit: 'sq. ft.',
          price: 320,
          featured: false,
          status: 'Active',
          createdAt: '2026-11-10',
          specs: {
            'U-Value': '1.8 W/m²K',
            'Spacer': '12mm Desiccant Aluminium Spacer',
            'Application': 'High-rise Facades, Acoustic Cabins'
          }
        },
        {
          id: 'PRD-A01',
          code: 'ALU-SLD-27',
          name: 'Aluminium Sliding Section',
          mainCategory: 'Aluminium Sections',
          subcategory: 'Aluminium Sliding Sections',
          description: 'Heavy-duty 2-track and 3-track anodized & powder-coated sliding extrusions engineered for smooth, weather-tight roller operation.',
          image: IMG.aluSections,
          thicknesses: [
            { label: '1.5mm Wall (2-Track)', price: 180, overridePrice: null },
            { label: '1.8mm Wall (3-Track)', price: 215, overridePrice: null },
            { label: '2.2mm Heavy Series', price: 255, overridePrice: null }
          ],
          defaultThickness: '1.5mm Wall (2-Track)',
          sizes: ['12 ft Standard Bar', '16 ft Standard Bar', 'Custom Cut'],
          unit: 'running ft.',
          price: 180,
          featured: true,
          status: 'Active',
          createdAt: '2026-10-03',
          specs: {
            'Alloy Grade': '6063-T5 / T6 Architectural',
            'Finishes': 'Charcoal Grey, Metallic Silver, Matte Black',
            'Glass Groove': 'Supports 5mm to 12mm Glass',
            'Application': 'Patio Sliders, Balcony Doors, Sliding Windows'
          }
        },
        {
          id: 'PRD-A02',
          code: 'ALU-FRM-45',
          name: 'Aluminium Frame Section',
          mainCategory: 'Aluminium Sections',
          subcategory: 'Aluminium Frame Sections',
          description: 'Sleek slim-line architectural partition and glazing frame profile with concealed screw channels and EPDM gasket slots.',
          image: IMG.aluSections,
          thicknesses: [
            { label: '45mm Slim Frame', price: 150, overridePrice: null },
            { label: '75mm Partition Frame', price: 185, overridePrice: null },
            { label: '100mm Acoustic Frame', price: 225, overridePrice: null }
          ],
          defaultThickness: '45mm Slim Frame',
          sizes: ['12 ft Bar', '16 ft Bar', 'Custom Length'],
          unit: 'running ft.',
          price: 150,
          featured: true,
          status: 'Active',
          createdAt: '2026-10-09',
          specs: {
            'Alloy Grade': '6063-T5 Precision Extruded',
            'Finish': 'Anodized Silver / Powder Coated Charcoal',
            'Application': 'Office Glass Partitions, Fixed Glazing'
          }
        },
        {
          id: 'PRD-A03',
          code: 'ALU-DOR-60',
          name: 'Aluminium Door Section',
          mainCategory: 'Aluminium Sections',
          subcategory: 'Aluminium Door Sections',
          description: 'Reinforced commercial and residential door stile & rail extrusions built for heavy traffic hinged and pivot doors.',
          image: IMG.projOffice,
          thicknesses: [
            { label: '1.8mm Standard Door', price: 220, overridePrice: null },
            { label: '2.5mm Heavy Commercial', price: 275, overridePrice: null }
          ],
          defaultThickness: '1.8mm Standard Door',
          sizes: ['12 ft Bar', '16 ft Bar', 'Custom Cut'],
          unit: 'running ft.',
          price: 220,
          featured: true,
          status: 'Active',
          createdAt: '2026-10-15',
          specs: {
            'Alloy Grade': '6063-T6 High Strength',
            'Hardware Compatibility': 'Floor Springs, Mortise Locks, Concealed Hinges',
            'Application': 'Entrance Doors, Office Cabins, Showrooms'
          }
        },
        {
          id: 'PRD-A04',
          code: 'ALU-WIN-50',
          name: 'Aluminium Window Section',
          mainCategory: 'Aluminium Sections',
          subcategory: 'Aluminium Window Sections',
          description: 'Weather-sealed casement, top-hung, and fixed window sections with multi-point locking groove and drainage slots.',
          image: IMG.projSliding,
          thicknesses: [
            { label: '1.6mm Casement Series', price: 190, overridePrice: null },
            { label: '2.0mm Heavy Casement', price: 230, overridePrice: null }
          ],
          defaultThickness: '1.6mm Casement Series',
          sizes: ['12 ft Bar', '16 ft Bar', 'Custom Cut'],
          unit: 'running ft.',
          price: 190,
          featured: false,
          status: 'Active',
          createdAt: '2026-10-28',
          specs: {
            'Sealing': 'Dual EPDM Weatherstrip',
            'Acoustic Rating': 'Up to 32 dB',
            'Application': 'Residential & Commercial Casement Windows'
          }
        },
        {
          id: 'PRD-A05',
          code: 'ALU-PRF-25',
          name: 'Aluminium Architectural Profiles',
          mainCategory: 'Aluminium Sections',
          subcategory: 'Aluminium Profiles',
          description: 'U-channels, glazing beads, H-joiners, and corner angles for frameless toughened glass installations.',
          image: IMG.aluSections,
          thicknesses: [
            { label: '10mm Glass U-Channel', price: 165, overridePrice: null },
            { label: '12mm Glass Heavy Channel', price: 195, overridePrice: null }
          ],
          defaultThickness: '10mm Glass U-Channel',
          sizes: ['10 ft Bar', '12 ft Bar'],
          unit: 'running ft.',
          price: 165,
          featured: false,
          status: 'Active',
          createdAt: '2026-11-08',
          specs: {
            'Finish': 'Brushed SS Look, Matte Black, Anodized',
            'Application': 'Frameless Partitions, Shower Channels'
          }
        },
        {
          id: 'PRD-A06',
          code: 'ALU-FAC-120',
          name: 'Thermal Break Facade Mullion',
          mainCategory: 'Aluminium Sections',
          subcategory: 'Other Aluminium Sections',
          description: 'Polyamide thermal-break structural curtain wall mullion section for high-rise commercial exteriors.',
          image: IMG.hero,
          thicknesses: [
            { label: '120mm Structural Series', price: 295, overridePrice: null }
          ],
          defaultThickness: '120mm Structural Series',
          sizes: ['16 ft Bar', '20 ft Bar'],
          unit: 'running ft.',
          price: 295,
          featured: false,
          status: 'Active',
          createdAt: '2026-11-19',
          specs: {
            'Thermal Barrier': 'PA66 GF25 Polyamide Strip',
            'Wind Load': '2.4 kPa Certified',
            'Application': 'Commercial Curtain Walls'
          }
        }
      ],

      projects: [
        {
          id: 'PRJ-001',
          code: 'PRJ-2026-01',
          name: 'Modern Office Glass Partition',
          mainCategory: 'Glass Work',
          subcategory: 'Office Glass Work',
          projectType: 'Commercial',
          description: 'Full-floor corporate workspace transformation featuring 12mm acoustic toughened glass partitions, slim charcoal aluminium channels, and hydraulic patch-fitted conference cabin doors.',
          location: 'Prahlad Nagar, Ahmedabad',
          completionDate: '2026-09-18',
          images: [IMG.projOffice, IMG.glassFrosted, IMG.glassProducts],
          primaryImageIndex: 0,
          featured: true,
          published: true,
          displayOrder: 1,
          status: 'Completed',
          customerId: 'CUST-0002' // Private CRM link; never rendered on public gallery
        },
        {
          id: 'PRJ-002',
          code: 'PRJ-2026-02',
          name: 'Luxury Villa Panoramic Sliding Doors',
          mainCategory: 'Combined Glass & Aluminium Work',
          subcategory: 'Residential Projects',
          projectType: 'Residential',
          description: 'Three-track heavy-duty charcoal aluminium sliding system glazed with 10mm clear toughened safety glass opening seamlessly onto a landscaped garden terrace.',
          location: 'Bopal, Ahmedabad',
          completionDate: '2026-10-12',
          images: [IMG.projSliding, IMG.aluSections, IMG.hero],
          primaryImageIndex: 0,
          featured: true,
          published: true,
          displayOrder: 2,
          status: 'Completed',
          customerId: 'CUST-0001'
        },
        {
          id: 'PRJ-003',
          code: 'PRJ-2026-03',
          name: 'Frameless Walk-In Shower Enclosure',
          mainCategory: 'Glass Work',
          subcategory: 'Shower Glass',
          projectType: 'Residential',
          description: 'Minimalist 10mm ultra-clear toughened shower partition and pivot door fitted with brushed stainless steel 304 hardware and magnetic water seals.',
          location: 'Satellite, Ahmedabad',
          completionDate: '2026-11-04',
          images: [IMG.projShower, IMG.glassProducts],
          primaryImageIndex: 0,
          featured: true,
          published: true,
          displayOrder: 3,
          status: 'Completed',
          customerId: 'CUST-0001'
        },
        {
          id: 'PRJ-004',
          code: 'PRJ-2026-04',
          name: 'Corporate Tower Curtain Wall & Lobby Glazing',
          mainCategory: 'Aluminium Work',
          subcategory: 'Aluminium Structural Work',
          projectType: 'Commercial',
          description: 'High-efficiency reflective double glazing paired with structural thermal-break metallic silver aluminium mullions across a 4-storey commercial atrium.',
          location: 'GIFT City, Gandhinagar',
          completionDate: '2026-11-22',
          images: [IMG.hero, IMG.glassFrosted, IMG.aluSections],
          primaryImageIndex: 0,
          featured: false,
          published: true,
          displayOrder: 4,
          status: 'Completed',
          customerId: 'CUST-0003'
        },
        {
          id: 'PRJ-005',
          code: 'PRJ-2026-05',
          name: 'Industrial Plant Casement & Louver Windows',
          mainCategory: 'Aluminium Work',
          subcategory: 'Aluminium Window Frames',
          projectType: 'Industrial',
          description: 'Heavy-gauge anodized silver aluminium casement and louver bays engineered for high ventilation and dust resistance in a precision manufacturing unit.',
          location: 'Sanand GIDC, Gujarat',
          completionDate: '2026-12-28',
          images: [IMG.aboutWorkshop, IMG.aluSections],
          primaryImageIndex: 0,
          featured: false,
          published: false, // Unpublished draft: hidden from public website
          displayOrder: 5,
          status: 'In Progress',
          customerId: 'CUST-0004'
        }
      ],

      customers: [
        {
          id: 'CUST-0001',
          name: 'Rahul Patel',
          mobile: '9876543210',
          whatsapp: '9876543210',
          email: 'rahul.patel@example.demo',
          address: 'B-402, Shivalik Residency, Satellite',
          city: 'Ahmedabad',
          state: 'Gujarat',
          pincode: '380015',
          type: 'Residential Customer',
          registrationDate: '2026-09-10',
          status: 'Active',
          notes: [
            { id: 'N-1', date: '2026-09-12', author: 'Owner', text: 'Prefers charcoal grey powder-coated aluminium finish for living room sliders.' },
            { id: 'N-2', date: '2026-11-05', author: 'Owner', text: 'Follow up for balcony glass railing quotation next month.' }
          ]
        },
        {
          id: 'CUST-0002',
          name: 'Vikram Desai (Desai Builders)',
          mobile: '9825112233',
          whatsapp: '9825112233',
          email: 'procurement@desaibuilders.demo',
          address: '301, Pinnacle Business Park, Prahlad Nagar',
          city: 'Ahmedabad',
          state: 'Gujarat',
          pincode: '380051',
          type: 'Builder',
          registrationDate: '2026-08-14',
          status: 'Active',
          notes: [
            { id: 'N-3', date: '2026-09-20', author: 'Owner', text: 'Bulk commercial partition requirement across 3 floors.' }
          ]
        },
        {
          id: 'CUST-0003',
          name: 'Meera Shah (Studio Axis)',
          mobile: '9898776655',
          whatsapp: '9898776655',
          email: 'meera@studioaxis.demo',
          address: 'Sector 11, Infocity Commercial Complex',
          city: 'Gandhinagar',
          state: 'Gujarat',
          pincode: '382011',
          type: 'Contractor',
          registrationDate: '2026-10-02',
          status: 'Active',
          notes: [
            { id: 'N-4', date: '2026-11-18', author: 'Owner', text: 'Architect partner; requires CAD-matched slim sections and reflective glass samples.' }
          ]
        },
        {
          id: 'CUST-0004',
          name: 'Karan Mehta (Mehta Hardware)',
          mobile: '9724098765',
          whatsapp: '9724098765',
          email: 'karan@mehtahardware.demo',
          address: '48, GIDC Industrial Road, Makarpura',
          city: 'Vadodara',
          state: 'Gujarat',
          pincode: '390010',
          type: 'Dealer',
          registrationDate: '2026-11-01',
          status: 'Active',
          notes: []
        }
      ],

      quotations: [
        {
          id: 'QT-2026-001',
          quotationNumber: 'QT-2026-001',
          customerId: 'CUST-0001',
          date: '2026-10-08',
          validUntil: '2026-10-23',
          status: 'Converted to Invoice',
          invoiceId: 'INV-2026-001',
          items: [
            {
              id: 'QI-1',
              productId: 'PRD-G02',
              category: 'Glass Products',
              name: 'Toughened Glass 8mm',
              description: '8mm Clear Toughened Safety Glass with Pencil Polish',
              thickness: '8mm',
              width: 6,
              height: 4,
              length: 0,
              unit: 'Feet',
              quantity: 4,
              measureQty: 96, // 6*4*4 = 96 sq. ft.
              measureUnit: 'sq. ft.',
              autoPrice: 180,
              unitPrice: 180,
              isOverridden: false,
              total: 17280
            },
            {
              id: 'QI-2',
              productId: 'PRD-A01',
              category: 'Aluminium Sections',
              name: 'Aluminium Sliding Section',
              description: '2-Track Charcoal Anodized Aluminium Sliding Frame',
              thickness: '1.5mm Wall (2-Track)',
              width: 0,
              height: 0,
              length: 12,
              unit: 'Feet',
              quantity: 4,
              measureQty: 48, // 12*4 = 48 running ft.
              measureUnit: 'running ft.',
              autoPrice: 180,
              unitPrice: 180,
              isOverridden: false,
              total: 8640
            }
          ],
          labourCharges: 1800,
          installationCharges: 2200,
          transportationCharges: 950,
          otherCharges: 0,
          discount: 1000,
          gstPercent: 18
        },
        {
          id: 'QT-2026-002',
          quotationNumber: 'QT-2026-002',
          customerId: 'CUST-0002',
          date: '2026-11-15',
          validUntil: '2026-11-30',
          status: 'Sent',
          invoiceId: null,
          items: [
            {
              id: 'QI-3',
              productId: 'PRD-G02',
              category: 'Glass Products',
              name: 'Toughened Glass 8mm',
              description: '10mm Toughened Partition Glass for Conference Bays',
              thickness: '10mm',
              width: 8,
              height: 4,
              length: 0,
              unit: 'Feet',
              quantity: 6,
              measureQty: 192,
              measureUnit: 'sq. ft.',
              autoPrice: 220,
              unitPrice: 210,
              isOverridden: true,
              total: 40320
            },
            {
              id: 'QI-4',
              productId: 'PRD-A02',
              category: 'Aluminium Sections',
              name: 'Aluminium Frame Section',
              description: '45mm Slim Charcoal Partition Frame',
              thickness: '45mm Slim Frame',
              width: 0,
              height: 0,
              length: 10,
              unit: 'Feet',
              quantity: 8,
              measureQty: 80,
              measureUnit: 'running ft.',
              autoPrice: 150,
              unitPrice: 150,
              isOverridden: false,
              total: 12000
            }
          ],
          labourCharges: 3500,
          installationCharges: 4500,
          transportationCharges: 1500,
          otherCharges: 500,
          discount: 2000,
          gstPercent: 18
        },
        {
          id: 'QT-2026-003',
          quotationNumber: 'QT-2026-003',
          customerId: 'CUST-0003',
          date: '2026-12-06',
          validUntil: '2026-12-21',
          status: 'Draft',
          invoiceId: null,
          items: [
            {
              id: 'QI-5',
              productId: 'PRD-G05',
              category: 'Glass Products',
              name: 'Reflective Glass 6mm',
              description: '6mm Cool Blue Solar Reflective Facade Panels',
              thickness: '6mm',
              width: 5,
              height: 4,
              length: 0,
              unit: 'Feet',
              quantity: 5,
              measureQty: 100,
              measureUnit: 'sq. ft.',
              autoPrice: 165,
              unitPrice: 165,
              isOverridden: false,
              total: 16500
            }
          ],
          labourCharges: 1500,
          installationCharges: 1800,
          transportationCharges: 800,
          otherCharges: 0,
          discount: 0,
          gstPercent: 18
        }
      ],

      invoices: [
        {
          id: 'INV-2026-001',
          invoiceNumber: 'INV-2026-001',
          quotationId: 'QT-2026-001',
          customerId: 'CUST-0001',
          date: '2026-10-10',
          items: [
            {
              id: 'II-1',
              productId: 'PRD-G02',
              category: 'Glass Products',
              name: 'Toughened Glass 8mm',
              description: '8mm Clear Toughened Safety Glass with Pencil Polish',
              thickness: '8mm',
              width: 6,
              height: 4,
              length: 0,
              unit: 'Feet',
              quantity: 4,
              measureQty: 96,
              measureUnit: 'sq. ft.',
              autoPrice: 180,
              unitPrice: 180,
              isOverridden: false,
              total: 17280
            },
            {
              id: 'II-2',
              productId: 'PRD-A01',
              category: 'Aluminium Sections',
              name: 'Aluminium Sliding Section',
              description: '2-Track Charcoal Anodized Aluminium Sliding Frame',
              thickness: '1.5mm Wall (2-Track)',
              width: 0,
              height: 0,
              length: 12,
              unit: 'Feet',
              quantity: 4,
              measureQty: 48,
              measureUnit: 'running ft.',
              autoPrice: 180,
              unitPrice: 180,
              isOverridden: false,
              total: 8640
            }
          ],
          labourCharges: 1800,
          installationCharges: 2200,
          transportationCharges: 950,
          otherCharges: 0,
          discount: 1000,
          gstPercent: 18
        },
        {
          id: 'INV-2026-002',
          invoiceNumber: 'INV-2026-002',
          quotationId: null,
          customerId: 'CUST-0002',
          date: '2026-09-20',
          items: [
            {
              id: 'II-3',
              productId: 'PRD-G03',
              category: 'Glass Products',
              name: 'Frosted Glass 5mm',
              description: '5mm Satin Acid-Etched Privacy Partition Panels',
              thickness: '5mm',
              width: 7,
              height: 3,
              length: 0,
              unit: 'Feet',
              quantity: 10,
              measureQty: 210,
              measureUnit: 'sq. ft.',
              autoPrice: 130,
              unitPrice: 130,
              isOverridden: false,
              total: 27300
            }
          ],
          labourCharges: 2500,
          installationCharges: 3000,
          transportationCharges: 1000,
          otherCharges: 0,
          discount: 1500,
          gstPercent: 18
        }
      ],

      payments: [
        {
          id: 'PAY-1001',
          invoiceId: 'INV-2026-001',
          customerId: 'CUST-0001',
          amount: 20000,
          method: 'UPI',
          date: '2026-10-10',
          reference: 'UPI/62839104421',
          note: 'Advance 60% payment upon confirmation'
        },
        {
          id: 'PAY-1002',
          invoiceId: 'INV-2026-002',
          customerId: 'CUST-0002',
          amount: 38114,
          method: 'Bank Transfer',
          date: '2026-09-25',
          reference: 'NEFT/HDFC990124',
          note: 'Full and final settlement'
        }
      ],

      enquiries: [
        {
          id: 'ENQ-01',
          name: 'Sanjay Joshi',
          mobile: '9824011223',
          email: 'sanjay.j@example.demo',
          subject: 'Office Glass Partition Estimate',
          message: 'Looking for 10mm toughened glass partition for 1,200 sq ft office in Navrangpura.',
          date: '2026-12-14'
        }
      ]
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw);
      }
    } catch (e) {
      // Ignore storage read errors in restricted browsers
    }
    const fresh = getInitialState();
    saveState(fresh);
    return fresh;
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore quota errors on large local image uploads
    }
  }

  function resetState() {
    const fresh = getInitialState();
    saveState(fresh);
    return fresh;
  }

  // Calculation helpers shared across Calculators, Quotations, Invoices, CRM
  function computeDocumentTotals(doc) {
    const items = doc.items || [];
    const productSubtotal = items.reduce((sum, it) => sum + Number(it.total || 0), 0);
    const labour = Number(doc.labourCharges || 0);
    const installation = Number(doc.installationCharges || 0);
    const transport = Number(doc.transportationCharges || 0);
    const other = Number(doc.otherCharges || 0);
    const discount = Number(doc.discount || 0);
    const taxableBase = Math.max(0, productSubtotal + labour + installation + transport + other - discount);
    const gstPercent = Number(doc.gstPercent || 0);
    const gstAmount = Math.round((taxableBase * gstPercent) / 100);
    const grandTotal = Math.round(taxableBase + gstAmount);

    return {
      productSubtotal,
      labour,
      installation,
      transport,
      other,
      discount,
      taxableBase,
      gstPercent,
      gstAmount,
      grandTotal
    };
  }

  function getInvoicePaymentSummary(state, invoice) {
    const totals = computeDocumentTotals(invoice);
    const paid = state.payments
      .filter((p) => p.invoiceId === invoice.id)
      .reduce((sum, p) => sum + Number(p.amount || 0), 0);
    const balance = Math.max(0, totals.grandTotal - paid);
    let status = 'Unpaid';
    if (paid >= totals.grandTotal && totals.grandTotal > 0) status = 'Paid';
    else if (paid > 0) status = 'Partially Paid';

    return {
      grandTotal: totals.grandTotal,
      paidAmount: paid,
      balance,
      status
    };
  }

  function getCustomerStats(state, customerId) {
    const quotes = state.quotations.filter((q) => q.customerId === customerId);
    const invoices = state.invoices.filter((i) => i.customerId === customerId);
    const projects = state.projects.filter((p) => p.customerId === customerId);
    const payments = state.payments.filter((p) => p.customerId === customerId);

    let totalBusinessValue = 0;
    let totalPaid = 0;
    let outstanding = 0;

    invoices.forEach((inv) => {
      const s = getInvoicePaymentSummary(state, inv);
      totalBusinessValue += s.grandTotal;
      totalPaid += s.paidAmount;
      outstanding += s.balance;
    });

    const dates = [
      ...quotes.map((q) => q.date),
      ...invoices.map((i) => i.date),
      ...payments.map((p) => p.date)
    ].sort();

    return {
      totalQuotations: quotes.length,
      totalInvoices: invoices.length,
      completedProjects: projects.filter((p) => p.status === 'Completed').length,
      pendingProjects: projects.filter((p) => p.status !== 'Completed').length,
      totalBusinessValue,
      totalPaid,
      outstandingBalance: outstanding,
      lastTransactionDate: dates.length ? dates[dates.length - 1] : '—'
    };
  }

  function formatINR(num) {
    const n = Number(num || 0);
    return '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 2 });
  }

  function numberToWordsINR(num) {
    const n = Math.round(Number(num || 0));
    if (n === 0) return 'Zero Rupees Only';
    const a = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
      'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
    const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

    function twoDigits(v) {
      if (v < 20) return a[v];
      return b[Math.floor(v / 10)] + (v % 10 ? ' ' + a[v % 10] : '');
    }

    function convert(v) {
      if (v === 0) return '';
      if (v < 100) return twoDigits(v);
      if (v < 1000) return a[Math.floor(v / 100)] + ' Hundred' + (v % 100 ? ' ' + convert(v % 100) : '');
      if (v < 100000) return convert(Math.floor(v / 1000)) + ' Thousand' + (v % 1000 ? ' ' + convert(v % 1000) : '');
      if (v < 10000000) return convert(Math.floor(v / 100000)) + ' Lakh' + (v % 100000 ? ' ' + convert(v % 100000) : '');
      return convert(Math.floor(v / 10000000)) + ' Crore' + (v % 10000000 ? ' ' + convert(v % 10000000) : '');
    }

    return convert(n).trim() + ' Rupees Only';
  }

  global.ApexData = {
    IMG,
    loadState,
    saveState,
    resetState,
    computeDocumentTotals,
    getInvoicePaymentSummary,
    getCustomerStats,
    formatINR,
    numberToWordsINR
  };
})(window);
