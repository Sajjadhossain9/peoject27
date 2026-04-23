import { useEffect, useState } from 'react';
import Chatbot from './Chatbot';
import { useApp } from '../context';

export default function FloatingActions() {
  const { lang } = useApp();
  const [showTop, setShowTop] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-3 items-end">
        {showTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-11 h-11 rounded-full wx-glass border border-slate-200 dark:border-slate-700 grid place-items-center shadow-lg hover:scale-105 transition"
            aria-label="Scroll to top"
          >
            ↑
          </button>
        )}
        <button
          onClick={() => setChatOpen(o => !o)}
          className="w-14 h-14 rounded-full wx-grad-bg text-white grid place-items-center shadow-xl hover:scale-105 transition wx-pulse-ring text-2xl"
          aria-label="Open chatbot"
        >
          {chatOpen ? '✕' : '💬'}
        </button>
        <a
          href="https://wa.me/8801791453443"
          target="_blank"
          rel="noreferrer"
          className="w-14 h-14 rounded-full bg-[#25D366] text-white grid place-items-center shadow-xl hover:scale-105 transition text-2xl"
          aria-label="WhatsApp"
        >
          <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.04 0C5.42 0 .02 5.4.02 12.02c0 2.12.55 4.18 1.6 6L0 24l6.16-1.6a11.99 11.99 0 0 0 5.88 1.5h.01c6.62 0 12.02-5.4 12.02-12.02 0-3.21-1.25-6.23-3.55-8.4ZM12.05 21.4h-.01a9.4 9.4 0 0 1-4.78-1.31l-.34-.2-3.66.95.98-3.56-.22-.36a9.36 9.36 0 0 1-1.42-4.91c0-5.18 4.22-9.4 9.4-9.4 2.51 0 4.87.98 6.65 2.76a9.34 9.34 0 0 1 2.76 6.65c0 5.18-4.22 9.4-9.4 9.4Zm5.4-7.04c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.66.15-.2.3-.76.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.46-.88-.78-1.47-1.74-1.65-2.04-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.66-1.6-.9-2.18-.24-.58-.49-.5-.66-.5l-.56-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.75-.71 2-1.4.25-.69.25-1.28.17-1.4-.07-.12-.27-.2-.57-.35Z"/></svg>
        </a>
      </div>

      {chatOpen && <Chatbot onClose={() => setChatOpen(false)} />}

      {/* Sticky mobile CTA */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 wx-glass border-t border-slate-200 dark:border-slate-800 p-3 flex gap-2">
        <a href="tel:01791453443" className="flex-1 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-center text-sm font-semibold">
          📞 {lang === 'bn' ? 'কল করুন' : 'Call Us'}
        </a>
        <a href="#/contact" className="flex-1 py-2.5 rounded-lg wx-grad-bg text-white text-center text-sm font-semibold">
          {lang === 'bn' ? 'কোটেশন নিন' : 'Get a Quote'}
        </a>
      </div>
    </>
  );
}
