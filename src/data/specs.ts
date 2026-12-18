export interface SpecSection {
  heading: string;
  items: string[];
}

export interface SpecsPageData {
  title: string;
  banner: string;
  sections: SpecSection[];
}

export const specsData: SpecsPageData = {
  title: 'Miki’s PC & Setup',
  banner: '/images/setup-banner.jpg',
  sections: [
    {
      heading: 'PC',
      items: [
        'CPU: AMD Ryzen 7 7800X3D',
        'GPU: Asus Dual Geforce RTX 5070 12GB',
        'Mobo: Asus TUF Gaming B650EM-E WiFi',
        'RAM: Klevv Bolt V 2x16 6000 cl28',
        'SSD1: XPG S70 1TB',
        'SSD2: Adata Legend 900 2TB',
        'PSU: Phanteks AMP GH 750 Gold',
        'CPU Cooler: Arctic LF III Pro 240',
        'Fan Case: Front Intake (Arctic P14 Pro PST x2), Bottom Intake (Arctic P12 Pro PST x2), Rear Exhaust (Arctic P12 Pro PST x1)',
        'Case: NZXT H3 Flow',
      ],
    },
    {
      heading: 'Setup',
      items: [
        'Main Monitor: LG Ultragear G6 1440p 200hz',
        '2nd Monitor: Philips 24e2fe 1080p 75hz',
        'Keyboard: Weikav Lucky65 v3, Switch (HMX Xinhai), Stabilizer (TX AP Plate Mount), Keycaps (FBB Super Black)',
        'Keyboard2: Everglide AE68 Pro Hall Effect',
        'Keyboard3: Yunzii RT75 Pro Hall Effect, Switch (Gateron Jade Pro Magnetic), Keycaps (PressPlay Shibuya)',
        'Mouse: Keychron M6 3311 1K',
        'Mouse2: Scyrox V8 3950 8K',
        'Webcam: Logitech C922 Pro',
        'Mic: Fifine Profile 3',
        'Mic Arm: MYNK Pulse Low Profile',
        'Speaker: Edifier M60',
        'IEM: Inawaken Dawn MS, Cable (KBEAR P34), Eartips (Infiter IE45 Pro)',
        'IEM2: EPZ G10 DSP x Phoebe Wuthering Waves',
        'Desktop DAC AMP: Ifi Uno',
        'Dongle DAC: Fiio Snowsky Melody',
        'Stream Deck: PressPlay Shortcut Macropad',
        'USB Hub: TP-Link UH700',
        'Deskmat: Pulsar Parabrake XXL',
        'Lightbar: Kanata+',
        'Lighting: Vijim VL81',
      ],
    },
  ],
};
