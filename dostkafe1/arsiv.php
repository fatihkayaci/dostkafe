<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dost Oyun Merkezi</title>
    <link rel="icon" type="image/webp" href="assets/img/logo/ico.webp">

    <!-- Icon Library -->
    <script src="https://kit.fontawesome.com/be694eddd8.js" crossorigin="anonymous"></script>
    <!-- MyStyle -->
     <link rel="stylesheet" href="assets/css/header.css">
     <link rel="stylesheet" href="assets/css/style.css">
     <link rel="stylesheet" href="assets/css/footer.css">
     <link rel="stylesheet" href="assets/css/hizmetlerimiz.css">
     <style>
     .pagination {
        text-align: center;
        margin-top: 20px;
    }

    .pagination a {
        margin: 0 5px;
        padding: 10px;
        background-color: #f0f0f0;
        text-decoration: none;
        color: #333;
        border-radius: 5px;
    }
    
    .pagination a:hover {
        background-color: #ddd;
    }
    
    .pagination .prev, .pagination .next {
        font-weight: bold;
    }

     </style>
     <?php
       include 'dbconnection.php';

        $page = isset($_GET['page']) ? (int)$_GET['page'] : 1; 
        $photosPerPage = 20;

        $totalSql = "SELECT * FROM tbl_photo ORDER BY photopath ASC";
        $totalStmt = $conn->prepare($totalSql);
        $totalStmt->execute();

        $allPhotos = $totalStmt->fetchAll(PDO::FETCH_ASSOC);

        // Geçerli dosya yollarını filtrele
        $filteredPhotos = [];
        foreach ($allPhotos as $photo) {
            if (isset($photo['photoPath']) && file_exists($_SERVER['DOCUMENT_ROOT'] . $photo['photoPath'])) {
                $filteredPhotos[] = $photo;
            }
        }

        // Filtrelenmiş sonuçlardan sayfalama yap
        $totalPhotos = count($filteredPhotos);
        $totalPages = ceil($totalPhotos / $photosPerPage);

        // Sayfalama için dilimleme yap
        $photos = array_slice($filteredPhotos, ($page - 1) * $photosPerPage, $photosPerPage);

        // Sayfalama kontrolü
        if ($page > $totalPages) {
            echo "Bu sayfa mevcut değil.";
        }
    ?>

</head>
<body>
    
    <!-- Header Area Start -->

    <header id="myHeader">
        <div class="header">
            <a href="index.html" class="imga">
                <img src="assets/img/logo/logo.webp" alt="Dost Oyun Merkezi">
            </a>
        
            <nav class="nav-desktop">
                <ul>
                    <li><a class="navA" href="index.html#anasayfa">Ana sayfa</a></li>
                    <li><a class="navA" href="index.html#hizmet">Hizmetlerimiz</a></li>
                    <li><a class="navA" href="arsiv.html">Arşiv</a></li>
                    <li><a class="navA" href="index.html#rezervasyon">Rezervasyon</a></li>
                    <li><a class="navA" href="index.html#hakkimizda">Hakkımızda</a></li>
                    <li><a class="navA" href="index.html#iletisim">İletişim</a></li>
                </ul>
            </nav>
        
            <a class="btn-tel" href="tel:05302090732">
                <i class="fa-solid fa-phone"></i>
                <p class="none-p">0530 209 07 32</p>
            </a>
        
            <!-- Mobile menu button -->
            <button class="menu-btn" id="menu-toggle"><i class="fa fa-bars"></i></button>
        
            <!-- Mobile menu -->
            <nav class="nav-mobile" id="nav-mobile">
                <ul>
                    <li><a class="navA" href="index.html#anasayfa">Ana sayfa</a></li>
                    <li><a class="navA" href="index.html#hizmet">Hizmetlerimiz</a></li>
                    <li><a class="navA" href="arsiv.html">Arşiv</a></li>
                    <li><a class="navA" href="index.html#rezervasyon">Rezervasyon</a></li>
                    <li><a class="navA" href="index.html#hakkimizda">Hakkımızda</a></li>
                    <li><a class="navA" href="index.html#iletisim">İletişim</a></li>
                </ul>
                <a class="btn-tel1" href="tel:05302090732">
                    <i class="fa-solid fa-phone"></i>
                    <p>0530 209 07 32</p>
                </a>
            </nav>
        </div>
        
    </header>

    <!-- Header Area End -->

    <!-- ======================================================= -->

    <!-- Main Area Start -->

    <main>
        <div class="mainHizmet">
            <img class="mainPageImg" src="assets/img/sliders/20.webp" alt="main">
            <div class="overlay dark"></div>

            <div class="main-textHiz">
                <div class="mainTextInsideHiz">
                    <h1>ARŞİV</h1>

                    <h2><span>DOST</span> OYUN MERKEZİ</h2>

                    <p>Yanımızda olduğunuz için teşekkür ederiz. Geçmişten günümüze tüm değişimimizi ve büyümemizi bu arşivde keşfedebilirsiniz. Sizlerle birlikte her zaman en iyisi için çalıştık.</p>
                </div>
            </div>
        </div>
    </main>
    
    <!-- Main Area End -->
    

    <!-- ======================================================= -->

    <!-- Galeri Area Start -->

    <section id="galeri" class="hizmetSec">
    <div class="baslik">
        <h2><span>Kafe</span> Görselleri <span class="low-date">(07.10.2024)</span></h2>
    </div>
    <div class="imgArsiv">
        <?php
        foreach ($photos as $photo) { 
            $photoName = $photo['photoPath'];

            $imagePath = "https://dostkafe.com" . $photoName; 
        ?>
            <img src="<?php echo $imagePath; ?>" alt="Dost Oyun Merkezi" loading="lazy"> 
        <?php } ?>
    </div>

    <div class="pagination">
        <?php if ($page > 1): ?>
            <a href="?page=<?php echo $page - 1; ?>" class="prev">&lt; Önceki</a>
        <?php endif; ?>

        <?php
        for ($i = 1; $i <= $totalPages; $i++) {
            echo '<a href="?page=' . $i . '" class="page-num">' . $i . '</a>';
        }
        ?>

        <?php if ($page < $totalPages): ?>
            <a href="?page=<?php echo $page + 1; ?>" class="next">Sonraki &gt;</a>
        <?php endif; ?>
    </div>

    <div class="modal" id="imageModal">
        <span class="close">&times;</span>
        <img class="modal-content" id="modalImg">
    </div>
</section>


    <!-- Galeri Area End -->

    <!-- ======================================================= -->

    <!-- İletisim Area Start -->

    <section id="iletisim" class="iletisimSec">
        <div class="hakkInside newP">
            <div class="hakkMetin imgPath">
            </div>
            <div class="hakkMetin dark">
                <h2>Bizimle İletişime Geçin</h2>
                <form action="" class="iletisimForm">
                    <div class="formCol">
                        <label for="name">Ad Soyad</label>
                        <input type="text" name="name" id="name" placeholder="Ad Soyad">
                    </div>
                    <div class="formCol">
                        <label for="phone">Telefon</label>
                        <input type="tel" name="phone" id="phone" placeholder="05** *** ** **">
                    </div>
                    <div class="formCol">
                        <label for="mail">E-Posta</label>
                        <input type="email" name="mail" id="mail" placeholder="örnek@mail.com">
                    </div>
                    <div class="formCol">
                        <label for="mesaj">Mesajınız</label>
                        <textarea name="mesaj" id="mesaj" placeholder="İletmek istediğiniz mesajı giriniz."></textarea>
                    </div>
                    <a href="#hizmetler" class="customBtn gonder">GÖNDER</a>
                </form>
            </div>
        </div>     
    </section>

    <!-- İletisim Area End -->

    <!-- ======================================================= -->

    <!-- Footer Area Start -->

    <footer>
        <div class="footer">
            <div class="footer-right">
                <a href="index.html"><img src="assets/img/logo/logo.webp" alt="logo"></a>
            </div>
            <div class="footer-left">
                <a href="index.html#anasayfa">Ana sayfa</a>
                <a href="index.html#hizmet">Hizmetlerimiz</a>
                <a href="arsiv.html">Arşiv</a>
                <a href="index.html#rezervasyon">Rezervasyon</a>
                <a href="index.html#hakkimizda">Hakkımızda</a>
                <a href="index.html#iletisim">İletişim</a>
            </div>
        </div>
    </footer>


    <!-- Footer Area End -->

    <!-- ======================================================= -->

    <!-- ======================================================= -->
    <!-- ======================================================= -->
    <!-- ======================================================= -->

    <!-- Header Menu Script -->
    <script src="assets/js/headerMenu.js"></script>
    <!-- Header Scroll JS -->
    <script src="assets/js/headerScroll.js"></script>
    <!-- Oyun Hesaplari JS -->
    <script src="assets/js/oyunHesap.js"></script>
    <!-- Arsiv Img Modal JS -->
    <script src="assets/js/arsivImgModal.js"></script>

</body>
</html>