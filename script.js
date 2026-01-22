const kacanBtn = document.getElementById('kacan-btn');
const v1 = document.getElementById('video1');
const v2 = document.getElementById('video2');

// 1. KAÇAN BUTON (Sınırlar içinde rastgele kaçar)
function butonKac(e) {
    // Ekranın kenarlarına çok yapışmaması için 20px pay bırakıyoruz
    const x = Math.random() * (window.innerWidth - kacanBtn.clientWidth - 40) + 20;
    const y = Math.random() * (window.innerHeight - kacanBtn.clientHeight - 40) + 20;
    
    // Buton artık sabit değil, tüm ekranda gezer
    kacanBtn.style.position = 'fixed'; 
    kacanBtn.style.left = `${x}px`;
    kacanBtn.style.top = `${y}px`;
    kacanBtn.style.transform = 'none'; // İlk baştaki ortalamayı iptal et
}
kacanBtn.addEventListener('mouseover', butonKac);
kacanBtn.addEventListener('touchstart', (e) => { e.preventDefault(); butonKac(); });

// SAYFA GEÇİŞLERİ
function sayfaDegistir(eskiId, yeniId) {
    document.getElementById(eskiId).classList.remove('aktif');
    document.getElementById(eskiId).classList.add('gizli');
    document.getElementById(yeniId).classList.remove('gizli');
    document.getElementById(yeniId).classList.add('aktif');
}

// -- AKIŞ --

// Adım 1: Hayır'a basınca -> Video 1 başlar
function sayfa2yeGec() {
    sayfaDegistir('sayfa1', 'sayfa2');
    v1.play();

    // 6 Saniye sonra "İzledin mi?" sorusu
    setTimeout(() => {
        v1.pause();
        document.getElementById('izledin-mi-sorusu').classList.remove('gizli');
    }, 6000);
}

// "İzlemedim" derse başa sar
function basaSar() {
    document.getElementById('izledin-mi-sorusu').classList.add('gizli');
    v1.currentTime = 0;
    v1.play();
    setTimeout(() => {
        v1.pause();
        document.getElementById('izledin-mi-sorusu').classList.remove('gizli');
    }, 6000);
}

// "İzledim" derse -> Karar ekranı
function sayfa3eGec() {
    sayfaDegistir('sayfa2', 'sayfa3');
}

// Polis Uyarısı
function polisUyarisi() {
    alert("YA KALKARSIN YA DA POLİS ÇAĞIRIRIM! ÇABUK GİT 'KALKIYORUM'A TIKLA!");
}

// "Kalkıyorum" derse -> Video 2 başlar
function sayfa4eGec() {
    sayfaDegistir('sayfa3', 'sayfa4');
    v2.play();

    // 8 Saniye sonra "Hazırsan" sorusu
    setTimeout(() => {
        v2.pause();
        document.getElementById('hazirlik-sorusu').classList.remove('gizli');
    }, 8000);
}

// "Hazırım" derse -> Final (Marmara Hukuk)
function finalGecis() {
    sayfaDegistir('sayfa4', 'sayfa5');
}