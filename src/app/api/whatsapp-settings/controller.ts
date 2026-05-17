/*
|-----------------------------------------
| setting up WhatsApp Settings Controller
|-----------------------------------------
*/

import WhatsAppSettings, { IWhatsAppSettings } from './model';

export const getWhatsAppSettings = async (): Promise<IWhatsAppSettings> => {
  let settings = await WhatsAppSettings.findOne();
  if (!settings) {
    settings = await WhatsAppSettings.create({});
  }
  return settings;
};

export const updateWhatsAppSettings = async (data: Partial<IWhatsAppSettings>): Promise<IWhatsAppSettings> => {
  const settings = await WhatsAppSettings.findOneAndUpdate({}, data, {
    new: true,
    upsert: true,
    runValidators: true,
  });
  return settings;
};
