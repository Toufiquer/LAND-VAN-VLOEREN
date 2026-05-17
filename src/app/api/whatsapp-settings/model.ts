/*
|-----------------------------------------
| setting up WhatsApp Settings Model
|-----------------------------------------
*/

import mongoose, { Schema, Document, Model } from 'mongoose';

export type WhatsAppButtonPosition = 'bottom-right' | 'bottom-left';

export interface IWhatsAppSettings extends Document {
  isEnabled: boolean;
  phoneNumber: string;
  message: string;
  label: string;
  position: WhatsAppButtonPosition;
  bgColor: string;
  textColor: string;
}

const WhatsAppSettingsSchema = new Schema<IWhatsAppSettings>(
  {
    isEnabled: { type: Boolean, default: true },
    phoneNumber: { type: String, default: '31612345678' },
    message: { type: String, default: 'Hello, I want to know more about your flooring services.' },
    label: { type: String, default: 'WhatsApp' },
    position: { type: String, enum: ['bottom-right', 'bottom-left'], default: 'bottom-right' },
    bgColor: { type: String, default: '#25D366' },
    textColor: { type: String, default: '#FFFFFF' },
  },
  { timestamps: true },
);

const WhatsAppSettings: Model<IWhatsAppSettings> =
  mongoose.models.WhatsAppSettings || mongoose.model<IWhatsAppSettings>('WhatsAppSettings', WhatsAppSettingsSchema);

export default WhatsAppSettings;
