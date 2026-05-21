<?php
require __DIR__ . "/db.php";

$First_name=$Last_name=$email=$amount=$payment_method="";
  if ($_SERVER["REQUEST_METHOD"] == "GET") {
    
    $First_name = val($_GET["First_name"]);
    $Last_name = val($_GET["Last_name"]);
    $email = val($_GET["Email"]);
    $amount = val($_GET["donation_amount"]);
    $payment_method = val($_GET["payment_method"]);
  }
  function val($data) {
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data);
    return $data;
  }

$first  = $_POST["First_name"] ?? "";
$last   = $_POST["Last_name"] ?? "";
$email  = $_POST["Email"] ?? "";
$amount = $_POST["donation_amount"] ?? "";
$method = $_POST["payment_method"] ?? "";

if (!$first || !$last || !$email || !$amount || !$method) {
    die("Missing fields");
}

$stmt = $pdo->prepare("
    INSERT INTO Donation (First_name, Last_name, email, amount, payment_method)
    VALUES (?, ?, ?, ?, ?)
");
$stmt->execute([$first, $last, $email, $amount, $method]);

echo "Inserted successfully";
?>
