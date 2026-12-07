param([Parameter(Mandatory)][string]$Source,[Parameter(Mandatory)][string]$Output)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @'
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;

public static class DecorCrop {
    public static void Trim(string input, string output) {
        using (var source = new Bitmap(input))
        using (var image = new Bitmap(source.Width, source.Height, PixelFormat.Format32bppArgb)) {
            using(var graphics = Graphics.FromImage(image)) graphics.DrawImageUnscaled(source, 0, 0);
            var area = new Rectangle(0, 0, image.Width, image.Height);
            var data = image.LockBits(area, ImageLockMode.ReadOnly, PixelFormat.Format32bppArgb);
            var pixels = new byte[data.Stride * image.Height];
            Marshal.Copy(data.Scan0, pixels, 0, pixels.Length);
            image.UnlockBits(data);
            int left = image.Width, right = 0, top = image.Height, bottom = 0;
            for (int y = 0; y < image.Height; y++) for(int x = 0; x < image.Width; x++) {
                if (pixels[y * data.Stride + 4 * x + 3] < 17) continue;
                left = Math.Min(left, x); right = Math.Max(right, x);
                top = Math.Min(top, y); bottom = Math.Max(bottom, y);
            }
            if (right < left || bottom < top) throw new Exception("No hi ha cap objecte a " + input);
            left = Math.Max(0, left - 4); top = Math.Max(0, top - 4);
            right = Math.Min(image.Width, right + 5); bottom = Math.Min(image.Height, bottom + 5);
            using (var trimmed = image.Clone(Rectangle.FromLTRB(left, top, right, bottom), image.PixelFormat)) {
                trimmed.Save(output, ImageFormat.Png);
            }
        }
    }
}
'@
$ffmpeg=(Resolve-Path (Join-Path $PSScriptRoot '../../Eines-Trailer/package/ffmpeg.exe')).Path
$path=(Resolve-Path $Source).Path
$trimmed=Join-Path $path 'retall-temporal.png'
try {
    foreach ($piece in (Get-ChildItem -LiteralPath $path -Filter 'shop-*.png')) {
        [DecorCrop]::Trim($piece.FullName,$trimmed)
        $destination=Join-Path $Output ($piece.BaseName+'.webp')
        & $ffmpeg -v error -y -i $trimmed -vf "scale='min(700,iw)':'min(700,ih)':force_original_aspect_ratio=decrease" -c:v libwebp -quality 89 $destination
        if ($LASTEXITCODE) { throw "No s’ha pogut optimitzar $($piece.Name)" }
    }
} finally {
    if(Test-Path -LiteralPath $trimmed){Remove-Item -LiteralPath $trimmed}
}
