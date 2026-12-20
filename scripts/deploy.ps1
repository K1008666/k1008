# 一键发版：重算校验值 -> 上传安装包到 R2 -> 发布网页到 Pages
# 用法（先 npx wrangler login，并在 config.json 填好 downloadBase 为 R2 公开域名，如 https://dl.你的域名/）
#   powershell -ExecutionPolicy Bypass -File scripts\deploy.ps1 -Bucket k1008-downloads -Project k1008
param([string]$Bucket='k1008-downloads',[string]$Project='k1008')
$ErrorActionPreference='Stop'
$root=Split-Path $PSScriptRoot -Parent
Set-Location $root
node scripts/build.cjs
foreach($f in Get-ChildItem downloads -File){
  Write-Host "上传 $($f.Name)"
  npx wrangler r2 object put "$Bucket/$($f.Name)" --file $f.FullName --remote --content-disposition "attachment"
}
npx wrangler pages deploy site --project-name $Project
