import { useEffect } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { Modal } from '@/components/Modal';
import { AboutSection } from '@/components/sections/AboutSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { MusicSection } from '@/components/sections/MusicSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { PostProductionSection } from '@/components/sections/PostProductionSection';
import NotFound from './NotFound';
import studioBackground from '@/assets/studio-background.jpg';
import logoStacked from '@/assets/Estico-Logo-stacked.png';
import logoDefault from '@/assets/Estico-Logo.png';

const useStacked = true;           // flip to false to try the horizontal
const logoSrc = useStacked ? logoStacked : logoDefault;





const sections = [
  { path: 'about', title: 'About', component: AboutSection },
  { path: 'services', title: 'Services', component: ServicesSection },
  { path: 'music', title: 'Music', component: MusicSection },
  { path: 'post-production', title: 'Post-Production', component: PostProductionSection },
  { path: 'contact', title: 'Contact', component: ContactSection },
];

const Index = () => {
  const { section } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const active = sections.find(item => item.path === section);
  const ActiveComponent = active?.component;

  useEffect(() => {
    if (!active) return;
    const previousTitle = document.title;
    document.title = active.title + ' | ESTICO Music';
    document.documentElement.classList.add('modal-open');
    return () => {
      document.title = previousTitle;
      document.documentElement.classList.remove('modal-open');
    };
  }, [active]);

  if (section && !active) return <NotFound />;

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Image */}
      <div 
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${studioBackground})`,
          filter: 'brightness(var(--hero-brightness)) blur(4px)',

        }}
      />
      
      {/* Overlay */}
      <div className="fixed inset-0 bg-background/20" />

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
        <div className="text-center space-y-8 max-w-4xl mx-auto">
          {/* Logo/Title */}
          <div className="space-y-4">
  {/* SEO + accessibility: keep an H1 */}
  <h1 className="sr-only">ESTICO Music</h1>

{/* Logo */}
<img
  src={logoSrc}
  alt="ESTICO Music logo"
  className="mx-auto h-[200px] md:h-[300px] lg:h-[380px] object-contain drop-shadow-[0_10px_30px_rgba(0,0,0,0.45)] -translate-y-3"
  loading="eager"
  decoding="async"
/>





  {/* Subtitle (optional) */}
<p className="heading-secondary font-raleway max-sm:text-[0.95rem] max-sm:tracking-tight">
  Where emotion meets precision in sound
</p>


</div>


          {/* Navigation Buttons */}
          <nav aria-label="Main navigation" className="grid grid-cols-2 gap-3 md:flex md:flex-wrap md:justify-center">
            {sections.map((section) => (
              <Link
                key={section.path}
                to={'/' + section.path}
                state={{ fromLanding: true }}
                className="btn-boutique px-3 whitespace-nowrap last:col-span-2 md:px-5"
              >
                {section.title}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Modal */}
      <Modal
        isOpen={Boolean(active)}
        onClose={() => location.state?.fromLanding ? navigate(-1) : navigate('/', { replace: true })}
        title={active?.title ?? ''}
      >
        {ActiveComponent && <ActiveComponent />}
      </Modal>
    </div>
  );
};

export default Index;
