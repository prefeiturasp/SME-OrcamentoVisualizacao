// Exportação moderna nativa (ES Modules)
export const configs = {
  duration: 500,
  opacityHigh: 1,
  opacityMed: 0.8,
  opacityMedLow: 0.5,
  opacityLow: 0.15,
  opacityOff: 0
};

// Exportação padrão para garantir que qualquer import genérico funcione
export default {
  configs
};