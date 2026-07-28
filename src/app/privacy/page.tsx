import React from 'react';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#070913] text-slate-200 p-6 md:p-12 flex justify-center">
      <div className="max-w-3xl w-full bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-md shadow-2xl">
        <h1 className="text-3xl font-extrabold text-white mb-6 border-b border-white/10 pb-4">
          Gizlilik Politikası (Privacy Policy)
        </h1>
        
        <p className="text-sm text-slate-400 mb-6">
          Son Güncelleme: 24 Temmuz 2026
        </p>

        <section className="space-y-6 text-sm text-slate-300 leading-relaxed">
          <div>
            <h2 className="text-lg font-bold text-white mb-2">1. Giriş</h2>
            <p>
              <strong>Number Quest</strong> mobil oyunu olarak oyuncularımızın gizliliğine ve kişisel verilerinin korunmasına büyük önem veriyoruz. Bu Gizlilik Politikası, oyunumuzu kullandığınızda hangi verilerin toplandığını, nasıl kullanıldığını ve korunduğunu açıklar.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">2. Toplanan Veriler</h2>
            <p className="mb-2">Oyuncularımıza daha iyi bir deneyim sunmak amacıyla aşağıdaki minimal veriler işlenebilir:</p>
            <ul className="list-disc list-inside space-y-1 text-slate-400 pl-2">
              <li><strong>Oyun İçi İlerleme:</strong> Tamamlanan seviyeler, kazanılan yıldızlar, skorlar ve başarımlar (Cihaz üzerinde veya Firebase Bulut sunucularında saklanır).</li>
              <li><strong>Hesap Bilgileri:</strong> Google ile Giriş yapılması durumunda kullanıcı adı, e-posta adresi ve profil fotoğrafı kimlik doğrulama amacıyla kullanılır.</li>
              <li><strong>Teknik Cihaz Bilgileri:</strong> Performans ve hata takibi için anonimleştirilmiş cihaz modeli ve işletim sistemi sürümü.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">3. Verilerin Kullanım Amacı</h2>
            <ul className="list-disc list-inside space-y-1 text-slate-400 pl-2">
              <li>Oyun ilerlemesini ve istatistiklerinizi cihazlar arası senkronize etmek.</li>
              <li>Liderlik tablosunda sıralamaları göstermek.</li>
              <li>Hataları tespit edip oyun performansını iyileştirmek.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">4. Üçüncü Taraf Hizmetleri</h2>
            <p className="mb-2">Oyunumuz güvenilir üçüncül taraf hizmet sağlayıcılarını kullanmaktadır:</p>
            <ul className="list-disc list-inside space-y-1 text-slate-400 pl-2">
              <li>Google Play Services & Firebase (Kimlik Doğrulama ve Veri Tabanı)</li>
              <li>Google AdMob (Reklam Entegrasyonu)</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">5. Veri Güvenliği ve Silme Hakkı</h2>
            <p>
              Kullanıcılar istedikleri zaman oyun içi ayarlardan veya bizimle iletişime geçerek hesaplarının ve oyun verilerinin silinmesini talep edebilirler.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">6. İletişim</h2>
            <p>
              Gizlilik politikamız veya verilerinizle ilgili sorularınız için bizimle iletişime geçebilirsiniz:
              <br />
              <strong className="text-white">E-posta:</strong> support@numberquestgame.com
            </p>
          </div>
        </section>

        <div className="mt-8 pt-6 border-t border-white/10 text-center text-xs text-slate-500">
          © 2026 Number Quest. Tüm hakları saklıdır.
        </div>
      </div>
    </div>
  );
}
