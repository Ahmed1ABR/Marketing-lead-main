import { useNavigate } from 'react-router-dom';

interface SuccessPageProps {
  type: 'free-plan' | 'demo';
  title: string;
  subtitle: string;
  buttonText: string;
  buttonLink: string;
}

export default function SuccessPage({ title, subtitle, buttonText, buttonLink }: SuccessPageProps) {
  const navigate = useNavigate();

  const handleButtonClick = () => {
    navigate(buttonLink);
  };

  return (
    <div className="page-background min-h-screen flex flex-col justify-between px-4">
      <style>{`
        .page-background {
          background-image: url(https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/1fcebf39d_background-image.png);
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
        }

        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;500;600;700&display=swap');
        
        :root {
          --heading-dark: #4a5568;
        }
        
        .heroTitle {
          font-family: 'Barlow Condensed', sans-serif !important;
          font-weight: 600 !important;
          font-size: 45px !important;
          line-height: 1 !important;
          letter-spacing: .2px !important;
          margin: 0 !important;
          color: var(--heading-dark) !important;
          text-align: center !important;
        }
        
        .subtitle {
          font-family: 'Barlow Condensed', sans-serif !important;
          font-weight: 600 !important;
          font-size: 45px !important;
          line-height: 1 !important;
          letter-spacing: .2px !important;
          margin: 16px 0 0 0 !important;
          color: var(--heading-dark) !important;
          text-align: center !important;
        }
        
        .checkmark-shadow {
          filter: drop-shadow(0 10px 30px rgba(0, 0, 0, 0.15));
          margin-bottom: 40px;
        }

        .success-button {
          background-color: #F07057;
          color: white;
          padding: 12px 24px;
          border: none;
          border-radius: 8px;
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 600;
          font-size: 18px;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-top: 20px;
        }

        .success-button:hover {
          background-color: #e85a3f;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(240, 112, 87, 0.3);
        }
      `}</style>
      
      {/* Main content centered */}
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto">
          {/* Checkmark Icon */}
          <div className="checkmark-shadow">
            <img 
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/0b535257f_TickShadowCropped.png" 
              alt="Success Checkmark"
              className="w-32 h-32 mx-auto"
            />
          </div>
          
          {/* Main Heading */}
          <h1 className="heroTitle">Thank You!</h1>
          
          {/* Custom Title */}
          <h2 className="heroTitle" style={{ fontSize: '32px', marginTop: '20px' }}>{title}</h2>
          
          {/* Custom Subtitle */}
          <p className="subtitle" style={{ fontSize: '24px', marginTop: '20px' }}>{subtitle}</p>
          
          {/* Action Button */}
          <button 
            onClick={handleButtonClick}
            className="success-button"
          >
            {buttonText}
          </button>
        </div>
      </div>
      
      {/* Logo at bottom */}
      <div className="pb-8 text-center">
        <img 
          src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/e9dca41fe_abr-logo-white.png"
          alt="Admin By Request - Zero Trust Platform"
          className="h-8 object-contain mx-auto"
        />
      </div>
    </div>
  );
}