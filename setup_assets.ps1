# Temporary script to set up assets
$ErrorActionPreference = "Stop"

# Create images folder
if (-not (Test-Path "images")) {
    New-Item -ItemType Directory -Path "images" -Force | Out-Null
}

# Copy base generated images
$heroSrc = "C:\Users\milla\.gemini\antigravity-ide\brain\e7b4db41-06d4-423e-ae68-bf081b7e0ee3\hero_banner_1779469902878.png"
$posterSrc = "C:\Users\milla\.gemini\antigravity-ide\brain\e7b4db41-06d4-423e-ae68-bf081b7e0ee3\series_poster_1779469922303.png"
$placeholderSrc = "C:\Users\milla\.gemini\antigravity-ide\brain\e7b4db41-06d4-423e-ae68-bf081b7e0ee3\gallery_placeholder_1779469938146.png"

Copy-Item -Path $heroSrc -Destination "images\hero_banner.png" -Force
Copy-Item -Path $posterSrc -Destination "images\series_poster.png" -Force
Copy-Item -Path $placeholderSrc -Destination "images\gallery_placeholder.png" -Force

# Create general gallery image placeholders
for ($i = 1; $i -le 6; $i++) {
    Copy-Item -Path "images\gallery_placeholder.png" -Destination "images\gallery_img_$i.jpg" -Force
}

# Create episode thumbnail placeholders
for ($i = 1; $i -le 7; $i++) {
    Copy-Item -Path "images\gallery_placeholder.png" -Destination "images\ep${i}_thumb.jpg" -Force
}

# Create episode-specific gallery image placeholders
for ($ep = 1; $ep -le 7; $ep++) {
    for ($img = 1; $img -le 6; $img++) {
        Copy-Item -Path "images\gallery_placeholder.png" -Destination "images\ep${ep}_image${img}.jpg" -Force
    }
}

Write-Output "Images initialized successfully."
