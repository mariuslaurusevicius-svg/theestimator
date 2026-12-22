# Perskaiciuoja sablonu formules per Excel (kad sumos butu irasytos faile) ir pasalina asmenine informacija.
param([string]$Pdf)
$d = (Resolve-Path "$PSScriptRoot\..\files").Path
$x = New-Object -ComObject Excel.Application; $x.Visible = $false; $x.DisplayAlerts = $false
try {
  foreach ($n in 'samatos-pavyzdys', 'construction-estimate-template', 'obrazec-smety') {
    $w = $x.Workbooks.Open("$d\$n.xlsx"); $x.CalculateFull(); $w.RemovePersonalInformation = $true
    if ($Pdf) { $w.ExportAsFixedFormat(0, "$Pdf\$n.pdf") }
    $w.Save(); $w.Close($false)
  }
} finally { $x.Quit(); [void][Runtime.InteropServices.Marshal]::ReleaseComObject($x) }
