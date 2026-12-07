param([Parameter(Mandatory)][string]$Output)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @'
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Drawing.Drawing2D;
public static class DecorPrint {
    public static void Compose(string input, string output, float cx, float cy, float coverage, bool night) {
        using(var image = new Bitmap(input))
        using(var result = new Bitmap(500,620,PixelFormat.Format32bppArgb))
        using(var g = Graphics.FromImage(result)) {
            var bounds = new Rectangle(0,0,500,620);
            using(var gradient = new LinearGradientBrush(bounds, night?Color.FromArgb(23,31,77):Color.FromArgb(114,172,165),
                      night?Color.FromArgb(53,66,91):Color.FromArgb(243,215,145),90f)) g.FillRectangle(gradient,bounds);
            float w=image.Width*coverage, h=w*620f/500f;
            w = Math.Min(w,image.Height*500f/620f);
            h = Math.Min(h,image.Height);
            var crop = new RectangleF(Math.Max(0,Math.Min(image.Width-w,image.Width*cx-w/2)),
                Math.Max(0,Math.Min(image.Height-h,image.Height*cy-h/2)),w,h);
            g.InterpolationMode = InterpolationMode.HighQualityBicubic;
            using(var adjust=new ImageAttributes()){
                if(night){
                    var grade = new ColorMatrix();
                    grade.Matrix00=.69f;grade.Matrix11=.72f;grade.Matrix22=.87f;
                    grade.Matrix40=.027f;grade.Matrix41=.030f;grade.Matrix42=.080f;
                    adjust.SetColorMatrix(grade);
                }
                g.DrawImage(image,bounds,crop.X,crop.Y,crop.Width,crop.Height,GraphicsUnit.Pixel,adjust);
            }
            result.Save(output,ImageFormat.Png);
        }
    }
    public static void Alphabet(string output) {
        using(var result = new Bitmap(500,620))
        using(var g = Graphics.FromImage(result))
        using(var letters=new Font("Georgia",26,FontStyle.Bold))
        using(var title=new Font("Georgia",29,FontStyle.Bold))
        using(var caption=new Font("Segoe UI",11,FontStyle.Bold))
        using(var ink=new SolidBrush(Color.FromArgb(48,74,59)))
        using(var layout=new StringFormat { Alignment=StringAlignment.Center, LineAlignment=StringAlignment.Center }) {
            g.SmoothingMode=SmoothingMode.AntiAlias;
            g.TextRenderingHint=System.Drawing.Text.TextRenderingHint.AntiAliasGridFit;
            g.Clear(Color.FromArgb(252,231,183));
            using(var border=new Pen(Color.FromArgb(151,102,52),5))g.DrawRectangle(border,14,14,472,592);
            g.DrawString("L’alfabet del bosc",title,ink,new RectangleF(18,30,464,63),layout);
            string[] words={"aglà","bosc","conill","dita","estel","fulla","gla","hort","illa","joc","kiwi","lluna","mussol","núvol","ombra","pi","quadern","riu","soca","tronc","ull","vent","web","xiulet","yoga","zebra"};
            var colors=new[]{Color.FromArgb(231,204,134),Color.FromArgb(208,222,175),Color.FromArgb(221,197,214),Color.FromArgb(185,214,218)};
            for(int i=0;i<26;i++){
                int x=31+(i%5)*89, y=115+(i/5)*76;
                using(var fill=new SolidBrush(colors[i%4]))g.FillEllipse(fill,x+11,y,53,48);
                g.DrawString(((char)('A'+i)).ToString(),letters,ink,new RectangleF(x+2,y-2,70,49),layout);
                g.DrawString(words[i],caption,ink,new RectangleF(x-2,y+48,78,21),layout);
            }
            result.Save(output,ImageFormat.Png);
        }
    }
}
'@
$ffmpeg=(Resolve-Path (Join-Path $PSScriptRoot '../../Eines-Trailer/package/ffmpeg.exe')).Path
$inputArt=(Resolve-Path (Join-Path $PSScriptRoot '../public/illustrat')).Path
$prints=@(
    @('poster-jardi','pantalla-garden-botiga.png',.51,.53,.65,$true),
    @('poster-conills','pantalla-orchard-renovada.png',.47,.60,.70,$false),
    @('poster-futbol','pantalla-football-renovada.png',.65,.56,.59,$false),
    @('quadre-muntanya','pantalla-mountain.webp',.51,.43,.67,$false),
    @('quadre-cova','pantalla-caves.webp',.53,.51,.70,$false),
    @('poster-hoquei','pantalla-hockey.webp',.48,.48,.72,$false),
    @('poster-patinatge','pantalla-skating-nou.png',.53,.50,.70,$false),
    @('poster-trial','pantalla-trial-nou.png',.49,.53,.70,$false)
)
$inputPng=Join-Path $Output 'paisatge-temporal.png'
try {
    foreach($entry in $prints) {
        & $ffmpeg -v error -y -i (Join-Path $inputArt $entry[1]) -frames:v 1 $inputPng
        if($LASTEXITCODE){throw "No s’ha pogut llegir $($entry[1])"}
        [DecorPrint]::Compose($inputPng,(Join-Path $Output ('shop-'+$entry[0]+'.png')),$entry[2],$entry[3],$entry[4],$entry[5])
    }
    [DecorPrint]::Alphabet((Join-Path $Output 'shop-poster-alfabet.png'))
} finally {
    if(Test-Path -LiteralPath $inputPng){Remove-Item -LiteralPath $inputPng}
}
