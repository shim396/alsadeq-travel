import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PageIntro } from '../components/PageIntro';
import { LocationSection } from '../components/LocationSection';
import { ReviewsSection } from '../components/ReviewsSection';

export function ContactPage() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash === '#reviews') {
      const el = document.getElementById('reviews');
      if (el) {
        window.setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 120);
      }
    }
  }, [location.hash]);

  return (
    <div className="bg-white">
      <PageIntro
        breadcrumbLabel={{ ar: 'تواصل معنا', en: 'Contact' }}
        eyebrow={{ ar: 'المركز الرئيسي · المكلا', en: 'MAIN OFFICE · MUKALLA' }}
        title={{ ar: 'نحن دائماً', en: 'Always here' }}
        highlight={{ ar: 'بالقرب منك', en: 'for you' }}
        subtitle={{
          ar: 'تفضّل بزيارتنا في فرع المكلا – فوه – المساكن، أو راسلنا مباشرة عبر واتساب، وتعرّف على تجارب المسافرين معنا.',
          en: 'Visit our Mukalla – Fuwah HQ, chat with us directly on WhatsApp, and explore real traveler feedback.',
        }}
      />

      <LocationSection />
      <ReviewsSection />
    </div>
  );
}
