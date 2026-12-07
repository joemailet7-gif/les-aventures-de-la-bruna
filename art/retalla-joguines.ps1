param([Parameter(Mandatory)][string[]]$Atlas,[Parameter(Mandatory)][string]$Retalls)
$ErrorActionPreference='Stop'
if($Atlas.Count -ne 3){throw 'Calen els tres atles en ordre.'}
$ffmpeg=(Resolve-Path (Join-Path $PSScriptRoot '../../Eines-Trailer/package/ffmpeg.exe')).Path
New-Item -ItemType Directory -Path $Retalls -Force | Out-Null
$sets=@(
  @('llum-lluna','tren-fusta','parada-nina','peluix-conill','mini-porteria','castell-blocs','tenda-exploradora','titelles','drac-cristall'),
  @('tambor-festa','joc-hoquei','robot-estels','quadre-patins','rampa-joguina','tamboret-tortuga','cushion','linen-lamp','light-house'),
  @('projector','barca-shirt','girona-shirt')
)
for($page=0;$page -lt $sets.Count;$page++){
  $cols=if($page -eq 2){2}else{3}
  for($i=0;$i -lt $sets[$page].Count;$i++){
    $name=$sets[$page][$i]
    $column=$i%$cols
    $row=[int][math]::Floor($i/$cols)
    $top="ih*$row/$cols"
    $bottom="ih*($row+1)/$cols"
    if($page -eq 0 -and $row -eq 2){$top='ih*.646'}
    if($page -eq 1 -and $name -in @('linen-lamp','light-house')){$top='ih*.65'}
    $crop="format=rgba,crop=iw/$cols-2:${bottom}-($top):iw*$column/$cols+1:$top"
    & $ffmpeg -v error -y -i $Atlas[$page] -vf $crop -frames:v 1 (Join-Path $Retalls ('shop-'+$name+'.png'))
    if($LASTEXITCODE){throw "No s’ha pogut retallar $name"}
  }
}
$output=(Resolve-Path (Join-Path $PSScriptRoot '../public/illustrat')).Path
node (Join-Path $PSScriptRoot 'neteja-retalls-cataleg.mjs') $Retalls $output $ffmpeg
if($LASTEXITCODE){throw 'Ha fallat la conversió a WebP.'}
