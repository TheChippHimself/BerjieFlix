@echo off
echo Setting up images directory...
if not exist images mkdir images

set HERO_SRC=C:\Users\milla\.gemini\antigravity-ide\brain\e7b4db41-06d4-423e-ae68-bf081b7e0ee3\hero_banner_1779469902878.png
set POSTER_SRC=C:\Users\milla\.gemini\antigravity-ide\brain\e7b4db41-06d4-423e-ae68-bf081b7e0ee3\series_poster_1779469922303.png
set PLACEHOLDER_SRC=C:\Users\milla\.gemini\antigravity-ide\brain\e7b4db41-06d4-423e-ae68-bf081b7e0ee3\gallery_placeholder_1779469938146.png

copy /y "%HERO_SRC%" "images\hero_banner.png" >nul
copy /y "%POSTER_SRC%" "images\series_poster.png" >nul
copy /y "%PLACEHOLDER_SRC%" "images\gallery_placeholder.png" >nul

echo Copying gallery placeholders...
for /L %%i in (1,1,6) do (
    copy /y "images\gallery_placeholder.png" "images\gallery_img_%%i.jpg" >nul
)

echo Copying episode thumbnails...
for /L %%i in (1,1,7) do (
    copy /y "images\gallery_placeholder.png" "images\ep%%i_thumb.jpg" >nul
)

echo Copying episode-specific images...
for /L %%e in (1,1,7) do (
    for /L %%i in (1,1,6) do (
        copy /y "images\gallery_placeholder.png" "images\ep%%e_image%%i.jpg" >nul
    )
)

echo Done initializing images.
