# Carga el secreto SUPABASE_DB_URL en GitHub para el respaldo (tarea 2.1).
# Pide la contraseña de la base de datos sin mostrarla, arma la dirección
# del "Session pooler" y la sube a GitHub con `gh`. La contraseña no queda
# guardada en ningún archivo ni en el historial.
# Uso (desde la carpeta del proyecto):  powershell -ExecutionPolicy Bypass -File scripts\cargar-secreto-db.ps1

$repo = "Vanzyuwu/tecnihome"
$usuario = "postgres.eluhnwpucvsvyfcqdhql"
$servidor = "aws-0-sa-east-1.pooler.supabase.com:5432/postgres"

$segura = Read-Host "Escriba la contraseña de la base de datos de Supabase (no se verá mientras escribe)" -AsSecureString
$puntero = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($segura)
try {
    $clave = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($puntero)
    if ([string]::IsNullOrWhiteSpace($clave)) { Write-Host "No escribió nada. No se cambió el secreto."; exit 1 }
    # Los símbolos de la contraseña (@ # / : ? %) se codifican para no romper la dirección.
    $direccion = "postgresql://${usuario}:$([uri]::EscapeDataString($clave))@${servidor}"
    $direccion | gh secret set SUPABASE_DB_URL -R $repo
    if ($LASTEXITCODE -eq 0) { Write-Host "Listo: SUPABASE_DB_URL quedó cargado en GitHub." } else { Write-Host "No se pudo cargar. Revise que gh tenga la sesión iniciada." }
}
finally {
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($puntero)
    Remove-Variable clave, direccion -ErrorAction SilentlyContinue
}
