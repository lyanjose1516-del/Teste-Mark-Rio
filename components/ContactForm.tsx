import React, { useState } from 'react';
import { CONTACT_INFO } from '../constants';
import { Send } from 'lucide-react';

interface ContactFormProps {
  content: any;
  lang: 'pt' | 'en';
}

export const ContactForm: React.FC<ContactFormProps> = ({ content, lang }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    type: content.typeOptions[0],
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Construct message based on language and form data
    const header = content.whatsappMessage;
    const labels = {
      name: lang === 'pt' ? 'Nome' : 'Name',
      email: 'Email',
      phone: lang === 'pt' ? 'Telefone' : 'Phone',
      type: lang === 'pt' ? 'Tipo de Evento' : 'Event Type',
      msg: lang === 'pt' ? 'Mensagem' : 'Message'
    };

    const text = `${header}
    
${labels.name}: ${formData.name}
${labels.email}: ${formData.email}
${labels.phone}: ${formData.phone}
${labels.type}: ${formData.type}
${labels.msg}: ${formData.message}`;

    const encodedText = encodeURIComponent(text);
    const url = `https://api.whatsapp.com/send?phone=${CONTACT_INFO.whatsapp}&text=${encodedText}`;
    
    window.open(url, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6 w-full max-w-lg mx-auto bg-brand-navy/50 p-6 md:p-8 rounded-2xl border border-brand-gold/30 shadow-2xl backdrop-blur-sm">
      <div className="grid grid-cols-1 gap-4">
        <div>
          <label className="block text-brand-gold text-sm font-medium mb-1">{content.name}</label>
          <input
            required
            name="name"
            value={formData.name}
            onChange={handleChange}
            type="text"
            className="w-full bg-brand-navy border border-brand-gold/20 rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-gold focus:outline-none transition-all"
            placeholder={content.namePlace}
          />
        </div>
        
        <div>
          <label className="block text-brand-gold text-sm font-medium mb-1">{content.email}</label>
          <input
            required
            name="email"
            value={formData.email}
            onChange={handleChange}
            type="email"
            className="w-full bg-brand-navy border border-brand-gold/20 rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-gold focus:outline-none transition-all"
            placeholder={content.emailPlace}
          />
        </div>

        <div>
          <label className="block text-brand-gold text-sm font-medium mb-1">{content.phone}</label>
          <input
            required
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            type="tel"
            className="w-full bg-brand-navy border border-brand-gold/20 rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-gold focus:outline-none transition-all"
            placeholder={content.phonePlace}
          />
        </div>

        <div>
          <label className="block text-brand-gold text-sm font-medium mb-1">{content.type}</label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="w-full bg-brand-navy border border-brand-gold/20 rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-gold focus:outline-none transition-all"
          >
            {content.typeOptions.map((opt: string) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-brand-gold text-sm font-medium mb-1">{content.message}</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={4}
            className="w-full bg-brand-navy border border-brand-gold/20 rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-gold focus:outline-none transition-all"
            placeholder={content.messagePlace}
          ></textarea>
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-brand-gold text-brand-navy font-bold py-4 rounded-lg uppercase tracking-wide hover:bg-white transition-colors duration-300 flex items-center justify-center gap-2"
      >
        <span>{content.submit}</span>
        <Send size={18} />
      </button>
    </form>
  );
};