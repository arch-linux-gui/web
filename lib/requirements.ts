// System requirements for ALG, shared by the downloads page
// (app/downloads/Requirements.tsx) and the home page (components/gallery.tsx).

export interface RequirementTier {
  cpuCores: number;
  ram: string;
  storage: string;
  gpu: string;
  network: string;
}

export const cpuArch = "64-bit x86_64 (Intel/AMD)";

export const requirements: { minimum: RequirementTier; recommended: RequirementTier } = {
  minimum: {
    cpuCores: 2,
    ram: "2 GB",
    storage: "10 GB",
    gpu: "Any GPU/IGP with OpenGL 3.3+ support",
    network: "Basic WPA/WPA2 compatible Wi-Fi card or wired Ethernet",
  },
  recommended: {
    cpuCores: 4,
    ram: "4-8 GB",
    storage: "50 GB",
    gpu: "Any GPU/IGP with OpenGL 3.3+ support",
    network: "Wi-Fi and Ethernet",
  },
};
