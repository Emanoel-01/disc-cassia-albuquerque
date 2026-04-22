export default function CassiaFooter() {
  return (
    <div className="mt-10 border-t border-border pt-8 pb-4 text-center">
      <p className="text-xs text-muted-foreground uppercase tracking-widest mb-4 font-semibold">
        Metodologia criada por
      </p>
      <div className="flex flex-col items-center gap-4">
        <img
          src="https://media.base44.com/images/public/69e8d726aa07c78a33849414/1a8b5617c_eucassiaalbuquerque_qr.png"
          alt="QR Code Instagram Cassia Albuquerque"
          className="w-36 h-36 object-contain rounded-2xl shadow-md"
        />
        <div>
          <p className="font-bold text-lg text-foreground">Cassia Albuquerque</p>
          <p className="text-sm text-muted-foreground mb-3">Coach Comportamental & Especialista em Desenvolvimento Humano</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="https://www.instagram.com/eucassiaalbuquerque"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-sm font-semibold py-2 px-5 rounded-full shadow hover:opacity-90 transition-opacity"
            >
              📷 @eucassiaalbuquerque
            </a>
            <a
              href="https://wa.me/5581922123350"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 text-white text-sm font-semibold py-2 px-5 rounded-full shadow hover:opacity-90 transition-opacity"
            >
              💬 WhatsApp +55 81 9221-2335
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}