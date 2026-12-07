param([Parameter(Mandatory)][string[]]$Atlas,[Parameter(Mandatory)][string]$Retalls)
$ErrorActionPreference='Stop'
if($Atlas.Count -ne 4){throw 'Calen els quatre atles en ordre.'}
$ffmpeg=(Resolve-Path (Join-Path $PSScriptRoot '../../Eines-Trailer/package/ffmpeg.exe')).Path
New-Item -ItemType Directory -Path $Retalls -Force | Out-Null
$sets=@(
  @('garlanda-cuques','fanalet-nit','catifa-flors','rellotge-engranatges','caixa-eines','penjador-fusta','cobrellit-floral','mirall-ovalat','cistell-vimet'),
  @('puf-pastanaga','coixi-conill','llum-pilota','catifa-gespa','vitrina-trofeus','garlanda-papallones','calaixera-estrelles','manta-quadres','biblioteca-arquejada'),
  @('llibre-desplegable','llum-cristall','cristalls-llum','banderoles-colors','garlanda-globus','cofre-disfresses','penjador-estics','catifa-pista','mobil-planetes'),
  @('vinils-constellacions','mirall-sencer','patins-decoratius','bicicleta-trial','rellotge-roda','coixi-serp','catifa-serp','empty','empty')
)
for($page=0;$page -lt $sets.Count;$page++){
  for($i=0;$i -lt $sets[$page].Count;$i++){
    $name=$sets[$page][$i]
    if($name -eq 'empty'){continue}
    $column=$i%3
    $row=[int][math]::Floor($i/3)
    $crop="format=rgba,crop=iw/3-4:ih/3-4:iw*$column/3+2:ih*$row/3+2"
    & $ffmpeg -v error -y -i $Atlas[$page] -vf $crop -frames:v 1 (Join-Path $Retalls ('shop-'+$name+'.png'))
    if($LASTEXITCODE){throw "No s’ha pogut retallar $name"}
  }
}
$output=(Resolve-Path (Join-Path $PSScriptRoot '../public/illustrat')).Path
node (Join-Path $PSScriptRoot 'neteja-retalls-cataleg.mjs') $Retalls $output $ffmpeg
if($LASTEXITCODE){throw 'No s’han pogut optimitzar els WebP.'}
