$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing.Common

$project = Split-Path -Parent $PSScriptRoot
$output = Join-Path $project 'release-assets'
New-Item -Path $output -ItemType Directory -Force | Out-Null

$icon = [System.Drawing.Image]::FromFile((Join-Path $project 'assets/branding/icon.png'))
$resized = [System.Drawing.Bitmap]::new(512, 512, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$graphics = [System.Drawing.Graphics]::FromImage($resized)
try {
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.DrawImage($icon, 0, 0, 512, 512)
    $resized.Save((Join-Path $output 'play-icon.png'), [System.Drawing.Imaging.ImageFormat]::Png)
} finally {
    $graphics.Dispose()
    $resized.Dispose()
    $icon.Dispose()
}

$graphic = [System.Drawing.Bitmap]::new(1024, 500, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
$graphics = [System.Drawing.Graphics]::FromImage($graphic)
$bounds = [System.Drawing.Rectangle]::new(0, 0, 1024, 500)
$background = [System.Drawing.Drawing2D.LinearGradientBrush]::new($bounds, [System.Drawing.ColorTranslator]::FromHtml('#10152A'), [System.Drawing.ColorTranslator]::FromHtml('#252144'), 25)
$grid = [System.Drawing.Pen]::new([System.Drawing.ColorTranslator]::FromHtml('#403A62'), 1)
$axis = [System.Drawing.Pen]::new([System.Drawing.ColorTranslator]::FromHtml('#63577F'), 2)
$reference = [System.Drawing.Pen]::new([System.Drawing.ColorTranslator]::FromHtml('#B5A0FF'), 3)
$reference.DashStyle = [System.Drawing.Drawing2D.DashStyle]::Dash
$wave = [System.Drawing.Pen]::new([System.Drawing.ColorTranslator]::FromHtml('#78EFDF'), 7)
$wave.StartCap = $wave.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
$titleFont = [System.Drawing.Font]::new('Segoe UI', 46, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$formulaFont = [System.Drawing.Font]::new('Segoe UI', 34, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$titleColor = [System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml('#F4F6FF'))
$formulaColor = [System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml('#B5A0FF'))

function Get-WavePoints([double]$Amplitude) {
    $points = for ($index = 0; $index -le 300; $index++) {
        $angle = ($index / 300) * 4 * [Math]::PI
        [System.Drawing.PointF]::new(480 + 436 * ($index / 300), 250 - $Amplitude * [Math]::Sin($angle) * 61)
    }
    return ,([System.Drawing.PointF[]]$points)
}

try {
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
    $graphics.FillRectangle($background, $bounds)
    for ($x = 480; $x -le 916; $x += 36) { $graphics.DrawLine($grid, $x, 108, $x, 392) }
    for ($y = 114; $y -le 386; $y += 34) { $graphics.DrawLine($grid, 480, $y, 916, $y) }
    $graphics.DrawLine($axis, 480, 250, 916, 250)
    $graphics.DrawLines($reference, (Get-WavePoints 1))
    $graphics.DrawLines($wave, (Get-WavePoints 1.85))
    $graphics.DrawString('Screamulus', $titleFont, $titleColor, 91, 177)
    $graphics.DrawString('y = A sin(x)', $formulaFont, $formulaColor, 95, 251)
    $graphic.Save((Join-Path $output 'play-feature-graphic.png'), [System.Drawing.Imaging.ImageFormat]::Png)
} finally {
    foreach ($resource in @($formulaColor, $titleColor, $formulaFont, $titleFont, $wave, $reference, $axis, $grid, $background, $graphics, $graphic)) {
        $resource.Dispose()
    }
}
