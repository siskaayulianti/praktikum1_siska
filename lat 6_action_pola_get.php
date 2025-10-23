<?php
echo"Pola yang terbentuk <br>";
$angka = $_GET['angka'];

for ($x = 1; $x <= $angka; $x++) {
    if ($angka == $x or $x == 1) {
        echo " *";}
    else { echo "$x"; }
}
?>