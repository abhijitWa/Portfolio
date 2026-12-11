'use client';

import { useEffect } from 'react';
import portfolioMarkup from './portfolio-content';

export default function PortfolioContent() {
  useEffect(() => {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const handleSubmit = async (event) => {
      event.preventDefault();
      const name = document.getElementById('senderName')?.value.trim();
      const email = document.getElementById('senderEmail')?.value.trim();
      const message = document.getElementById('senderMessage')?.value.trim();
      const status = document.getElementById('formStatus');
      const button = document.getElementById('submitBtn');

      if (!name || !email || !message) return;
      button.disabled = true;
      button.textContent = 'Sending...';
      status.style.display = 'none';

      try {
        const response = await fetch('https://formsubmit.co/ajax/abhijitwanare01@gmail.com', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name, email, message,
            _subject: `New Portfolio Message from ${name}`,
            _template: 'table',
            _captcha: 'false'
          })
        });
        const result = await response.json();
        if (!response.ok || !(result.success === true || result.success === 'true')) {
          throw new Error(result.message || 'Unable to send message.');
        }
        status.textContent = 'Message sent successfully. Thank you for contacting me.';
        status.style.display = 'block';
        form.reset();
      } catch (error) {
        status.textContent = 'Sorry, your message could not be sent. Please email abhijitwanare01@gmail.com directly.';
        status.style.display = 'block';
      } finally {
        button.disabled = false;
        button.textContent = 'Send Message';
      }
    };

    form.addEventListener('submit', handleSubmit);
    return () => form.removeEventListener('submit', handleSubmit);
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: portfolioMarkup }} />;
}
