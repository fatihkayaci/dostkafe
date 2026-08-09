<?php
$host = 'localhost'; // Veritabanı sunucusu
$dbname = 'teknikdo_dostkafe'; // Veritabanı adı

$username = 'teknikdo_dostkafe_user'; // Veritabanı kullanıcı adı
$password = '7412589630Aa.'; // Veritabanı kullanıcı şifresi
try {
    // PDO ile bağlantı kuruyoruz
    $conn = new PDO("mysql:host=$host;dbname=$dbname", $username, $password); // Burada $host kullanılmalı
    // Hata yönetimini aktif et
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    echo "Bağlantı hatası: " . $e->getMessage();
}
?>
