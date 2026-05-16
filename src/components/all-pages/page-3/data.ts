import type { PageTemplateData, PageTemplateProps } from '../shared/page-types';

export type ISection3Data = PageTemplateData;
export type Section3Props = PageTemplateProps<ISection3Data>;

export const defaultDataPage3: ISection3Data = {
  pageUid: 'page-uid-3',
  pageName: 'Contact',
  eyebrow: 'Contact Us',
  title: 'Start a conversation and get a clear next step for your project.',
  subtitle:
    'This Contact page gives visitors multiple ways to reach the business, explains what information to send, and sets expectations for the response process.',
  primaryAction: 'Send Message',
  secondaryAction: 'Book A Call',
  sections: [
    {
      eyebrow: 'Reach Out',
      title: 'Contact options',
      description: 'Give visitors simple channels for starting a conversation without making them search through the page.',
      items: ['Email for project details', 'Phone or WhatsApp for quick questions', 'Contact form for structured inquiries'],
    },
    {
      eyebrow: 'Project Brief',
      title: 'What to include',
      description: 'Help prospects send useful details so the first reply can be specific and actionable.',
      items: ['Business name and website', 'Main goal for the project', 'Timeline, budget range, and must-have features'],
    },
    {
      eyebrow: 'Response',
      title: 'What happens next',
      description: 'Set a calm expectation for the contact workflow, from initial reply to consultation and proposal.',
      items: ['Review the message', 'Ask focused follow-up questions', 'Share a practical project direction'],
    },
    {
      eyebrow: 'Location',
      title: 'Available for remote work',
      description: 'Clarify availability for local and remote clients while keeping the page useful for visitors from any location.',
      items: ['Online meetings supported', 'Flexible project communication', 'Clear handover and documentation'],
    },
  ],
};
