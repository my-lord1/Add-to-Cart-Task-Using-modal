export default function Alert ({ message, show }) {
  if (!show) return null;
  
  return (
    <div className="fixed top-20 right-4 bg-[#252422] border border-[#403D39] text-[#FFFCF2] px-6 py-4 rounded-xl shadow-2xl z-50 transition-all duration-300 flex items-center gap-3 animate-bounce-in">
      <div className="w-2 h-2 rounded-full bg-[#EB5E28]"></div>
      <p className="font-medium tracking-wide">{message}</p>
    </div>
  );
};

