import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const message = encodeURIComponent(
    "Hi Janna! I'd like to book a consultation for permanent makeup. 💋"
  );

  return (
    <a
      href={`https://wa.me/971XXXXXXXXX?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 hover:shadow-[0_0_20px_rgba(37,211,102,0.4)]"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={26} className="text-[#fff]" />
    </a>
  );
};

export default WhatsAppButton;
