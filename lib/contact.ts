export const contactEmail = "predicdt@gmail.com";
export const whatsappNumber = "5519998119819";
export const whatsappDisplay = "(19) 99811-9819";

const whatsappMessage = encodeURIComponent(
  "Olá! Gostaria de conhecer o PredictDT e solicitar uma demonstração.",
);

export const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
