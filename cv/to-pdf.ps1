# Saves a .docx as a PDF next to it with Microsoft Word, and writes the first-page thumbnail when asked.
# Usage: powershell -ExecutionPolicy Bypass -File cv/to-pdf.ps1 public/Tomasz_Grzeskowiak_CV.docx
param([Parameter(Mandatory = $true)][string]$Docx)
$path = (Resolve-Path $Docx).Path
$pdf = [System.IO.Path]::ChangeExtension($path, ".pdf")
$word = New-Object -ComObject Word.Application
$word.Visible = $false
try {
  $doc = $word.Documents.Open($path, $false, $true)
  $doc.SaveAs([ref]$pdf, [ref]17)   # 17 = wdFormatPDF
  "Wrote {0} ({1} pages)" -f $pdf, $doc.ComputeStatistics(2)
  $doc.Close($false)
} finally { $word.Quit() }
