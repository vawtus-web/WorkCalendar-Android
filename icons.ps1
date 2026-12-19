Add-Type -AssemblyName System.Drawing
$font=[System.Drawing.Font]::new('Segoe UI',101,[System.Drawing.FontStyle]::Bold,[System.Drawing.GraphicsUnit]::Pixel)
$brush=[System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml('#6750A4'))
$ink=[System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml('#261942'))
$white=[System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml('#FFFBFE'))
$sf=[System.Drawing.StringFormat]::new()
$sf.Alignment='Center'
$sf.LineAlignment='Center'
foreach($n in 1..31){
 $bmp=[System.Drawing.Bitmap]::new(192,192)
 $g=[System.Drawing.Graphics]::FromImage($bmp)
 $g.SmoothingMode='AntiAlias'
 $g.TextRenderingHint='AntiAliasGridFit'
 $p=[System.Drawing.Drawing2D.GraphicsPath]::new()
 $p.AddArc(0,0,84,84,180,90)
 $p.AddArc(108,0,84,84,270,90)
 $p.AddArc(108,108,84,84,0,90)
 $p.AddArc(0,108,84,84,90,90)
 $p.CloseFigure()
 $g.FillPath($white,$p)
 $p.Reset()
 $p.AddArc(0,0,84,84,180,90)
 $p.AddArc(108,0,84,84,270,90)
 $p.AddLine(192,56,0,56)
 $p.CloseFigure()
 $g.FillPath($brush,$p)
 foreach($x in 56,136){$g.FillEllipse($white,($x-8),19,16,22)}
 $g.DrawString([string]$n,$font,$ink,[System.Drawing.PointF]::new(96,117),$sf)
 $bmp.Save("$pwd\res\drawable\day$n.png",[System.Drawing.Imaging.ImageFormat]::Png)
 $g.Dispose()
 $bmp.Dispose()
 $p.Dispose()
}
$font.Dispose()
$brush.Dispose()
$white.Dispose()
$ink.Dispose()
