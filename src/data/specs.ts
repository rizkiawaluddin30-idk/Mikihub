export type SpecIconName =
  | 'cpu'
  | 'gpu'
  | 'mobo'
  | 'ram'
  | 'ssd'
  | 'psu'
  | 'cooler'
  | 'fan'
  | 'case'
  | 'monitor'
  | 'keyboard'
  | 'mouse'
  | 'webcam'
  | 'mic'
  | 'mic-arm'
  | 'speaker'
  | 'iem'
  | 'dac'
  | 'dongle'
  | 'stream-deck'
  | 'usb-hub'
  | 'deskmat'
  | 'lightbar'
  | 'lighting';

export interface SpecItem {
  label: string;
  icon: SpecIconName;
}

export interface SpecSection {
  heading: string;
  items: SpecItem[];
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
        { label: 'CPU: AMD Ryzen 7 7800X3D', icon: 'cpu' },
        { label: 'GPU: Asus Dual Geforce RTX 5070 12GB', icon: 'gpu' },
        { label: 'Mobo: Asus TUF Gaming B650EM-E WiFi', icon: 'mobo' },
        { label: 'RAM: Klevv Bolt V 2x16 6000 cl28', icon: 'ram' },
        { label: 'SSD1: XPG S70 1TB', icon: 'ssd' },
        { label: 'SSD2: Adata Legend 900 2TB', icon: 'ssd' },
        { label: 'PSU: Phanteks AMP GH 750 Gold', icon: 'psu' },
        { label: 'CPU Cooler: Arctic LF III Pro 240', icon: 'cooler' },
        {
          label:
            'Fan Case: Front Intake (Arctic P14 Pro PST x2), Bottom Intake (Arctic P12 Pro PST x2), Rear Exhaust (Arctic P12 Pro PST x1)',
          icon: 'fan',
        },
        { label: 'Case: NZXT H3 Flow', icon: 'case' },
      ],
    },
    {
      heading: 'Setup',
      items: [
        { label: 'Main Monitor: LG Ultragear G6 1440p 200hz', icon: 'monitor' },
        { label: '2nd Monitor: Philips 24e2fe 1080p 75hz', icon: 'monitor' },
        {
          label:
            'Keyboard: Weikav Lucky65 v3, Switch (HMX Xinhai), Stabilizer (TX AP Plate Mount), Keycaps (FBB Super Black)',
          icon: 'keyboard',
        },
        { label: 'Keyboard2: Everglide AE68 Pro Hall Effect', icon: 'keyboard' },
        {
          label:
            'Keyboard3: Yunzii RT75 Pro Hall Effect, Switch (Gateron Jade Pro Magnetic), Keycaps (PressPlay Shibuya)',
          icon: 'keyboard',
        },
        { label: 'Mouse: Keychron M6 3311 1K', icon: 'mouse' },
        { label: 'Mouse2: Scyrox V8 3950 8K', icon: 'mouse' },
        { label: 'Webcam: Logitech C922 Pro', icon: 'webcam' },
        { label: 'Mic: Fifine Profile 3', icon: 'mic' },
        { label: 'Mic Arm: MYNK Pulse Low Profile', icon: 'mic-arm' },
        { label: 'Speaker: Edifier M60', icon: 'speaker' },
        {
          label: 'IEM: Inawaken Dawn MS, Cable (KBEAR P34), Eartips (Infiter IE45 Pro)',
          icon: 'iem',
        },
        { label: 'IEM2: EPZ G10 DSP x Phoebe Wuthering Waves', icon: 'iem' },
        { label: 'Desktop DAC AMP: Ifi Uno', icon: 'dac' },
        { label: 'Dongle DAC: Fiio Snowsky Melody', icon: 'dongle' },
        { label: 'Stream Deck: PressPlay Shortcut Macropad', icon: 'stream-deck' },
        { label: 'USB Hub: TP-Link UH700', icon: 'usb-hub' },
        { label: 'Deskmat: Pulsar Parabrake XXL', icon: 'deskmat' },
        { label: 'Lightbar: Kanata+', icon: 'lightbar' },
        { label: 'Lighting: Vijim VL81', icon: 'lighting' },
      ],
    },
  ],
};
