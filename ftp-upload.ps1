$ftpHost = "213.158.86.27"
$ftpUser = "sjft@hogar.sjexpertos.com.ar"
$ftpPass = "FTOHogar26#"
$distPath = "C:\Users\jsaavedra\Downloads\claude\landing-sj-hogar\dist"

function FtpCreateDir($path) {
    try {
        $uri = "ftp://$ftpHost/$path"
        $req = [System.Net.FtpWebRequest]::Create($uri)
        $req.Credentials = New-Object System.Net.NetworkCredential($ftpUser, $ftpPass)
        $req.Method = [System.Net.WebRequestMethods+Ftp]::MakeDirectory
        $req.UseBinary = $true
        $req.UsePassive = $true
        $req.EnableSsl = $false
        $resp = $req.GetResponse()
        $resp.Close()
        Write-Host "  [DIR] Creado: $path"
    } catch {
        Write-Host "  [DIR] Ya existe: $path"
    }
}

function FtpUpload($localFile, $remotePath) {
    try {
        $uri = "ftp://$ftpHost/$remotePath"
        $req = [System.Net.FtpWebRequest]::Create($uri)
        $req.Credentials = New-Object System.Net.NetworkCredential($ftpUser, $ftpPass)
        $req.Method = [System.Net.WebRequestMethods+Ftp]::UploadFile
        $req.UseBinary = $true
        $req.UsePassive = $true
        $req.EnableSsl = $false
        $req.ContentLength = (Get-Item $localFile).Length

        $buf = [System.IO.File]::ReadAllBytes($localFile)
        $stream = $req.GetRequestStream()
        $stream.Write($buf, 0, $buf.Length)
        $stream.Close()

        $resp = $req.GetResponse()
        Write-Host "  [OK] $remotePath ($([math]::Round($buf.Length/1kb, 1)) KB)"
        $resp.Close()
    } catch {
        Write-Host "  [ERROR] $remotePath : $_"
    }
}

Write-Host "Conectando a $ftpHost..."
Write-Host "Usuario: $ftpUser"
Write-Host ""

# Crear carpeta assets en el servidor
FtpCreateDir "assets"

# Subir todos los archivos del dist
Get-ChildItem -Path $distPath -Recurse -File | ForEach-Object {
    $relative = $_.FullName.Substring($distPath.Length + 1).Replace("\", "/")
    Write-Host "Subiendo: $relative"
    FtpUpload $_.FullName $relative
}

Write-Host ""
Write-Host "Proceso finalizado."
Write-Host "Visita: http://hogar.sjexpertos.com.ar"
