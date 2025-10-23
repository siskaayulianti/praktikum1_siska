  <?php
    $angka = $_POST['angka'];

    if ($angka % 2 == 0) {
      echo "<p>$angka adalah bilangan <b>Genap</b>.</p>";
    } else {
      echo "<p>$angka adalah bilangan <b>Ganjil</b>.</p>";
    }
  ?>