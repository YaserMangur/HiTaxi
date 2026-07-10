export const HITAXI_VISUAL_IDENTITY_CORE = {
  version: "1.0",
  styleRules: [
    "Isometric perspective",
    "Premium soft clay material",
    "Scandinavian minimalism",
    "Soft studio lighting with diffused shadows",
    "Pure white background",
    "HiTaxi yellow (#FFCC00) brand color accents",
    "Rounded organic geometry",
    "Thin curved connection lines running between objects",
    "No fog, no high-contrast HDR, no film grain noise, crisp details",
  ],

  /**
   * یک متد کمکی برای الحاق خودکار موضوعات جدید به پرامپت مادر
   */
  generatePrompt(subject: string): string {
    return `3D isometric illustration of ${subject}, ${this.styleRules.join(
      ", "
    )}.`;
  },
};
