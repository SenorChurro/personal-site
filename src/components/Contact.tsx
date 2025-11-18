import { useState } from 'react';
import { Mail, MapPin, Send, Terminal } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Message sent! I\'ll get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="max-w-xl">
      <div className="mb-8">
        <p className="text-slate-400 leading-relaxed mb-6">
          I'm always interested in discussing new projects, leadership opportunities,
          or collaborations in game development and web engineering.
        </p>

        <div className="inline-block border border-cyan-500/30 rounded-lg p-4 bg-slate-900/30 font-mono mb-6">
          <div className="flex items-center gap-2 text-cyan-400 mb-2">
            <Terminal size={16} />
            <span className="text-slate-500">Currently available for:</span>
          </div>
          <div className="space-y-1 text-slate-300 ml-6">
            <div className="flex items-start gap-2">
              <span className="text-emerald-400">✓</span>
              <span>Technical leadership roles</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-emerald-400">✓</span>
              <span>Consulting & architecture review</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-emerald-400">✓</span>
              <span>Speaking engagements</span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4 mb-8">
        <div className="flex items-start gap-4 p-4 rounded-lg border border-slate-800 bg-slate-900/30 hover:border-cyan-500/30 transition-colors">
          <div className="p-2 bg-cyan-500/10 rounded-lg">
            <Mail className="text-cyan-400" size={20} />
          </div>
          <div>
            <p className="text-slate-500 mb-1">Email</p>
            <a
              href="mailto:brian.parker@sturdygoggles.com"
              className="text-white hover:text-cyan-400 transition-colors"
            >
              brian.parker@sturdygoggles.com
            </a>
          </div>
        </div>

        <div className="flex items-start gap-4 p-4 rounded-lg border border-slate-800 bg-slate-900/30 hover:border-cyan-500/30 transition-colors">
          <div className="p-2 bg-cyan-500/10 rounded-lg">
            <MapPin className="text-cyan-400" size={20} />
          </div>
          <div>
            <p className="text-slate-500 mb-1">Location</p>
            <p className="text-white">Orange County, CA / Remote</p>
          </div>
        </div>
      </div>
      <div style={{ height: '50px' }}></div>
    </div>
  );
}
