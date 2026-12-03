import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageSquare,
  User,
  AlertCircle,
  CheckCircle,
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';
import { Tilt3DCard, Reveal3D } from './Tilt3DCard';

// Public client-side Web3Forms access key tied to portfolio owner's inbox
const DEFAULT_WEB3FORMS_KEY = '1094a273-eef4-4503-8a24-88c76544260b';

export default function Contact() {
  const { email, phone, location, github, linkedin } = portfolioData.personal;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState({
    type: '',
    message: '',
  });

  const [lastSubmitted, setLastSubmitted] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const sendViaWeb3Forms = async (accessKey, payload) => {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        from_name: 'Portfolio Contact Notification',
        subject: `[Portfolio Inquiry] ${payload.subject} — from ${payload.name}`,
        name: payload.name,
        email: payload.email,
        replyto: payload.email,
        Visitor_Name: payload.name,
        Visitor_Email: payload.email,
        Inquiry_Subject: payload.subject,
        Submitted_At: payload.submittedAt,
        message: `New Portfolio Contact Form Submission\n\nName: ${payload.name}\nEmail: ${payload.email}\nSubject: ${payload.subject}\nSubmitted At: ${payload.submittedAt}\n\nMessage:\n${payload.message}`,
      }),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || 'Web3Forms failed to send.');
    }
    return 'web3forms';
  };

  const sendViaFormSubmit = async (targetEmail, payload) => {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: `[Portfolio Inquiry] ${payload.subject} — from ${payload.name}`,
        _replyto: payload.email,
        _template: 'table',
        name: payload.name,
        email: payload.email,
        subject: payload.subject,
        submitted_at: payload.submittedAt,
        message: payload.message,
      }),
    });
    const data = await res.json();
    if (!res.ok || data.success === 'false' || data.success === false) {
      throw new Error(data.message || 'FormSubmit failed to send.');
    }
    return 'formsubmit';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmed = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
      submittedAt: new Date().toLocaleString(),
    };

    if (!trimmed.name || !trimmed.email || !trimmed.subject || !trimmed.message) {
      setStatus({
        type: 'error',
        message: 'All fields are required. Please check your inputs.',
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmed.email)) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({
      type: 'loading',
      message: 'Sending email notification with your message details...',
    });

    const envWeb3Key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    const web3formsKey =
      envWeb3Key && envWeb3Key !== 'your_web3forms_access_key_here' && envWeb3Key.trim() !== ''
        ? envWeb3Key.trim()
        : DEFAULT_WEB3FORMS_KEY;

    const telegramBotToken = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
    const telegramChatId = import.meta.env.VITE_TELEGRAM_CHAT_ID;
    const ntfyTopic = import.meta.env.VITE_NTFY_TOPIC;

    const isTelegramConfigured =
      telegramBotToken &&
      telegramChatId &&
      telegramBotToken !== 'your_telegram_bot_token_here' &&
      telegramChatId !== 'your_telegram_chat_id_here' &&
      telegramBotToken.trim() !== '' &&
      telegramChatId.trim() !== '';

    const isNtfyConfigured =
      ntfyTopic && ntfyTopic !== 'your_ntfy_topic_here' && ntfyTopic.trim() !== '';

    let emailDelivered = false;

    try {
      await sendViaWeb3Forms(web3formsKey, trimmed);
      emailDelivered = true;
    } catch (web3Err) {
      console.warn('Web3Forms failed, trying backup email relay:', web3Err);
      try {
        await sendViaFormSubmit(email, trimmed);
        emailDelivered = true;
      } catch (fallbackErr) {
        console.warn('FormSubmit backup failed:', fallbackErr);
      }
    }

    const optionalTasks = [];
    if (isTelegramConfigured) {
      const telegramText =
        `New Contact Form Submission\n\n` +
        `Name: ${trimmed.name}\n` +
        `Email: ${trimmed.email}\n` +
        `Subject: ${trimmed.subject}\n\n` +
        `Message:\n${trimmed.message}`;
      optionalTasks.push(
        fetch(`https://api.telegram.org/bot${telegramBotToken}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: telegramChatId,
            text: telegramText,
          }),
        })
      );
    }

    if (isNtfyConfigured) {
      optionalTasks.push(
        fetch(`https://ntfy.sh/${ntfyTopic}`, {
          method: 'POST',
          headers: {
            Title: `Portfolio Contact: ${trimmed.subject}`,
            Tags: 'incoming_envelope,speech_balloon',
            Click: `mailto:${trimmed.email}`,
          },
          body: `From: ${trimmed.name} <${trimmed.email}>\n\nMessage:\n${trimmed.message}`,
        })
      );
    }

    if (optionalTasks.length > 0) {
      await Promise.allSettled(optionalTasks);
    }

    if (emailDelivered) {
      setLastSubmitted(trimmed);
      setStatus({
        type: 'success',
        message: `Thank you, ${trimmed.name}! Email notification with your details has been sent to ${email}.`,
      });
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    } else {
      const mailtoSubject = encodeURIComponent(`[Portfolio Inquiry] ${trimmed.subject}`);
      const mailtoBody = encodeURIComponent(
        `Name: ${trimmed.name}\nEmail: ${trimmed.email}\n\nMessage:\n${trimmed.message}`
      );
      window.location.href = `mailto:${email}?subject=${mailtoSubject}&body=${mailtoBody}`;
      setStatus({
        type: 'error',
        message:
          'Direct email service was unreachable. Opening your default mail client to complete sending.',
      });
    }

    setIsSubmitting(false);
  };

  return (
    <section
      id="contact"
      className="py-20 border-t border-slate-900/60 light:border-slate-200/60 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Section Header */}
        <Reveal3D className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs text-accentTeal tracking-widest uppercase font-semibold mb-2 block">
            Get in Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white light:text-slate-950 tracking-tight">
            Contact{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accentIndigo to-accentCyan">
              Me
            </span>
          </h2>
          <div className="w-12 h-1 bg-accentTeal mx-auto mt-4 rounded-full" />
        </Reveal3D>

        {/* Balanced Two-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 text-left items-start">
          {/* Left Column: Contact Information & Professional Links */}
          <div className="md:col-span-5 lg:col-span-5 min-w-0">
            <Reveal3D direction="left" className="space-y-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white light:text-slate-900 leading-snug">
                  Let's collaborate on your next project
                </h3>
                <p className="text-sm sm:text-base text-slate-400 light:text-slate-600 leading-relaxed mt-3">
                  I am available for full-time job opportunities, remote engagements, and technical
                  discussions. Drop me a line!
                </p>
              </div>

              {/* 3D Info Cards */}
              <div className="space-y-4 pt-2">
                <Tilt3DCard
                  maxTilt={7}
                  className="group flex items-center gap-4 p-4 rounded-xl border border-slate-800/80 bg-slate-950/60 hover:border-accentTeal/40 transition-colors duration-150 light:bg-slate-50 light:border-slate-200/80"
                >
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-accentTeal flex-shrink-0 light:bg-white light:border-slate-200">
                    <Mail size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="block font-mono text-[10px] text-slate-500 uppercase tracking-widest font-semibold">
                      Email
                    </span>
                    <a
                      href={`mailto:${email}`}
                      className="block text-sm sm:text-base font-semibold text-slate-200 hover:text-accentTeal transition-colors break-all light:text-slate-800"
                    >
                      {email}
                    </a>
                  </div>
                </Tilt3DCard>

                <Tilt3DCard
                  maxTilt={7}
                  className="group flex items-center gap-4 p-4 rounded-xl border border-slate-800/80 bg-slate-950/60 hover:border-accentIndigo/40 transition-colors duration-150 light:bg-slate-50 light:border-slate-200/80"
                >
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-accentIndigo flex-shrink-0 light:bg-white light:border-slate-200">
                    <Phone size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="block font-mono text-[10px] text-slate-500 uppercase tracking-widest font-semibold">
                      Phone
                    </span>
                    <a
                      href={`tel:${phone}`}
                      className="block text-sm sm:text-base font-semibold text-slate-200 hover:text-accentIndigo transition-colors light:text-slate-800"
                    >
                      {phone}
                    </a>
                  </div>
                </Tilt3DCard>

                <Tilt3DCard
                  maxTilt={7}
                  className="group flex items-center gap-4 p-4 rounded-xl border border-slate-800/80 bg-slate-950/60 hover:border-accentCyan/40 transition-colors duration-150 light:bg-slate-50 light:border-slate-200/80"
                >
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-accentCyan flex-shrink-0 light:bg-white light:border-slate-200">
                    <MapPin size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="block font-mono text-[10px] text-slate-500 uppercase tracking-widest font-semibold">
                      Location
                    </span>
                    <span className="block text-sm sm:text-base font-semibold text-slate-200 light:text-slate-800">
                      {location}
                    </span>
                  </div>
                </Tilt3DCard>
              </div>

              {/* Professional Links */}
              <div className="pt-2">
                <span className="block font-mono text-[10px] text-slate-500 uppercase tracking-widest font-semibold mb-3">
                  Professional Profiles
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-950/70 border border-slate-800 text-xs font-medium text-slate-300 hover:text-white hover:border-accentTeal/50 transition-colors light:bg-white light:border-slate-200 light:text-slate-700"
                  >
                    <FaGithub size={15} className="text-accentTeal" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-950/70 border border-slate-800 text-xs font-medium text-slate-300 hover:text-white hover:border-accentIndigo/50 transition-colors light:bg-white light:border-slate-200 light:text-slate-700"
                  >
                    <FaLinkedin size={15} className="text-accentIndigo" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </Reveal3D>
          </div>

          {/* Right Column: Contact Form */}
          <div className="md:col-span-7 lg:col-span-7 min-w-0">
            <Reveal3D direction="right" delay={0.08}>
              <Tilt3DCard
                maxTilt={4}
                glare={false}
                className="p-6 sm:p-8 rounded-2xl border border-slate-800/85 bg-slate-950/65 backdrop-blur-xl shadow-2xl light:bg-white light:border-slate-200"
              >
                <form onSubmit={handleSubmit} className="space-y-5 w-full">
                  <h4 className="text-lg font-bold text-white light:text-slate-900">
                    Send Message
                  </h4>

                  {/* Status Alert */}
                  {status.type && (
                    <div
                      className={`flex items-start p-3.5 rounded-lg border text-xs sm:text-sm font-sans ${
                        status.type === 'success'
                          ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                          : status.type === 'loading'
                          ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
                          : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
                      }`}
                    >
                      {status.type === 'success' ? (
                        <CheckCircle size={16} className="mr-2.5 mt-0.5 flex-shrink-0" />
                      ) : status.type === 'loading' ? (
                        <div className="mr-2.5 mt-0.5 w-4 h-4 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin flex-shrink-0" />
                      ) : (
                        <AlertCircle size={16} className="mr-2.5 mt-0.5 flex-shrink-0" />
                      )}
                      <span>{status.message}</span>
                    </div>
                  )}

                  {/* Submitted Details Summary Receipt */}
                  {lastSubmitted && status.type === 'success' && (
                    <div className="p-3.5 rounded-xl bg-slate-900/70 border border-emerald-500/20 text-xs text-slate-300 space-y-1 light:bg-emerald-50 light:border-emerald-200 light:text-slate-700">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400 font-semibold block">
                        Email Notification Summary
                      </span>
                      <p>
                        <strong className="text-white light:text-slate-900">From:</strong>{' '}
                        {lastSubmitted.name} ({lastSubmitted.email})
                      </p>
                      <p>
                        <strong className="text-white light:text-slate-900">Subject:</strong>{' '}
                        {lastSubmitted.subject}
                      </p>
                      <p className="line-clamp-2">
                        <strong className="text-white light:text-slate-900">Message:</strong>{' '}
                        {lastSubmitted.message}
                      </p>
                    </div>
                  )}

                  {/* Name & Email Grid Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2 min-w-0">
                      <label
                        htmlFor="name"
                        className="font-mono text-[11px] text-slate-400 uppercase tracking-wider font-semibold flex items-center"
                      >
                        <User size={12} className="mr-1.5 flex-shrink-0 text-accentTeal" />
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        className="w-full text-sm px-4 py-3 rounded-lg border border-slate-800 bg-slate-950/75 focus:border-accentTeal focus:ring-1 focus:ring-accentTeal/40 focus:outline-none text-white placeholder-slate-500 light:bg-slate-50 light:border-slate-200 light:text-slate-900 light:placeholder-slate-400"
                      />
                    </div>

                    <div className="space-y-2 min-w-0">
                      <label
                        htmlFor="email"
                        className="font-mono text-[11px] text-slate-400 uppercase tracking-wider font-semibold flex items-center"
                      >
                        <Mail size={12} className="mr-1.5 flex-shrink-0 text-accentTeal" />
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@domain.com"
                        className="w-full text-sm px-4 py-3 rounded-lg border border-slate-800 bg-slate-950/75 focus:border-accentTeal focus:ring-1 focus:ring-accentTeal/40 focus:outline-none text-white placeholder-slate-500 light:bg-slate-50 light:border-slate-200 light:text-slate-900 light:placeholder-slate-400"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-2">
                    <label
                      htmlFor="subject"
                      className="font-mono text-[11px] text-slate-400 uppercase tracking-wider font-semibold flex items-center"
                    >
                      <MessageSquare size={12} className="mr-1.5 flex-shrink-0 text-accentTeal" />
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Opportunity / Collaboration Request"
                      className="w-full text-sm px-4 py-3 rounded-lg border border-slate-800 bg-slate-950/75 focus:border-accentTeal focus:ring-1 focus:ring-accentTeal/40 focus:outline-none text-white placeholder-slate-500 light:bg-slate-50 light:border-slate-200 light:text-slate-900 light:placeholder-slate-400"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label
                      htmlFor="message"
                      className="font-mono text-[11px] text-slate-400 uppercase tracking-wider font-semibold flex items-center"
                    >
                      <MessageSquare size={12} className="mr-1.5 flex-shrink-0 text-accentTeal" />
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Write your message details..."
                      className="w-full text-sm px-4 py-3 rounded-lg border border-slate-800 bg-slate-950/75 focus:border-accentTeal focus:ring-1 focus:ring-accentTeal/40 focus:outline-none text-white placeholder-slate-500 light:bg-slate-50 light:border-slate-200 light:text-slate-900 light:placeholder-slate-400 resize-y min-h-[130px]"
                    />
                  </div>

                  {/* Submit */}
                  <motion.button
                    whileHover={{ scale: 1.015, y: -1 }}
                    whileTap={{ scale: 0.985 }}
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full inline-flex items-center justify-center px-6 py-3.5 border border-transparent rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-accentIndigo to-cyan-600 hover:shadow-lg hover:shadow-indigo-500/25 transition-all duration-300 cursor-pointer ${
                      isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                    }`}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                    <Send size={15} className="ml-2" />
                  </motion.button>
                </form>
              </Tilt3DCard>
            </Reveal3D>
          </div>
        </div>
      </div>
    </section>
  );
}
